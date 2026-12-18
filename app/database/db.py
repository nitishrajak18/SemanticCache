
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime, timezone
from pathlib import Path

from sqlalchemy import Boolean, Float

# Project root directory
BASE_DIR = Path(__file__).resolve().parents[2]

# Create storage directory if it doesn't exist
STORAGE_DIR = BASE_DIR / "storage"
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

# SQLite database path
DATABASE_URL = f"sqlite:///{STORAGE_DIR / 'cache.db'}"

# Create database engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Create session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for database models
Base = declarative_base()


# Cached response model
class CachedResponse(Base):

    __tablename__ = "cached_responses"

    id = Column(Integer, primary_key=True, index=True)

    question = Column(Text, nullable=False)

    answer = Column(Text, nullable=False)

    model = Column(String, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )

    expires_at = Column(
        DateTime(timezone=True),
        nullable=True
    )

class RequestLog(Base):
    __tablename__ = "request_logs"

    id = Column(Integer, primary_key=True, index=True)

    question = Column(Text, nullable=False)

    cache_hit = Column(Boolean, nullable=False)

    similarity = Column(Float, nullable=True)

    matched_id = Column(Integer, nullable=True)

    latency_ms = Column(Float, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    ) 

# Create database tables
def init_db():
    Base.metadata.create_all(bind=engine)
