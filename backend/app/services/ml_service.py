import json
from pathlib import Path
import joblib
import pandas as pd
from app.schemas.prediction import FeatureContribution, PredictionRequest

ARTIFACTS_DIR = Path(__file__).resolve().parent.parent.parent / "ml" / "artifacts"
MODEL_PATH = ARTIFACTS_DIR / "model_pipeline.joblib"
METADATA_PATH = ARTIFACTS_DIR / "model_metadata.json"

LABELS_MAP = {
    "asistencia": "Asistencia a clases",
    "calificacion_parcial": "Calificación parcial",
    "participacion": "Participación activa",
    "actividades_entregadas": "Actividades entregadas",
}


class MLService:
    def __init__(self) -> None:
        if not MODEL_PATH.exists() or not METADATA_PATH.exists():
            raise RuntimeError("Artefactos del modelo no encontrados. Ejecuta primero: python ml/train.py")
        self.pipeline = joblib.load(MODEL_PATH)
        self.metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
        self.features = [v["id"] for v in self.metadata["variables"]]

    def get_model_info(self) -> dict:
        return self.metadata

    def predict(self, payload: PredictionRequest, threshold: float = 0.50) -> dict:
        input_dict = payload.model_dump()
        df_input = pd.DataFrame([input_dict])[self.features]

        proba = float(self.pipeline.predict_proba(df_input)[0][1])
        porcentaje = round(proba * 100.0, 1)

        # Cálculo de contribución relativa respecto a la media de entrenamiento
        scaler = self.pipeline.named_steps["scaler"]
        clf = self.pipeline.named_steps["classifier"]
        scaled_vals = scaler.transform(df_input)[0]
        coefs = clf.coef_[0]

        contribuciones = []
        for idx, feat in enumerate(self.features):
            aporte = round(float(scaled_vals[idx] * coefs[idx]), 4)
            if aporte > 0.05:
                impacto = "positivo"
            elif aporte < -0.05:
                impacto = "negativo"
            else:
                impacto = "neutral"

            contribuciones.append(
                FeatureContribution(
                    variable=feat,
                    etiqueta=LABELS_MAP.get(feat, feat),
                    impacto=impacto,
                    valor_aportado=aporte,
                )
            )

        contribuciones.sort(key=lambda c: abs(c.valor_aportado), reverse=True)

        if proba >= threshold:
            clasificacion = "Probable aprobación"
            nivel_alerta = "bajo" if proba >= 0.70 else "moderado"
        else:
            clasificacion = "Posible necesidad de refuerzo académico"
            nivel_alerta = "alto" if proba < 0.35 else "moderado"

        return {
            "probabilidad_aprobacion": round(proba, 4),
            "porcentaje_aprobacion": porcentaje,
            "umbral_aplicado": threshold,
            "clasificacion": clasificacion,
            "nivel_alerta": nivel_alerta,
            "contribuciones": contribuciones,
        }
