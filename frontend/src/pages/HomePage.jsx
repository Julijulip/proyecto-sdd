import { BrainCircuit, Calculator, ShieldCheck, ArrowRight } from "lucide-react";

export default function HomePage({ onNavigate }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section className="card" style={{ padding: "2.25rem" }}>
        <span className="badge badge-ml" style={{ marginBottom: "0.75rem" }}>SENA • Análisis y Desarrollo de Software</span>
        <h1 style={{ fontSize: "2.1rem", marginBottom: "0.75rem" }}>
          Comprende tu progreso académico y proyecta tus metas a tiempo
        </h1>
        <p style={{ color: "var(--text-muted)", maxWidth: "740px", marginBottom: "1.5rem" }}>
          <strong>Education</strong> combina aprendizaje automático supervisado (Regresión Logística) y cálculo matemático determinista
          para detectar oportunidades de mejora antes del cierre del periodo. Una herramienta de orientación pedagógica, nunca de sanción.
        </p>
        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => onNavigate("predictor")}>
            <BrainCircuit size={18} /> Probar Predictor IA <ArrowRight size={16} />
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate("simulator")}>
            <Calculator size={18} /> Abrir Simulador de Notas
          </button>
        </div>
      </section>

      <section className="grid-3">
        <div className="card">
          <span className="badge badge-ml" style={{ marginBottom: "0.6rem" }}>Inteligencia Artificial</span>
          <h3 style={{ marginBottom: "0.5rem" }}>1. Predicción Probabilística</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Utiliza <strong>Regresión Logística</strong> entrenada con datos reales para estimar la probabilidad de aprobación (0% a 100%)
            a partir de asistencia, parciales, participación y entregas.
          </p>
        </div>
        <div className="card">
          <span className="badge badge-math" style={{ marginBottom: "0.6rem" }}>Matemática Determinista</span>
          <h3 style={{ marginBottom: "0.5rem" }}>2. Simulador de Calificaciones</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Calcula exactamente tus puntos acumulados, porcentaje pendiente y qué nota necesitas sacar en las evaluaciones restantes.
            100% aritmética exacta, sin conjeturas.
          </p>
        </div>
        <div className="card">
          <span className="badge badge-warn" style={{ marginBottom: "0.6rem" }}>Enfoque Humano</span>
          <h3 style={{ marginBottom: "0.5rem" }}>3. Acompañamiento Ético</h3>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            Identifica indicadores que requieren atención y sugiere acciones de refuerzo y tutoría docente sin almacenar datos personales.
          </p>
        </div>
      </section>

      <div className="alert-box">
        <ShieldCheck size={18} style={{ verticalAlign: "middle", marginRight: "0.4rem" }} />
        <strong>Principio ético fundamental:</strong> Ninguna predicción reemplaza el criterio del docente ni determina automáticamente la calificación de un estudiante.
      </div>
    </div>
  );
}
