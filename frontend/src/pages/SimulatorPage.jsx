import { useState } from "react";
import { Plus, Trash2, Calculator } from "lucide-react";
import { calculateGradeSimulation } from "../utils/gradeCalculator";

export default function SimulatorPage() {
  const [minGrade, setMinGrade] = useState(0.0);
  const [maxGrade, setMaxGrade] = useState(5.0);
  const [passingGrade, setPassingGrade] = useState(3.0);
  const [simulatedFuture, setSimulatedFuture] = useState("3.5");
  const [grades, setGrades] = useState([
    { id: 1, name: "Corte 1 / Parciales", score: 2.8, weight: 60 },
  ]);

  const addRow = () => {
    setGrades((prev) => [...prev, { id: Date.now(), name: `Evaluación ${prev.length + 1}`, score: 3.0, weight: 10 }]);
  };

  const removeRow = (id) => {
    if (grades.length > 1) setGrades((prev) => prev.filter((g) => g.id !== id));
  };

  const updateRow = (id, field, value) => {
    setGrades((prev) => prev.map((g) => (g.id === id ? { ...g, [field]: value } : g)));
  };

  const sim = calculateGradeSimulation(grades, Number(minGrade), Number(maxGrade), Number(passingGrade), simulatedFuture);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div>
        <span className="badge badge-math">Cálculo Matemático Determinista • No es IA</span>
        <h2 style={{ marginTop: "0.4rem" }}>Simulador de Calificaciones Ponderadas</h2>
        <p style={{ color: "var(--text-muted)" }}>
          Registra tus evaluaciones actuales y su porcentaje para calcular exactamente cuánto necesitas para aprobar.
        </p>
      </div>

      <div className="card">
        <h4 style={{ marginBottom: "0.85rem" }}>Configuración de Escala Académica</h4>
        <div className="grid-3">
          <div>
            <label className="form-label">Nota mínima escala</label>
            <input className="input mono" type="number" step="0.1" value={minGrade} onChange={(e) => setMinGrade(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Nota máxima escala</label>
            <input className="input mono" type="number" step="0.1" value={maxGrade} onChange={(e) => setMaxGrade(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Nota mínima aprobación</label>
            <input className="input mono" type="number" step="0.1" value={passingGrade} onChange={(e) => setPassingGrade(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h3>Evaluaciones Registradas</h3>
            <button className="btn btn-outline" onClick={addRow}><Plus size={16} /> Agregar corte</button>
          </div>

          {grades.map((item) => (
            <div key={item.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr auto", gap: "0.5rem", marginBottom: "0.65rem", alignItems: "center" }}>
              <input className="input" value={item.name} onChange={(e) => updateRow(item.id, "name", e.target.value)} placeholder="Nombre" />
              <input className="input mono" type="number" step="0.1" value={item.score} onChange={(e) => updateRow(item.id, "score", e.target.value)} title="Nota" />
              <input className="input mono" type="number" step="1" value={item.weight} onChange={(e) => updateRow(item.id, "weight", e.target.value)} title="Porcentaje %" />
              <button className="btn btn-outline" onClick={() => removeRow(item.id)} aria-label="Eliminar"><Trash2 size={15} /></button>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <Calculator size={18} /> Resultado Matemático
          </h3>

          {sim.error ? (
            <div className="alert-box warn">{sim.error}</div>
          ) : (
            <>
              <div className={`alert-box ${sim.status === "impossible" || sim.status === "failed_complete" ? "warn" : "success"}`} style={{ marginBottom: "1rem" }}>
                <strong>{sim.statusMessage}</strong>
              </div>

              <table>
                <tbody>
                  <tr><td>Porcentaje evaluado</td><td className="mono">{sim.evaluatedWeight}%</td></tr>
                  <tr><td>Porcentaje pendiente</td><td className="mono">{sim.pendingWeight}%</td></tr>
                  <tr><td>Promedio ponderado actual</td><td className="mono">{sim.currentWeightedAvg.toFixed(2)}</td></tr>
                  <tr><td>Puntos acumulados</td><td className="mono">{sim.accumulatedPoints.toFixed(2)} / {passingGrade}</td></tr>
                  {sim.neededAverage !== null && (
                    <tr><td><strong>Promedio necesario restante</strong></td><td className="mono"><strong>{sim.neededAverage.toFixed(2)}</strong></td></tr>
                  )}
                </tbody>
              </table>

              {sim.pendingWeight > 0 && (
                <div style={{ marginTop: "1.2rem", paddingTop: "1rem", borderTop: "1px solid var(--border)" }}>
                  <label className="form-label">
                    <span>Simular nota futura en el {sim.pendingWeight}% restante:</span>
                    <span className="mono">{simulatedFuture}</span>
                  </label>
                  <input
                    type="range" min={minGrade} max={maxGrade} step="0.1"
                    value={simulatedFuture} onChange={(e) => setSimulatedFuture(e.target.value)}
                  />
                  {sim.projectedFinal !== null && (
                    <p style={{ marginTop: "0.5rem" }}>
                      Nota final proyectada: <strong className="mono">{sim.projectedFinal.toFixed(2)}</strong>{" "}
                      ({sim.projectedFinal >= Number(passingGrade) ? "Aprobaría" : "No alcanzaría la mínima"})
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
