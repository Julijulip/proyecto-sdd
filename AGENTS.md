# AGENTS.md — Reglas de Desarrollo SDD para Education

1. **Spec-Driven Development:** Consulta siempre CONSTITUTION.md, PROJECT_SPEC.md, PLAN.md y TASKS.md antes de implementar o modificar funcionalidades.
2. **Separación IA vs. Matemática:** El modelo predictivo (backend/app/services/ml_service.py) usa Regresión Logística probabilística. El simulador de calificaciones (frontend/src/utils/gradeCalculator.js) es aritmética determinista pura. Nunca mezcles ambos conceptos.
3. **Privacidad y Ética:** Prohibido solicitar o almacenar nombres, documentos de identidad o datos sensibles. Toda predicción debe mostrar aviso orientador y no determinista.
4. **Rigor de Datos:** Prohibido usar notas finales como predictores (data leakage) o inventar métricas y coeficientes.
5. **Trazabilidad:** Referencia el ID de tarea (T-XXX) en commits y actualiza su estado en TASKS.md solo tras ejecutar pruebas verificables.
