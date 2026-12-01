export default function ProbabilityGauge({ percentage, threshold = 50, classification }) {
  const isAbove = percentage >= threshold;
  const fillColor = percentage >= 70 ? "var(--secondary)" : percentage >= 50 ? "var(--primary)" : "var(--warning)";

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.5rem" }}>
        <span className="mono" style={{ fontSize: "2.4rem", fontWeight: 800, color: fillColor }}>
          {percentage.toFixed(1)}%
        </span>
        <span className={`badge ${isAbove ? "badge-math" : "badge-warn"}`}>{classification}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, percentage))}%`, backgroundColor: fillColor }} />
        <div
          title={`Umbral orientador: ${threshold}%`}
          style={{
            position: "absolute", left: `${threshold}%`, top: 0, bottom: 0,
            width: "3px", backgroundColor: "var(--text)", opacity: 0.7
          }}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.35rem" }}>
        <span>0% (Mayor apoyo)</span>
        <span>Umbral {threshold}%</span>
        <span>100% (Alta probabilidad)</span>
      </div>
    </div>
  );
}
