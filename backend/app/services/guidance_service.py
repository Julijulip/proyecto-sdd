from typing import List
from app.schemas.prediction import GuidanceItem, PredictionRequest


def generate_academic_guidance(payload: PredictionRequest, probabilidad: float) -> List[GuidanceItem]:
    recomendaciones: List[GuidanceItem] = []

    if payload.asistencia < 80.0:
        recomendaciones.append(
            GuidanceItem(
                categoria="Asistencia y constancia",
                mensaje=(
                    f"Tu asistencia actual ({payload.asistencia:.0f}%) está por debajo del 80%. "
                    "Procura retomar la continuidad en las sesiones y revisar las grabaciones o apuntes de clases previas."
                ),
                prioridad="alta",
            )
        )

    if payload.calificacion_parcial < 3.0:
        recomendaciones.append(
            GuidanceItem(
                categoria="Refuerzo conceptual",
                mensaje=(
                    f"Tu calificación parcial ({payload.calificacion_parcial:.1f}) sugiere oportunidades de fortalecimiento. "
                    "Te recomendamos solicitar una tutoría con el instructor y usar el Simulador de Calificaciones para planificar tus próximos cortes."
                ),
                prioridad="alta",
            )
        )

    if payload.actividades_entregadas < 80.0:
        recomendaciones.append(
            GuidanceItem(
                categoria="Gestión de entregas",
                mensaje=(
                    f"Has entregado el {payload.actividades_entregadas:.0f}% de las actividades. "
                    "Priorizar las evidencias pendientes puede mejorar significativamente tu seguimiento formativo."
                ),
                prioridad="media",
            )
        )

    if payload.participacion < 50.0:
        recomendaciones.append(
            GuidanceItem(
                categoria="Participación activa",
                mensaje=(
                    "Involucrarte en foros, talleres prácticos y preguntas en clase facilita resolver dudas antes de las evaluaciones."
                ),
                prioridad="media",
            )
        )

    if not recomendaciones:
        recomendaciones.append(
            GuidanceItem(
                categoria="Consolidación académica",
                mensaje=(
                    "Tus indicadores muestran un buen ritmo de trabajo. Mantén tus hábitos de estudio y consulta oportunamente cualquier inquietud."
                ),
                prioridad="informativa",
            )
        )
    elif probabilidad < 0.50:
        recomendaciones.append(
            GuidanceItem(
                categoria="Acompañamiento docente",
                mensaje=(
                    "Recuerda que esta estimación es una alerta temprana de apoyo, no un resultado definitivo. "
                    "Conversar a tiempo con tu docente permite diseñar un plan de mejora."
                ),
                prioridad="informativa",
            )
        )

    return recomendaciones
