import { Lightbulb } from "lucide-react";

export default function GuidancePanel({ recomendaciones }) {
  if (!recomendaciones || recomendaciones.length === 0) return null;
  return (
    <div style={{ marginTop: "1.25rem" }}>
      <h4 style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.75rem" }}>
        <Lightbulb size={18} color="var(--secondary)" /> Acompañamiento Académico Sugerido
      </h4>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {recomendaciones.map((rec, idx) => (
          <div key={idx} className={`alert-box ${rec.prioridad === "alta" ? "warn" : "success"}`}>
            <strong>{rec.categoria}:</strong> {rec.mensaje}
          </div>
        ))}
      </div>
    </div>
  );
}
