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