from pydantic import BaseModel, Field
from typing import List, Optional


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


class PredictionResponse(BaseModel):
    report_id: str
    region: str
    coordinates: str
    patch_id: str
    threshold: float
    deforested_pixels: int
    total_pixels: int
    forest_loss_hectares: float
    forest_loss_percent: float
    severity: str
    model_mode: str  # "unet_live" when .keras is loaded, "demo_fallback" otherwise
    before_image_b64: Optional[str] = None
    after_image_b64: Optional[str] = None
    mask_overlay_b64: Optional[str] = None