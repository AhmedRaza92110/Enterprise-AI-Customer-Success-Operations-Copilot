from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.api.routes import health, ai


app = FastAPI(
    title=settings.app_name,
    description="Enterprise AI Customer Success and Operations Copilot",
    version="0.1.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_origin,
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    health.router,
    prefix=settings.api_prefix,
    tags=["Health"],
)


app.include_router(
    ai.router,
    prefix=settings.api_prefix,
    tags=["AI"],
)


@app.get("/")
def root():

    return {
        "message": "Enterprise AI Copilot API",
        "version": "0.1.0",
        "documentation": "/docs",
        "status": "running",
    }
