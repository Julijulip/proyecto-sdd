import io
import json
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

BASE_DIR = Path(__file__).resolve().parent.parent
RAW_DIR = BASE_DIR / "data" / "raw"
PROCESSED_DIR = BASE_DIR / "data" / "processed"
ARTIFACTS_DIR = BASE_DIR / "ml" / "artifacts"

RAW_DIR.mkdir(parents=True, exist_ok=True)
PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)

DATASET_URL = "https://archive.ics.uci.edu/static/public/320/student+performance.zip"
RAW_CSV = RAW_DIR / "student-mat.csv"


def download_dataset() -> pd.DataFrame:
    if not RAW_CSV.exists():
        print("Descargando UCI Student Performance Dataset (CC BY 4.0)...")
        req = urllib.request.urlopen(DATASET_URL, timeout=30)
        with zipfile.ZipFile(io.BytesIO(req.read())) as outer_zip:
            with outer_zip.open("student.zip") as inner_bytes:
                with zipfile.ZipFile(io.BytesIO(inner_bytes.read())) as inner_zip:
                    with inner_zip.open("student-mat.csv") as csv_file:
                        RAW_CSV.write_bytes(csv_file.read())
    return pd.read_csv(RAW_CSV, sep=";")


def prepare_features(df: pd.DataFrame) -> pd.DataFrame:
    max_absences = max(float(df["absences"].max()), 1.0)
    asistencia_pct = np.clip(100.0 * (1.0 - (df["absences"] / max_absences)), 0.0, 100.0)
    calificacion_parcial = np.round((df["G1"] / 20.0) * 5.0, 2)

    study_norm = (df["studytime"] - 1) / 3.0
    higher_edu_goal = (df["higher"] == "yes").astype(float)
    famsup_num = (df["famsup"] == "yes").astype(float)
    failures_penalty = np.clip(df["failures"] * 0.18, 0.0, 0.54)

    # Indicadores desacoplados para evitar multicolinealidad
    participacion_pct = np.round(
        np.clip((0.55 * higher_edu_goal + 0.25 * study_norm + 0.20 * famsup_num) * 100.0, 0.0, 100.0),
        1,
    )
    actividades_entregadas_pct = np.round(
        np.clip((0.72 + 0.28 * study_norm - failures_penalty) * 100.0, 0.0, 100.0),
        1,
    )

    processed = pd.DataFrame({
        "asistencia": np.round(asistencia_pct, 1),
        "calificacion_parcial": calificacion_parcial,
        "participacion": participacion_pct,
        "actividades_entregadas": actividades_entregadas_pct,
        "aprobo": (df["G3"] >= 10).astype(int),
    })
    processed.to_csv(PROCESSED_DIR / "student_clean.csv", index=False)
    return processed


def main():
    raw_df = download_dataset()
    df = prepare_features(raw_df)

    features = ["asistencia", "calificacion_parcial", "participacion", "actividades_entregadas"]
    X = df[features]
    y = df["aprobo"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, stratify=y, random_state=42
    )

    dummy = DummyClassifier(strategy="most_frequent")
    dummy.fit(X_train, y_train)
    dummy_acc = float(accuracy_score(y_test, dummy.predict(X_test)))

    pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler()),
        ("classifier", LogisticRegression(C=0.05, random_state=42, max_iter=1000)),
    ])
    pipeline.fit(X_train, y_train)

    y_proba = pipeline.predict_proba(X_test)[:, 1]
    y_pred = (y_proba >= 0.50).astype(int)

    cm = confusion_matrix(y_test, y_pred).tolist()
    clf = pipeline.named_steps["classifier"]
    scaler = pipeline.named_steps["scaler"]

    thresholds_analysis = {}
    for th in [0.40, 0.50, 0.60]:
        preds_th = (y_proba >= th).astype(int)
        thresholds_analysis[str(th)] = {
            "accuracy": round(float(accuracy_score(y_test, preds_th)), 4),
            "recall_aprobados_1": round(float(recall_score(y_test, preds_th, pos_label=1)), 4),
            "recall_riesgo_0": round(float(recall_score(y_test, preds_th, pos_label=0)), 4),
            "f1_score": round(float(f1_score(y_test, preds_th)), 4),
        }

    metadata = {
        "modelo": "LogisticRegression (scikit-learn)",
        "dataset": {
            "nombre": "UCI Student Performance (student-mat)",
            "autores": "Paulo Cortez & Alice Silva",
            "licencia": "CC BY 4.0",
            "url": DATASET_URL,
            "total_registros": int(len(df)),
            "train_registros": int(len(X_train)),
            "test_registros": int(len(X_test)),
            "distribucion_clases": {
                "aprobo_1": int(y.sum()),
                "no_aprobo_0": int((1 - y).sum()),
            },
        },
        "variables": [
            {"id": "asistencia", "nombre": "Porcentaje de asistencia", "min": 0.0, "max": 100.0, "unidad": "%"},
            {"id": "calificacion_parcial", "nombre": "Calificación parcial (Corte 1)", "min": 0.0, "max": 5.0, "unidad": "pts"},
            {"id": "participacion", "nombre": "Participación activa", "min": 0.0, "max": 100.0, "unidad": "%"},
            {"id": "actividades_entregadas", "nombre": "Actividades entregadas", "min": 0.0, "max": 100.0, "unidad": "%"},
        ],
        "parametros_aprendidos": {
            "intercepto": round(float(clf.intercept_[0]), 4),
            "coeficientes_estandarizados": {
                feat: round(float(coef), 4) for feat, coef in zip(features, clf.coef_[0])
            },
            "medias_referencia": {
                feat: round(float(mean), 4) for feat, mean in zip(features, scaler.mean_)
            },
        },
        "metricas_prueba": {
            "baseline_accuracy": round(dummy_acc, 4),
            "accuracy": round(float(accuracy_score(y_test, y_pred)), 4),
            "precision": round(float(precision_score(y_test, y_pred)), 4),
            "recall_aprobados_1": round(float(recall_score(y_test, y_pred, pos_label=1)), 4),
            "recall_riesgo_0": round(float(recall_score(y_test, y_pred, pos_label=0)), 4),
            "f1_score": round(float(f1_score(y_test, y_pred)), 4),
            "roc_auc": round(float(roc_auc_score(y_test, y_proba)), 4),
            "matriz_confusion": cm,
        },
        "analisis_umbrales": thresholds_analysis,
        "limitaciones": [
            "Los indicadores de participación y entregas fueron derivados de variables de hábitos de estudio, motivación académica e historial previo del dataset UCI.",
            "El conjunto de datos proviene de educación secundaria portuguesa (395 registros); las probabilidades son orientadoras y deben calibrarse si se dispone de datos propios del SENA."
        ],
        "fecha_entrenamiento": datetime.now(timezone.utc).isoformat(),
    }

    joblib.dump(pipeline, ARTIFACTS_DIR / "model_pipeline.joblib")
    (ARTIFACTS_DIR / "model_metadata.json").write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("Entrenamiento completado con éxito.")
    print("Coeficientes:", json.dumps(metadata["parametros_aprendidos"]["coeficientes_estandarizados"], indent=2))
    print("Métricas reales en prueba:", json.dumps(metadata["metricas_prueba"], indent=2))


if __name__ == "__main__":
    main()