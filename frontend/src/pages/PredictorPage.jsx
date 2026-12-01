import { useState, useEffect } from "react";
import { Sliders, RefreshCw, Info } from "lucide-react";
import { predictPerformance } from "../services/api";
import ProbabilityGauge from "../components/ProbabilityGauge";
import GuidancePanel from "../components/GuidancePanel";

export default function PredictorPage() {
  const [form, setForm] = useState({
    asistencia: 85,
    calificacion_parcial: 3.4,
    participacion: 70,
    actividades_entregadas: 80,
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await predictPerformance(form);
        setResult(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [form]);

  const updateField = (key, val) => setForm((prev) => ({ ...prev, [key]: Number(val) }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <span className="badge badge-ml">Módulo ML • Regresión Logística (Función Sigmoide)</span>
        <h2 style={{ marginTop: "0.4rem" }}>Predictor Temprano y Explorador de Escenarios</h2>
        <p style={{ color: "var(--text-muted)" }}>
          Ajusta los indicadores académicos para observar en tiempo real cómo varía la probabilidad estimada de aprobación.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.1rem" }}>
            <Sliders size={18} /> Indicadores del Estudiante
          </h3>

          <div className="form-group">
            <label className="form-label">
              <span>Asistencia a clases (%)</span>
              <span className="mono">{form.asistencia}%</span>
            </label>
            <input type="range" min="0" max="100" step="1" value={form.asistencia} onChange={(e) => updateField("asistencia", e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Calificación parcial (Corte 1: 0.0 - 5.0)</span>
              <span className="mono">{form.calificacion_parcial.toFixed(1)}</span>
            </label>
            <input type="range" min="0" max="5" step="0.1" value={form.calificacion_parcial} onChange={(e) => updateField("calificacion_parcial", e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Participación activa (%)</span>
              <span className="mono">{form.participacion}%</span>
            </label>
            <input type="range" min="0" max="100" step="1" value={form.participacion} onChange={(e) => updateField("participacion", e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">
              <span>Actividades entregadas (%)</span>
              <span className="mono">{form.actividades_entregadas}%</span>
            </label>
            <input type="range" min="0" max="100" step="1" value={form.actividades_entregadas} onChange={(e) => updateField("actividades_entregadas", e.target.value)} />
          </div>

          <button
            className="btn btn-outline"
            onClick={() => setForm({ asistencia: 85, calificacion_parcial: 3.4, participacion: 70, actividades_entregadas: 80 })}
          >
            <RefreshCw size={15} /> Restablecer valores base
          </button>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: "1rem" }}>Resultado Probabilístico</h3>
          {error && <div className="alert-box warn">{error}</div>}
          {!error && result && (
            <>
              <ProbabilityGauge
                percentage={result.porcentaje_aprobacion}
                threshold={result.umbral_aplicado * 100}
                classification={result.clasificacion}
              />

              <div style={{ marginTop: "1.25rem" }}>
                <h4 style={{ marginBottom: "0.5rem" }}>Factores asociados al resultado</h4>
                <table>
                  <thead>
                    <tr>
                      <th>Indicador</th>
                      <th>Tendencia</th>
                      <th>Aporte lineal (z)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.contribuciones.map((c) => (
                      <tr key={c.variable}>
                        <td>{c.etiqueta}</td>
                        <td>
                          <span className={`badge ${c.impacto === "positivo" ? "badge-math" : c.impacto === "negativo" ? "badge-warn" : "badge-ml"}`}>
                            {c.impacto}
                          </span>
                        </td>
                        <td className="mono">{c.valor_aportado > 0 ? `+${c.valor_aportado}` : c.valor_aportado}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <GuidancePanel recomendaciones={result.recomendaciones} />

              <div className="alert-box" style={{ marginTop: "1.25rem", fontSize: "0.82rem" }}>
                <Info size={15} style={{ verticalAlign: "middle", marginRight: "0.35rem" }} />
                {result.aviso_etico}
              </div>
            </>
          )}
          {loading && !result && <p>Calculando probabilidad...</p>}
        </div>
      </div>
    </div>
  );
}
