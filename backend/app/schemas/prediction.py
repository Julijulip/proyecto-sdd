from typing import List, Literal
from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    asistencia: float = Field(..., ge=0.0, le=100.0, description="Porcentaje de asistencia a clases (0 a 100)")
    calificacion_parcial: float = Field(..., ge=0.0, le=5.0, description="Calificación parcial acumulada (0.0 a 5.0)")
    participacion: float = Field(..., ge=0.0, le=100.0, description="Porcentaje de participación activa (0 a 100)")
    actividades_entregadas: float = Field(..., ge=0.0, le=100.0, description="Porcentaje de actividades entregadas (0 a 100)")


class FeatureContribution(BaseModel):
    variable: str
    etiqueta: str
    impacto: Literal["positivo", "negativo", "neutral"]
    valor_aportado: float


class GuidanceItem(BaseModel):
    categoria: str
    mensaje: str
    prioridad: Literal["alta", "media", "informativa"]


class PredictionResponse(BaseModel):
    probabilidad_aprobacion: float
    porcentaje_aprobacion: float
    umbral_aplicado: float
    clasificacion: str
    nivel_alerta: Literal["bajo", "moderado", "alto"]
    contribuciones: List[FeatureContribution]
    recomendaciones: List[GuidanceItem]
    aviso_etico: str
