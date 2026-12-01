from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/api/v1/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_model_info():
    res = client.get("/api/v1/model-info")
    assert res.status_code == 200
    data = res.json()
    assert "metricas_prueba" in data
    assert data["dataset"]["licencia"] == "CC BY 4.0"


def test_predict_valid_high():
    payload = {
        "asistencia": 92.0,
        "calificacion_parcial": 4.2,
        "participacion": 85.0,
        "actividades_entregadas": 90.0,
    }
    res = client.post("/api/v1/predict", json=payload)
    assert res.status_code == 200
    body = res.json()
    assert 0.0 <= body["probabilidad_aprobacion"] <= 1.0
    assert "aviso_etico" in body
    assert len(body["recomendaciones"]) >= 1


def test_predict_validation_error():
    payload = {
        "asistencia": 150.0,
        "calificacion_parcial": 6.5,
        "participacion": -10.0,
        "actividades_entregadas": 80.0,
    }
    res = client.post("/api/v1/predict", json=payload)
    assert res.status_code == 422
