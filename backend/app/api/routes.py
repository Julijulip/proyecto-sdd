from fastapi import APIRouter, Depends, HTTPException
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.guidance_service import generate_academic_guidance
from app.services.ml_service import MLService

router = APIRouter(prefix="/api/v1", tags=["Education ML"])

_ml_service: MLService | None = None


def get_ml_service() -> MLService:
    global _ml_service
    if _ml_service is None:
        try:
            _ml_service = MLService()
        except RuntimeError as exc:
            raise HTTPException(status_code=503, detail=str(exc)) from exc
    return _ml_service


@router.get("/health")
def health_check():
    return {"status": "ok", "service": "Education API"}


@router.get("/model-info")
def model_info(service: MLService = Depends(get_ml_service)):
    return service.get_model_info()


@router.post("/predict", response_model=PredictionResponse)
def predict_performance(payload: PredictionRequest, service: MLService = Depends(get_ml_service)):
    result = service.predict(payload)
    recomendaciones = generate_academic_guidance(payload, result["probabilidad_aprobacion"])

    return PredictionResponse(
        **result,
        recomendaciones=recomendaciones,
        aviso_etico=(
            "Esta estimación es probabilística y orientadora. No constituye una certeza, "
            "no garantiza resultados ni reemplaza el acompañamiento del docente."
        ),
    )
