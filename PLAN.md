# PLAN.md — Plan Técnico de Implementación

## 1. Evaluación y Selección de Alternativa Tecnológica

Se evaluaron dos alternativas tecnológicas para implementar **Education**:

| Criterio | Alternativa A (Python + Streamlit) | Alternativa B (React + Vite + FastAPI) |
| :--- | :--- | :--- |
| **Tiempo de desarrollo** | Muy rápido (1–2 días) | Rápido (3–5 días) |
| **Complejidad arquitectónica** | Baja (monolito en Python) | Media (frontend y backend desacoplados) |
| **Experiencia previa del equipo** | Básica en Python | Alta (equipo con experiencia previa en React, Vite y FastAPI) |
| **Calidad UI/UX e interactividad** | Limitada a componentes estándar de Streamlit | Total control visual, animaciones suaves, simuladores en tiempo real y diseño profesional |
| **Escalabilidad y sustentación ADSO** | Adecuada para prototipos de datos | Excelente para demostrar arquitectura de software moderna, APIs REST y separación de capas |

**Decisión aprobada:** **Alternativa B (React + Vite en Frontend; Python + FastAPI + Scikit-learn + Pandas + NumPy + Joblib en Backend)**, manteniendo una arquitectura **100 % stateless** (sin base de datos) para garantizar rapidez de entrega y privacidad total.

---

## 2. Arquitectura del Sistema

Se adopta una arquitectura cliente-servidor desacoplada en dos capas principales más un módulo offline de entrenamiento ML:

```text
+-------------------------------------------------------------------+
|                     FRONTEND (React + Vite)                       |
|  - Inicio & Guía Visual                                           |
|  - Predictor Académico (Formulario + Sliders "¿Qué pasaría si?")  |
|  - Simulador de Calificaciones (Motor Matemático en Cliente)      |
|  - Panel de Acompañamiento (Reglas Pedagógicas)                   |
|  - Ficha Técnica del Modelo & Acerca del Proyecto                 |
+---------------------------------+---------------------------------+
                                  | HTTP / JSON (REST API)
                                  v
+-------------------------------------------------------------------+
|                     BACKEND (FastAPI - Python)                    |
|  - GET  /api/v1/health         -> Estado del servicio             |
|  - GET  /api/v1/model-info     -> Métricas reales, variables, etc.|
|  - POST /api/v1/predict        -> Validación Pydantic + Inferencia|
|                                   + Contribución de variables     |
|                                   + Reglas de acompañamiento      |
+---------------------------------+---------------------------------+
                                  | Carga en memoria al iniciar
                                  v
+-------------------------------------------------------------------+
|                 ARTEFACTO ML SERIALIZADO (.joblib)                |
|  - Pipeline Scikit-learn (SimpleImputer + StandardScaler +        |
|    LogisticRegression) + metadatos JSON de entrenamiento          |
+-------------------------------------------------------------------+