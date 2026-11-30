from sqlalchemy import create_engine
from redis import Redis

from app.core.config import settings


engine = create_engine(
    settings.database_url,
    pool_pre_ping=True,
)


redis_client = Redis.from_url(
    settings.redis_url,
    decode_responses=True,
    socket_connect_timeout=2,
    socket_timeout=2,
)
