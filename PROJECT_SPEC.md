# PROJECT_SPEC.md — Especificación de Requisitos de Software

## 1. Información General
- **Nombre del proyecto:** Education
- **Subtítulo:** Modelado probabilístico y acompañamiento académico mediante Regresión Logística
- **Versión de especificación:** 1.0.0 (MVP)
- **Equipo de desarrollo:** Juliana Diaz, John Sebastian Contreras — Aprendices ADSO (SENA)

## 2. Descripción General
**Education** es una aplicación web interactiva diseñada para apoyar a estudiantes y docentes en el seguimiento temprano del rendimiento académico. Integra dos motores claramente diferenciados:
1. Un **módulo predictivo basado en Machine Learning supervisado (Regresión Logística)** que estima la probabilidad de aprobación académica a partir de indicadores de desempeño tempranos.
2. Un **simulador determinista de calificaciones** que calcula promedios ponderados, puntos acumulados y la nota exacta requerida en evaluaciones pendientes para alcanzar el umbral aprobatorio.
3. Un **módulo de acompañamiento académico** basado en reglas pedagógicas deterministas que traduce los resultados en orientaciones prácticas de mejora.

## 3. Planteamiento del Problema y Justificación
- **Problema:** En los procesos formativos, la detección de dificultades académicas suele ocurrir de manera tardía (al cierre del trimestre o semestre), cuando el margen de recuperación mediante tutorías, refuerzos o ajustes en los hábitos de estudio es mínimo.
- **Justificación:** Aprovechar indicadores tempranos disponibles durante el curso (asistencia, evaluaciones parciales, participación y entrega de actividades) mediante regresión logística permite generar alertas preventivas y comprensibles. Complementar esta estimación con un simulador matemático exacto empodera al estudiante para planificar su esfuerzo y facilita al docente focalizar el acompañamiento humano.

## 4. Objetivos
### 4.1 Objetivo General
Desarrollar una aplicación web de acompañamiento académico basada en Spec-Driven Development que integre un modelo de regresión logística para estimar la probabilidad de aprobación y un simulador matemático para orientar la toma de decisiones educativas tempranas.

### 4.2 Objetivos Específicos
1. Entrenar, evaluar y documentar un modelo de clasificación binaria mediante `LogisticRegression` de `scikit-learn` sobre datos académicos verificados, previniendo fuga de información.
2. Implementar una interfaz de predicción probabilística que explique los factores asociados al resultado y permita explorar escenarios hipotéticos sin presentar las estimaciones como certezas.
3. Construir un simulador matemático determinista de calificaciones ponderadas con validación exhaustiva de casos borde.
4. Incorporar un sistema de recomendaciones pedagógicas basado en reglas de negocio comprensibles y no punitivas.
5. Transparentar las métricas reales del modelo, su funcionamiento matemático (función sigmoide) y sus limitaciones técnicas y éticas dentro de la propia plataforma.

## 5. Alcance y Exclusiones
### 5.1 Dentro del Alcance (MVP)
- Acceso web directo sin registro, inicio de sesión ni persistencia en base de datos (*stateless*).
- Predicción individual de probabilidad de aprobación ($0\%$ a $100\%$) con umbral inicial orientador del $50\%$.
- Simulación interactiva "¿Qué pasaría si...?" modificando variables de entrada del modelo.
- Calculadora/simulador determinista de calificaciones ponderadas con escala y nota mínima configurables (por defecto: escala `0.0` a `5.0`, nota mínima `3.0`).
- Generación de recomendaciones de estudio y alerta temprana mediante reglas deterministas.
- Sección dedicada de transparencia técnica del modelo y presentación del proyecto.

### 5.2 Fuera del Alcance (Exclusiones)
- Autenticación de usuarios, roles con permisos o gestión de contraseñas.
- CRUD de estudiantes, docentes, cursos, matrículas o calificaciones institucionales.
- Almacenamiento histórico en base de datos relacional o NoSQL.
- Integración con APIs de Inteligencia Artificial Generativa (LLMs).
- Generación automatizada de decisiones sancionatorias o actas oficiales de calificación.

## 6. Actores
- **Estudiante / Aprendiz:** Ingresa sus indicadores actuales para conocer su probabilidad estimada de aprobación, simular escenarios de mejora y calcular cuánto necesita en sus evaluaciones restantes.
- **Docente / Instructor:** Utiliza la herramienta como apoyo orientador durante tutorías para analizar casos académicos, ilustrar el impacto de la asistencia o entregas y focalizar refuerzos tempranos.

## 7. Historias de Usuario
- **HU-01 (Predicción temprana):** Como estudiante o docente, quiero ingresar indicadores académicos parciales y obtener la probabilidad estimada de aprobación para identificar oportunamente si se requiere refuerzo académico.
- **HU-02 (Interpretación y escenarios):** Como estudiante, quiero entender qué indicadores influyen más en mi resultado y probar escenarios hipotéticos para visualizar cómo cambiaría la probabilidad estimada.
- **HU-03 (Simulador de notas):** Como estudiante, quiero registrar mis notas parciales y sus porcentajes para saber exactamente cuánto necesito sacar en las evaluaciones pendientes para aprobar la materia.
- **HU-04 (Acompañamiento pedagógico):** Como estudiante, quiero recibir sugerencias constructivas basadas en mis indicadores más bajos para saber qué acciones de estudio o consulta docente priorizar.
- **HU-05 (Transparencia del modelo):** Como docente o evaluador académico, quiero consultar con qué datos, variables y métricas reales fue entrenado el modelo para conocer su confiabilidad y limitaciones.

## 8. Requisitos Funcionales
| ID | Nombre | Descripción |
| :--- | :--- | :--- |
| **RF-01** | Navegación modular | El sistema deberá permitir navegar fluidamente entre los módulos: *Inicio*, *Predictor Académico*, *Simulador de Calificaciones*, *Información del Modelo* y *Acerca del Proyecto*. |
| **RF-02** | Captura y validación de variables ML | El módulo de predicción deberá solicitar los indicadores definidos en el modelo entrenado (ej. porcentaje de asistencia `0–100 %`, calificación parcial acumulada `0.0–5.0`, participación activa y porcentaje de actividades entregadas `0–100 %`) validando tipos y rangos antes de inferir. |
| **RF-03** | Estimación probabilística | El backend deberá ejecutar el modelo de regresión logística entrenado y retornar la probabilidad de aprobación $P(y=1) \in [0,1]$, expresada al usuario como porcentaje (`0.0 %` a `100.0 %`). |
| **RF-04** | Clasificación orientadora | El sistema deberá clasificar el resultado usando el umbral operativo configurado (inicialmente `50 %`): $\ge 50\%$ como *"Probable aprobación"* y $< 50\%$ como *"Posible necesidad de refuerzo académico"*. |
| **RF-05** | Explicabilidad e indicadores clave | El predictor deberá mostrar qué variables ingresadas contribuyen positiva o negativamente al índice lineal $z$ respecto al promedio de referencia, acompañado de un aviso explícito de que la estimación no constituye certeza ni causalidad. |
| **RF-06** | Explorador de escenarios hipotéticos | El usuario deberá poder ajustar mediante controles deslizantes (*sliders*) los indicadores ingresados para observar en tiempo real la variación de la probabilidad estimada. |
| **RF-07** | Configuración del simulador de notas | El simulador matemático deberá permitir configurar la escala de calificación (por defecto mínimo `0.0`, máximo `5.0`) y la nota mínima de aprobación (por defecto `3.0`). |
| **RF-08** | Registro dinámico de cortes evaluativos | El usuario deberá poder agregar, editar o eliminar evaluaciones parciales indicando la calificación obtenida y su peso porcentual (`%`). |
| **RF-09** | Cálculo determinista de aprobación | El simulador deberá calcular y mostrar: promedio ponderado actual, puntos acumulados sobre la nota final, porcentaje evaluado, porcentaje pendiente, puntos faltantes y promedio mínimo necesario en el porcentaje restante. |
| **RF-10** | Simulación de notas futuras | El simulador deberá permitir ingresar una calificación hipotética para el porcentaje restante y proyectar la nota final definitiva. |
| **RF-11** | Manejo de casos especiales del simulador | El sistema deberá detectar y notificar claramente cuando: (a) la suma de porcentajes supere `100 %`, (b) ya se hayan alcanzado los puntos necesarios para aprobar (`nota necesaria <= nota mínima de escala`), (c) no sea matemáticamente posible aprobar (`nota necesaria > nota máxima de escala`), o (d) ya esté evaluado el `100 %`. |
| **RF-12** | Motor de acompañamiento académico | A partir de los indicadores ingresados en el predictor y/o simulador, el sistema deberá generar mediante reglas de negocio deterministas recomendaciones de estudio, hábitos y sugerencias de consulta docente. |
| **RF-13** | Ficha técnica y transparencia del modelo | El sistema deberá exhibir el fundamento matemático (función sigmoide), el origen y licencia del dataset, las variables utilizadas, las métricas reales de evaluación (Accuracy, Precision, Recall, F1, ROC-AUC, Matriz de Confusión) y sus limitaciones. |

## 9. Requisitos No Funcionales
| ID | Categoría | Descripción |
| :--- | :--- | :--- |
| **RNF-01** | Rendimiento | Las respuestas de inferencia del modelo y cálculos del simulador deben ejecutarse en menos de `300 ms` en entorno local. |
| **RNF-02** | Usabilidad y UX | Interfaz intuitiva, moderna y *responsive* (adaptable a escritorio y dispositivos móviles), diferenciando visualmente el módulo de IA (probabilístico) del simulador (matemático). |
| **RNF-03** | Accesibilidad | Cumplimiento de contraste legible, soporte de modo claro/oscuro opcional o tema limpio de alto contraste, etiquetas asociadas a todos los campos y mensajes de error descriptivos. |
| **RNF-04** | Privacidad | Procesamiento 100 % en memoria (*stateless*); cero almacenamiento de datos personales en bases de datos o logs persistentes. |
| **RNF-05** | Mantenibilidad | Arquitectura desacoplada (Frontend React + Vite / Backend FastAPI) con código modular, tipado estático en esquemas Pydantic y separación entre lógica de negocio, rutas HTTP y artefactos ML. |
| **RNF-06** | Reproducibilidad | Entrenamiento del modelo encapsulado en scripts deterministas (`random_state=42`) con serialización mediante `joblib`. |

## 10. Reglas de Negocio
- **RN-01 (Fórmula del simulador):** Sea $c_i$ la calificación de la evaluación $i$ y $p_i \in (0, 100]$ su porcentaje. Los puntos acumulados son $A = \sum (c_i \cdot \frac{p_i}{100})$. El porcentaje evaluado es $P_{eval} = \sum p_i$ y el pendiente es $P_{pend} = 100 - P_{eval}$. Si $P_{pend} > 0$, la nota promedio necesaria en el porcentaje restante para alcanzar la nota mínima $N_{min}$ es:
  $$N_{necesaria} = \frac{N_{min} - A}{P_{pend} / 100}$$
  *(Verificación con ejemplo de referencia: $c_1 = 2.8$ al $60\% \Rightarrow A = 1.68$. Con $N_{min} = 3.0$ y $P_{pend} = 40\%$, $N_{necesaria} = \frac{3.0 - 1.68}{0.40} = \frac{1.32}{0.40} = 3.30$).*
- **RN-02 (Clasificación binaria ML):** Para la probabilidad estimada $\hat{p} = P(y=1 \mid X)$ y umbral $\tau = 0.50$: si $\hat{p} \ge \tau \Rightarrow \text{Clase } 1$ (*Probable aprobación*); si $\hat{p} < \tau \Rightarrow \text{Clase } 0$ (*Posible necesidad de refuerzo académico*).
- **RN-03 (Prioridad ética de métricas):** Durante la validación del modelo, se vigilará especialmente el *Recall* de la clase `0` (estudiantes en riesgo de no aprobar) para minimizar falsos negativos que dejen sin acompañamiento a un estudiante que lo requiere.
- **RN-04 (Reglas de acompañamiento):** Las recomendaciones se activarán por umbrales transparentes (ej. asistencia $< 80\%$, actividades entregadas $< 80\%$, calificación parcial $< 3.0$, o probabilidad estimada $< 50\%$) utilizando lenguaje motivador y no punitivo.

## 11. Especificación de Machine Learning
- **Tarea:** Clasificación binaria supervisada.
- **Algoritmo:** Regresión Logística (`sklearn.linear_model.LogisticRegression`).
- **Formulación matemática:**
  $$z = \beta_0 + \sum_{j=1}^{k} \beta_j x_j, \qquad P(y=1 \mid x) = \sigma(z) = \frac{1}{1 + e^{-z}}$$
- **Variables conceptuales iniciales:** Asistencia (`%`), Calificación parcial (`0.0–5.0`), Participación activa, Actividades entregadas (`%`).
- **Nota de rigor sobre coeficientes ilustrativos:** Los valores $\beta_0 = -3$, $\beta_1 = 0,04$, $\beta_2 = 0,5$ mostrados en la presentación académica corresponden únicamente a un ejemplo didáctico de cálculo manual y no forman parte del artefacto de producción.
- **Alineación con dataset real:** Si el dataset público seleccionado no contiene exactamente las 4 variables en las escalas anteriores, se documentará el mapeo exacto de variables en `PLAN.md` y en la sección *Información del Modelo* de la interfaz.

## 12. Decisiones Pendientes de Confirmación Formal
1. **Integrantes del equipo:** Listado exacto de nombres completos de los aprendices ADSO para figurar en la sección *Acerca del proyecto* y créditos.
2. **Dataset definitivo:** Confirmar si el equipo aportará un CSV institucional anonimizado o si se empleará el dataset público verificado propuesto en `PLAN.md` (UCI *Student Performance* / Kaggle *Student Performance* adaptado y documentado).