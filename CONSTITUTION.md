# CONSTITUTION.md — Principios Rectores de Education

## 1. Identidad y Propósito
- **Nombre del proyecto:** Education.
- **Naturaleza:** Plataforma web académica de orientación y acompañamiento estudiantil basada en aprendizaje automático supervisado (Regresión Logística) y cálculo matemático determinista.
- **Origen académico:** Proyecto formativo desarrollado por aprendices del programa Análisis y Desarrollo de Software (ADSO) del SENA, fundamentado en la presentación institucional *«Regresión logística aplicada a la educación»*.
- **Propósito fundamental:** Transformar indicadores académicos tempranos en alertas orientadoras y simulaciones claras que permitan a estudiantes y docentes identificar oportunidades de mejora antes del cierre del periodo académico.

## 2. Principios de Desarrollo (Spec-Driven Development)
1. **Especificación antes que código:** Ningún módulo, endpoint o componente visual se implementará sin estar previamente definido y trazado en `PROJECT_SPEC.md`, `PLAN.md` y `TASKS.md`.
2. **Separación estricta entre IA y Matemática Determinista:** Los cálculos de promedios ponderados, puntos acumulados y notas necesarias son operaciones aritméticas exactas y **nunca** deberán presentarse al usuario como Inteligencia Artificial o Machine Learning.
3. **Simplicidad arquitectónica (MVP Stateless):** Se priorizará una arquitectura sin almacenamiento permanente de datos personales ni sistemas complejos de gestión escolar (LMS/ERP).
4. **Rigor y honestidad científica:** Prohibido fabricar métricas, inventar coeficientes entrenados o presentar ejemplos didácticos y pruebas con datos sintéticos como evidencia de validación académica real.

## 3. Uso Responsable de Machine Learning
- **Algoritmo base:** Regresión Logística binaria (`LogisticRegression` de `scikit-learn`) orientada a estimar probabilidades continuas $P(y=1) \in [0, 1]$.
- **Naturaleza probabilística:** Toda salida del modelo deberá comunicarse como una estimación estadística condicionada a las variables de entrada, jamás como una certeza absoluta ni una sentencia determinista.
- **No causalidad:** El sistema no afirmará ni garantizará que modificar una variable (por ejemplo, subir la asistencia) asegure matemáticamente la aprobación de una asignatura.

## 4. Calidad y Procedencia de los Datos
- **Fuentes autorizadas:** Solo se utilizarán conjuntos de datos académicos públicos con licencia abierta verificada o datos institucionales debidamente anonimizados y autorizados.
- **Prevención de fuga de información (Data Leakage):** Queda estrictamente prohibido incluir calificaciones finales o variables posteriores al momento de corte como variables predictoras del modelo.
- **Transparencia de limitaciones:** Si el conjunto de datos disponible carece de alguna variable ideal planteada en la fase conceptual, el modelo se ajustará exclusivamente a las variables verificadas y documentará dicha brecha de forma explícita en la aplicación.

## 5. Privacidad y Seguridad
- **Minimización de datos:** Education no solicitará nombres completos, números de documento de identidad, correos electrónicos, direcciones ni datos de contacto.
- **Procesamiento efímero (Stateless):** Las consultas realizadas en el predictor y el simulador se procesarán en memoria durante la sesión activa y no se persistirán en bases de datos ni archivos públicos.
- **Protección de repositorios:** Queda prohibido subir datos privados, credenciales, llaves API o registros reales de aprendices/estudiantes a repositorios públicos o privados de GitHub.
- **Protección de menores de edad:** Al operar sin captura ni almacenamiento de datos personales identificables, se mitiga el riesgo sobre datos sensibles de menores de edad. No se declarará cumplimiento legal formal sin auditoría institucional previa.

## 6. Prevención de Sesgos y Discriminación
- **Exclusión de atributos sensibles:** El modelo no utilizará variables demográficas, socioeconómicas, de género, etnia, origen o condición personal para emitir predicciones individuales.
- **Prioridad ética en la detección:** En coherencia con el criterio de balance ético definido en la propuesta académica, la evaluación de umbrales priorizará minimizar los casos de estudiantes que requieren apoyo académico y no son detectados oportunamente.

## 7. Supervisión Humana e Interpretación Responsable
- **Prohibición absoluta de uso punitivo:** Ninguna predicción generada por Education podrá utilizarse para sancionar, excluir, reprobar automáticamente, negar cupos, retirar apoyos o determinar la calificación oficial de un estudiante.
- **Criterio humano prevalente:** La herramienta es un insumo de apoyo para el diálogo pedagógico; toda decisión académica corresponde exclusivamente al docente y al estudiante.
- **Lenguaje empático:** Todos los mensajes, alertas y recomendaciones deberán redactarse en tono respetuoso, constructivo, motivador y orientado al aprendizaje (*«Predicción no equivale a destino; apoya la intervención oportuna»*).

## 8. Calidad del Código y Control de Versiones
- **Estándares:** Código modular, legible y tipado en Python (PEP 8, Type Hints, Pydantic) y estructurado por funcionalidades en React.
- **Reproducibilidad:** Todo entrenamiento del modelo debe fijar semilla aleatoria (`random_state`) y serializar tanto el preprocesamiento como el estimador en un `Pipeline` único.
- **Control de versiones:** Uso obligatorio de Git con commits descriptivos asociados a los identificadores de tarea (`T-XXX`) y flujo protegido sobre rama principal.

## 9. Experiencia de Usuario (UX) y Accesibilidad
- **Claridad cognitiva:** El estudiante debe comprender su situación académica en menos de 10 segundos mediante indicadores visuales intuitivos y explicaciones en lenguaje natural.
- **Accesibilidad:** Contraste adecuado de color (sin depender únicamente del color rojo/verde para transmitir alertas), etiquetas explícitas en formularios (`<label>`), navegación por teclado y diseño 100 % *responsive*.

## 10. Pruebas, Gestión de Cambios y Criterios de Aceptación
- **Validación obligatoria:** Toda regla matemática del simulador (incluyendo casos borde) y toda ruta de inferencia del modelo deben contar con pruebas verificables antes de marcarse como completadas.
- **Gestión de cambios:** Cualquier modificación al alcance, variables del modelo o reglas de negocio requiere actualizar primero `PROJECT_SPEC.md` y `PLAN.md`.
- **Criterio general de aceptación:** El sistema se considerará apto para sustentación únicamente cuando opere de extremo a extremo sin errores en tiempo de ejecución, diferencie explícitamente IA de cálculo matemático y exhiba con transparencia sus métricas reales y limitaciones.