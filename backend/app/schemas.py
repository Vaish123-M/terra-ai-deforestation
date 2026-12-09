from pydantic import BaseModel, Field
from typing import List


class RegionInfo(BaseModel):
    id: str
    name: str
    state: str
    coordinates: str
    sample_patches: List[str]


class PredictionRequest(BaseModel):
    region_id: str = Field(..., example="joda_odisha")
    patch_id: str = Field(..., example="joda_sample_01")
    threshold: float = Field(default=0.5, ge=0.05, le=0.95)


class PredictionGeneratedBy(BaseModel):
    name: str
    email: str
    role: str
    organization: str


class PredictionResponse(BaseModel):
    report_id: str
    generated_by: PredictionGeneratedBy
    region: str
    coordinates: str
    patch_id: str
    threshold: float
    deforested_pixels: int
    total_pixels: int
    forest_loss_hectares: float
    forest_loss_percent: float
    severity: str
    model_mode: str
    before_image_b64: str
    after_image_b64: str
    mask_overlay_b64: str

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, ConfigDict

# USER SCHEMAS

class UserCreate(BaseModel):
    full_name: str
    email: str
    organization: Optional[str] = None
    role: str = "Researcher"

class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    organization: Optional[str] = None
    role: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# REPORT SCHEMAS

class ReportCreate(PredictionResponse):
    region_id: str
    user_id: Optional[int] = None

class ReportResponse(BaseModel):
    id: int
    report_id: str
    user_id: Optional[int] = None
    region_id: str
    region: str
    coordinates: Optional[str] = None
    patch_id: str
    threshold: float
    deforested_pixels: int
    total_pixels: int
    forest_loss_hectares: float
    forest_loss_percent: float
    severity: str
    model_mode: Optional[str] = None
    before_image_b64: Optional[str] = None
    after_image_b64: Optional[str] = None
    mask_overlay_b64: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)