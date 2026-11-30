from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_root_endpoint():

    response = client.get("/")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "running"


def test_liveness_endpoint():

    response = client.get("/api/v1/health/live")

    assert response.status_code == 200

    assert response.json()["status"] == "alive"


def test_health_endpoint():

    response = client.get("/api/v1/health")

    assert response.status_code == 200

    data = response.json()

    assert data["checks"]["postgres"] == "ok"

    assert data["checks"]["redis"] == "ok"
