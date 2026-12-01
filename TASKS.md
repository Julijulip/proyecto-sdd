# TASKS.md — Plan de Ejecución y Trazabilidad (SDD)

**Proyecto:** Education — Modelado Probabilístico y Acompañamiento Académico  
**Programa:** Análisis y Desarrollo de Software (ADSO) — SENA  
**Equipo:** Juliana Diaz y John Sebastian Contreras  

---

## Fase 1: Fundamentos y Especificación (SDD)

### T-001: Redacción de Constitución Ética y Metodológica (`CONSTITUTION.md`)
- **Requisitos:** RNF-01, RNF-02, RNF-03
- **Descripción:** Definir principios no negociables: orientación pedagógica no punitiva, privacidad stateless sin almacenamiento de datos personales y transparencia del umbral del 50%.
- **Estado:** Completada.

### T-002: Especificación Funcional y Técnica (`PROJECT_SPEC.md`)
- **Requisitos:** RF-01 a RF-13
- **Descripción:** Documentar arquitectura desacoplada (React/Vite + FastAPI/Scikit-learn), contratos de API, validación de entradas y reglas del simulador determinista.
- **Estado:** Completada.

### T-003: Plan de Arquitectura y Flujo de Datos (`PLAN.md` y `AGENTS.md`)
- **Requisitos:** RNF-04, RNF-05
- **Descripción:** Establecer estructura de carpetas (`backend/`, `frontend/`), pipeline de Machine Learning y protocolos de calidad de código.
- **Estado:** Completada.

---

## Fase 2: Ciencia de Datos y Modelo Predictivo (ML)

### T-004: Pipeline de Entrenamiento y Validación (`backend/ml/train.py`)
- **Requisitos:** RF-01, RF-02, RF-03
- **Descripción:** Cargar dataset *UCI Student Performance* (395 registros, CC BY 4.0), prevenir *data leakage* excluyendo notas finales de los predictores, entrenar `LogisticRegression` con `StandardScaler` y exportar artefactos `.joblib` y `model_metadata.json`.
- **Métricas obtenidas:** Accuracy 79.75%, ROC-AUC 0.8741, Recall riesgo (clase 0) 84.62%.
- **Estado:** Completada.

---

## Fase 3: Backend REST API (FastAPI)

### T-005: Esquemas Pydantic y Servicios de Inferencia (`backend/app/`)
- **Requisitos:** RF-04, RF-05, RF-06
- **Descripción:** Implementar validación estricta de rangos, cálculo de probabilidad sigmoide, aportes lineales por variable y motor de recomendaciones pedagógicas deterministas (`guidance_service.py`).
- **Estado:** Completada.

### T-006: Endpoints REST y Pruebas Automatizadas (`tests/test_api.py`)
- **Requisitos:** RF-07, RNF-06
- **Descripción:** Exponer `/api/v1/health`, `/api/v1/model-info` y `/api/v1/predict` con CORS habilitado y verificar funcionamiento mediante `pytest` (`4 passed`).
- **Estado:** Completada.

---

## Fase 4: Frontend Interactivo y Simulador Matemático (React + Vite)

### T-007: Sistema de Diseño y Navegación (`theme.css`, `Navbar.jsx`, `Footer.jsx`)
- **Requisitos:** RF-08, RNF-07
- **Descripción:** Implementar interfaz responsiva con soporte de tema claro/oscuro y paleta accesible (Índigo, Esmeralda y Ámbar).
- **Estado:** Completada.

### T-008: Vista Predictor IA en Tiempo Real (`PredictorPage.jsx`, `ProbabilityGauge.jsx`)
- **Requisitos:** RF-04, RF-05, RF-06
- **Descripción:** Construir controles deslizantes interactivos conectados a la API, medidor visual con umbral del 50%, tabla de factores de aporte y panel de acompañamiento.
- **Estado:** Completada.

### T-009: Simulador Determinista de Calificaciones (`SimulatorPage.jsx`, `gradeCalculator.js`)
- **Requisitos:** RF-09, RF-10, RF-11
- **Descripción:** Implementar cálculo aritmético ponderado exacto para puntos acumulados, promedio necesario en porcentaje restante y simulación de nota futura.
- **Estado:** Completada.

### T-010: Vistas Informativas (`HomePage.jsx`, `ModelInfoPage.jsx`, `AboutPage.jsx`)
- **Requisitos:** RF-12, RF-13
- **Descripción:** Exponer fundamento matemático de la función sigmoide, métricas reales del modelo, limitaciones éticas e información del equipo ADSO.
- **Estado:** Completada.

---

## Fase 5: Despliegue en Producción y Sustentación

### T-011: Integración End-to-End y Control de Versiones en GitHub
- **Descripción:** Publicar repositorio en `Julijulip/proyecto-sdd` con historial limpio y configuración lista para la nube.
- **Estado:** Completada.

### T-012: Despliegue del Backend en Render
- **Descripción:** Publicar API FastAPI y entrenamiento automático en `https://proyecto-sdd.onrender.com`.
- **Estado:** Completada.

### T-013: Despliegue del Frontend en Vercel
- **Descripción:** Publicar aplicación web en `https://proyecto-sdd.vercel.app/` conectada al backend en producción.
- **Estado:** Completada.

### T-014: Sustentación Académica ante Instructores SENA
- **Descripción:** Presentación de la metodología SDD, fundamentación matemática de Regresión Logística y demostración en vivo del sistema.
- **Estado:** En progreso (listo para sustentación).