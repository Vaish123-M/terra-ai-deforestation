from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uuid
from typing import List

from app.auth import router as auth_router, get_current_user, require_role
from app.schemas import RegionInfo, PredictionRequest, PredictionResponse
from app.ml_service import ml_service

app = FastAPI(
    title="TERRA / AI — Deforestation Detection API",
    description="Bi-temporal Sentinel-2 U-Net inference backend for forest loss detection.",
    version="1.0.0",
)

app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

REGIONS_DATA: List[RegionInfo] = [
    RegionInfo(
        id="joda_odisha",
        name="Joda Mining Belt",
        state="Odisha",
        coordinates="22.0167° N, 85.4333° E",
        sample_patches=["joda_sample_01", "joda_sample_02"],
    ),
    RegionInfo(
        id="assam",
        name="Assam Forest Division",
        state="Assam",
        coordinates="26.2006° N, 92.9376° E",
        sample_patches=["assam_sample_01"],
    ),
    RegionInfo(
        id="manipur",
        name="Manipur Hills",
        state="Manipur",
        coordinates="24.6637° N, 93.9063° E",
        sample_patches=["manipur_sample_01"],
    ),
    RegionInfo(
        id="meghalaya",
        name="Meghalaya Plateau",
        state="Meghalaya",
        coordinates="25.4670° N, 91.3662° E",
        sample_patches=["meghalaya_sample_01"],
    ),
    RegionInfo(
        id="mizoram",
        name="Mizoram Forest Reserve",
        state="Mizoram",
        coordinates="23.1645° N, 92.9376° E",
        sample_patches=["mizoram_sample_01"],
    ),
    RegionInfo(
        id="nagaland",
        name="Nagaland Hills",
        state="Nagaland",
        coordinates="26.1584° N, 94.5624° E",
        sample_patches=["nagaland_sample_01"],
    ),
]


def classify_severity(loss_percent: float) -> str:
    if loss_percent < 2.0:
        return "Low"
    elif loss_percent <= 10.0:
        return "Moderate"
    return "Critical"


@app.get("/")
def root():
    return {"message": "TERRA / AI Backend is running", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": ml_service.model is not None,
        "stats_loaded": ml_service.mean is not None,
    }


@app.get("/regions", response_model=List[RegionInfo])
def get_regions():
    return REGIONS_DATA


@app.post("/predict", response_model=PredictionResponse)
def predict_deforestation(
    payload: PredictionRequest,
    current_user: dict = Depends(get_current_user),
):
    region = next((r for r in REGIONS_DATA if r.id == payload.region_id), None)
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")

    try:
        result = ml_service.predict_patch(
            patch_id=payload.patch_id,
            threshold=payload.threshold,
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    return PredictionResponse(
        report_id=f"RPT-{uuid.uuid4().hex[:6].upper()}",
        generated_by={
            "name": current_user["full_name"],
            "email": current_user["email"],
            "role": current_user["role"],
            "organization": current_user["organization"],
        },
        region=f"{region.name}, {region.state}",
        coordinates=region.coordinates,
        patch_id=payload.patch_id,
        threshold=payload.threshold,
        deforested_pixels=result["deforested_pixels"],
        total_pixels=result["total_pixels"],
        forest_loss_hectares=result["forest_loss_hectares"],
        forest_loss_percent=result["forest_loss_percent"],
        severity=classify_severity(result["forest_loss_percent"]),
        model_mode=result["model_mode"],
        before_image_b64=result["before_image_b64"],
        after_image_b64=result["after_image_b64"],
        mask_overlay_b64=result["mask_overlay_b64"],
    )