import { useState } from "react";
import { calculateGradeProjection } from "../utils/gradeCalculator";

export default function SimulatorPage() {
  const [minPassing, setMinPassing] = useState(3.0);
  const [targetGrade, setTargetGrade] = useState(3.5);
  const [cuts, setCuts] = useState([
    { id: 1, name: "Evaluación 1", grade: 2.8, weight: 60 },
  ]);

  const addCut = () => {
    const nextNumber = cuts.length + 1;
    setCuts([
      ...cuts,
      { id: Date.now(), name: `Evaluación ${nextNumber}`, grade: 3.0, weight: 10 },
    ]);
  };

  const updateCut = (id, field, value) => {
    setCuts(cuts.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const removeCut = (id) => {
    if (cuts.length <= 1) return;
    const filtered = cuts.filter((c) => c.id !== id);
    const reindexed = filtered.map((c, idx) =>
      /^Evaluación \d+$/.test(c.name) ? { ...c, name: `Evaluación ${idx + 1}` } : c
    );
    setCuts(reindexed);
  };

  const result = calculateGradeProjection(cuts, minPassing, targetGrade);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <span className="badge badge-math">Módulo Determinista • Aritmética Ponderada Exacta</span>
        <h2 style={{ marginTop: "0.4rem" }}>Simulador de Calificaciones y Meta Académica</h2>
        <p style={{ color: "var(--text-muted)" }}>
          Calcula con precisión matemática cuánto necesitas obtener en tus evaluaciones pendientes para alcanzar la nota aprobatoria.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3>Evaluaciones Registradas</h3>
            <button className="btn btn-outline" onClick={addCut}>+ Agregar corte</button>
          </div>

          <div className="grid-2" style={{ marginBottom: "1rem" }}>
            <div>
              <label style={{ fontSize: "0.85rem", fontWeight: 600 }}>Nota mínima aprobatoria</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={minPassing}
                onChange={(e) => setMinPassing(Number(e.target.value))}
                style={{ width: "100%", padding: "0.5rem", marginTop: "0.3rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}
              />
            </div>
            <div>
              <label style={{ fontSize: "0.85rem", fontWeight: 600 }}>Simular nota futura (0.0 - 5.0)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={targetGrade}
                onChange={(e) => setTargetGrade(Number(e.target.value))}
                style={{ width: "100%", padding: "0.5rem", marginTop: "0.3rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {cuts.map((cut) => (
              <div key={cut.id} style={{ padding: "0.85rem", borderRadius: "10px", border: "1px solid var(--border)", display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr auto", gap: "0.6rem", alignItems: "end" }}>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Evaluación</label>
                  <input
                    type="text"
                    value={cut.name}
                    onChange={(e) => updateCut(cut.id, "name", e.target.value)}
                    style={{ width: "100%", padding: "0.45rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Nota (0-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={cut.grade}
                    onChange={(e) => updateCut(cut.id, "grade", Number(e.target.value))}
                    style={{ width: "100%", padding: "0.45rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Peso (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={cut.weight}
                    onChange={(e) => updateCut(cut.id, "weight", Number(e.target.value))}
                    style={{ width: "100%", padding: "0.45rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}
                  />
                </div>
                <button
                  onClick={() => removeCut(cut.id)}
                  disabled={cuts.length <= 1}
                  title="Eliminar corte"
                  style={{ padding: "0.45rem 0.65rem", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", cursor: cuts.length <= 1 ? "not-allowed" : "pointer" }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
          <div>
            <h3 style={{ marginBottom: "1rem" }}>Proyección Matemática Exacta</h3>
            {result.error ? (
              <div style={{ padding: "1rem", borderRadius: "10px", background: "rgba(217, 119, 6, 0.12)", borderLeft: "4px solid var(--warning)" }}>
                {result.error}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="grid-2">
                  <div style={{ padding: "0.9rem", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Porcentaje evaluado</div>
                    <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>{result.evaluatedWeight}%</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Restante: {result.remainingWeight}%</div>
                  </div>
                  <div style={{ padding: "0.9rem", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Puntos acumulados</div>
                    <div style={{ fontSize: "1.4rem", fontWeight: 700 }}>{result.accumulatedPoints}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Meta mínima: {minPassing.toFixed(1)}</div>
                  </div>
                </div>

                {result.remainingWeight > 0 ? (
                  <div style={{ padding: "1.1rem", borderRadius: "12px", background: result.achievable ? "rgba(5, 150, 105, 0.1)" : "rgba(217, 119, 6, 0.12)", borderLeft: `4px solid ${result.achievable ? "var(--secondary)" : "var(--warning)"}` }}>
                    <div style={{ fontSize: "0.88rem", fontWeight: 600 }}>Promedio necesario en el {result.remainingWeight}% restante:</div>
                    <div style={{ fontSize: "2rem", fontWeight: 800, margin: "0.25rem 0" }}>
                      {result.requiredAverage > 0 ? result.requiredAverage.toFixed(2) : "0.00"} / 5.0
                    </div>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{result.statusMessage}</p>
                  </div>
                ) : (
                  <div style={{ padding: "1.1rem", borderRadius: "12px", background: "rgba(30, 64, 175, 0.1)", borderLeft: "4px solid var(--primary)" }}>
                    <div style={{ fontSize: "0.88rem", fontWeight: 600 }}>Nota Final Definitiva (100% evaluado):</div>
                    <div style={{ fontSize: "2rem", fontWeight: 800, margin: "0.25rem 0" }}>{result.accumulatedPoints.toFixed(2)} / 5.0</div>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{result.statusMessage}</p>
                  </div>
                )}

                {result.remainingWeight > 0 && (
                  <div style={{ padding: "0.9rem", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Si obtienes <strong>{targetGrade.toFixed(1)}</strong> en el {result.remainingWeight}% restante, tu nota final será:
                    </div>
                    <div style={{ fontSize: "1.35rem", fontWeight: 700, marginTop: "0.25rem", color: result.projectedFinal >= minPassing ? "var(--secondary)" : "var(--warning)" }}>
                      {result.projectedFinal.toFixed(2)} ({result.projectedFinal >= minPassing ? "Aprobaría" : "Requeriría mayor nota"})
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}