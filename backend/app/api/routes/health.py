import logging

from fastapi import APIRouter
from fastapi.responses import JSONResponse
from sqlalchemy import text

from app.db.session import engine, redis_client


router = APIRouter()

logger = logging.getLogger(__name__)


@router.get("/health")
def health_check():

    checks = {
        "postgres": "unknown",
        "redis": "unknown",
    }

    # PostgreSQL health check
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        checks["postgres"] = "ok"

    except Exception:
        logger.exception("PostgreSQL health check failed")
        checks["postgres"] = "error"

    # Redis health check
    try:
        redis_client.ping()
        checks["redis"] = "ok"

    except Exception:
        logger.exception("Redis health check failed")
        checks["redis"] = "error"

    database_available = checks["postgres"] == "ok"

    response = {
        "application": "Enterprise AI Copilot",
        "status": "ok" if database_available else "error",
        "checks": checks,
    }

    return JSONResponse(
        status_code=200 if database_available else 503,
        content=response,
    )


@router.get("/health/live")
def liveness_check():

    return {
        "status": "alive",
        "application": "Enterprise AI Copilot",
    }
