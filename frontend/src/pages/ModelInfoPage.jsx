import { useEffect, useState } from "react";
import { fetchModelInfo } from "../services/api";

export default function ModelInfoPage() {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchModelInfo().then(setInfo).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="alert-box warn">{error}</div>;
  if (!info) return <p>Cargando ficha técnica del modelo...</p>;

  const m = info.metricas_prueba;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <span className="badge badge-ml">Transparencia y Rigor Científico</span>
        <h2 style={{ marginTop: "0.4rem" }}>Especificación Técnica del Modelo de Regresión Logística</h2>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Fundamento Matemático (Función Sigmoide)</h3>
          <p style={{ color: "var(--text-muted)", margin: "0.6rem 0" }}>
            La regresión logística transforma una combinación lineal <span className="mono">z</span> de los indicadores del estudiante en una probabilidad entre 0 y 1:
          </p>
          <div className="alert-box mono" style={{ marginBottom: "0.8rem" }}>
            P(y = 1) = 1 / (1 + e^(-z))
          </div>
          <p style={{ fontSize: "0.9rem" }}>
            <strong>Dataset:</strong> {info.dataset.nombre} ({info.dataset.autores}) — Licencia <strong>{info.dataset.licencia}</strong> ({info.dataset.total_registros} registros).
          </p>
        </div>

        <div className="card">
          <h3>Métricas Reales en Conjunto de Prueba</h3>
          <table>
            <tbody>
              <tr><td>Línea base (DummyClassifier)</td><td className="mono">{(m.baseline_accuracy * 100).toFixed(2)}%</td></tr>
              <tr><td><strong>Accuracy (Exactitud)</strong></td><td className="mono"><strong>{(m.accuracy * 100).toFixed(2)}%</strong></td></tr>
              <tr><td>Precision</td><td className="mono">{(m.precision * 100).toFixed(2)}%</td></tr>
              <tr><td>Recall (Aprobados - Clase 1)</td><td className="mono">{(m.recall_aprobados_1 * 100).toFixed(2)}%</td></tr>
              <tr><td><strong>Recall (Detección de riesgo - Clase 0)</strong></td><td className="mono"><strong>{(m.recall_riesgo_0 * 100).toFixed(2)}%</strong></td></tr>
              <tr><td>F1-Score</td><td className="mono">{(m.f1_score * 100).toFixed(2)}%</td></tr>
              <tr><td>ROC-AUC</td><td className="mono">{m.roc_auc}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3>Limitaciones y Consideraciones Metodológicas</h3>
        <ul style={{ paddingLeft: "1.25rem", marginTop: "0.6rem", color: "var(--text-muted)" }}>
          {info.limitaciones.map((lim, i) => <li key={i} style={{ marginBottom: "0.4rem" }}>{lim}</li>)}
        </ul>
      </div>
    </div>
  );
}
