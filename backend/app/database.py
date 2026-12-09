
from sqlalchemy import (
    create_engine,
    Column,
    Integer,
    String,
    Float,
    DateTime,
    ForeignKey,
    Text,
)
from sqlalchemy.orm import declarative_base, sessionmaker, relationship
from datetime import datetime
from pathlib import Path

# Store database inside the backend folder
BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE_URL = f"sqlite:///{BASE_DIR / 'terra_ai.db'}"

# SQLite connection
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Database session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()

# USER TABLE
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    organization = Column(String(150), nullable=True)
    role = Column(String(50), nullable=False, default="Researcher")

    created_at = Column(DateTime, default=datetime.utcnow)

    reports = relationship(
        "AnalysisReport",
        back_populates="user"
    )

# ANALYSIS REPORT TABLE
class AnalysisReport(Base):
    __tablename__ = "analysis_reports"

    id = Column(Integer, primary_key=True, index=True)

    report_id = Column(String(50), unique=True, index=True, nullable=False)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=True
    )

    region_id = Column(String(100), nullable=False)
    region = Column(String(200), nullable=False)
    coordinates = Column(String(100), nullable=True)
    patch_id = Column(String(100), nullable=False)

    threshold = Column(Float, default=0.5)

    deforested_pixels = Column(Integer, nullable=False)
    total_pixels = Column(Integer, nullable=False)

    forest_loss_hectares = Column(Float, nullable=False)
    forest_loss_percent = Column(Float, nullable=False)

    severity = Column(String(50), nullable=False)
    model_mode = Column(String(100), nullable=True)

    before_image_b64 = Column(Text, nullable=True)
    after_image_b64 = Column(Text, nullable=True)
    mask_overlay_b64 = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship(
        "User",
        back_populates="reports"
    )

# Create all database tables
def create_tables():
    Base.metadata.create_all(bind=engine)

# Database dependency for FastAPI
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()