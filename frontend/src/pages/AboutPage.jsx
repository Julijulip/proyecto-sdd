export default function AboutPage() {
  const team = [
    { name: "Juliana Diaz", role: "Aprendiz ADSO • Análisis, Especificación SDD y UX" },
    { name: "John Sebastian Contreras", role: "Aprendiz ADSO • Ciencia de Datos y Validación ML" },
    { name: "Camilo Ruiz López", role: "Aprendiz ADSO • Arquitectura Full Stack e Integración" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div className="card">
        <span className="badge badge-ml">SENA • Programa Análisis y Desarrollo de Software (ADSO)</span>
        <h2 style={{ marginTop: "0.5rem", marginBottom: "0.6rem" }}>Acerca del Proyecto Education</h2>
        <p style={{ color: "var(--text-muted)" }}>
          <strong>Education</strong> nace de la investigación aplicada en aprendizaje supervisado (<em>«Regresión logística aplicada a la educación»</em>)
          y fue construido siguiendo <strong>Spec-Driven Development (SDD)</strong>, garantizando trazabilidad desde la constitución ética
          y especificación funcional hasta la implementación y pruebas automatizadas.
        </p>
      </div>

      <div className="grid-3">
        {team.map((member) => (
          <div key={member.name} className="card">
            <h3>{member.name}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "0.35rem" }}>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
