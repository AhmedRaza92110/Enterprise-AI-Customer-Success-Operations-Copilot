from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):

    app_name: str = "Enterprise AI Copilot"

    environment: str = "development"

    api_prefix: str = "/api/v1"

    database_url: str = (
        "postgresql+psycopg://copilot:local_only_change_me_123"
        "@postgres:5432/copilot_db"
    )

    redis_url: str = "redis://redis:6379/0"

    google_api_key: str = ""

    google_model: str = "gemini-3.5-flash-lite"

    frontend_origin: str = "http://localhost:5173"

    model_config = SettingsConfigDict(
        case_sensitive=False,
        extra="ignore"
    )


settings = Settings()
