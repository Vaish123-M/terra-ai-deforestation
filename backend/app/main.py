from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uuid
from typing import List
from fastapi.responses import StreamingResponse, Response
from app.report_generator import generate_pdf_report, generate_csv_report

from app.auth import router as auth_router, get_current_user
from app.schemas import RegionInfo, PredictionRequest, PredictionResponse
from app.ml_service import ml_service
from fastapi import Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from datetime import date, datetime, time
from typing import Optional

from app.database import (
    create_tables,
    get_db,
    User,
    AnalysisReport
)

from app.schemas import (
    UserCreate,
    UserResponse,
    ReportCreate,
    ReportResponse
)

app = FastAPI(
    title="TERRA / AI — Deforestation Detection API",
    description="Bi-temporal Sentinel-2 U-Net inference backend for forest loss detection.",
    version="1.0.0",
)
# Initialize SQLite database tables
create_tables()

app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_origin_regex=".*",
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

# ==========================================
# ROLE 2: USER AND SAVED REPORTS API
# ==========================================


# CREATE USER
@app.post("/users", response_model=UserResponse)
def create_user(
    payload: UserCreate,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == payload.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    user = User(**payload.model_dump())

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


# SAVE DEF0RESTATION REPORT
@app.post("/reports", response_model=ReportResponse)
def save_report(
    payload: ReportCreate,
    db: Session = Depends(get_db)
):
    if payload.user_id is not None:
        user = db.query(User).filter(
            User.id == payload.user_id
        ).first()

        if not user:
            raise HTTPException(
                status_code=404,
                detail="User not found"
            )

    report_data = payload.model_dump(exclude={"generated_by"})

    report = AnalysisReport(**report_data)

    db.add(report)

    try:
        db.commit()
        db.refresh(report)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Report ID already exists"
        )

    return report


# GET ALL REPORTS WITH FILTERS
@app.get("/reports", response_model=List[ReportResponse])
def get_reports(
    region: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    user_id: Optional[int] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db)
):
    query = db.query(AnalysisReport)

    # Filter by region
    if region:
        query = query.filter(
            AnalysisReport.region.ilike(f"%{region}%")
        )

    # Filter by start date
    if start_date:
        query = query.filter(
            AnalysisReport.created_at >= datetime.combine(
                start_date, time.min
            )
        )

    # Filter by end date
    if end_date:
        query = query.filter(
            AnalysisReport.created_at <= datetime.combine(
                end_date, time.max
            )
        )

    # Filter by user
    if user_id is not None:
        query = query.filter(
            AnalysisReport.user_id == user_id
        )

    return (
        query.order_by(AnalysisReport.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


# GET INDIVIDUAL REPORT
@app.get("/reports/{report_id}", response_model=ReportResponse)
def get_report(
    report_id: str,
    db: Session = Depends(get_db)
):
    report = db.query(AnalysisReport).filter(
        AnalysisReport.report_id == report_id
    ).first()

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    return report
# ==========================================
# ROLE 4: PDF REPORT DOWNLOAD API
# ==========================================

@app.get("/reports/{report_id}/pdf")
def download_pdf_report(
    report_id: str,
    db: Session = Depends(get_db)
):
    report = db.query(AnalysisReport).filter(
        AnalysisReport.report_id == report_id
    ).first()

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    pdf_buffer = generate_pdf_report(report)

    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'attachment; filename="{report_id}.pdf"'
        }
    )
# ==========================================
# ROLE 4: CSV REPORT DOWNLOAD API
# ==========================================

@app.get("/reports/{report_id}/csv")
def download_csv_report(
    report_id: str,
    db: Session = Depends(get_db)
):
    report = db.query(AnalysisReport).filter(
        AnalysisReport.report_id == report_id
    ).first()

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    csv_data = generate_csv_report(report)

    return Response(
        content=csv_data.encode("utf-8"),
        media_type="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": f'attachment; filename="{report_id}.csv"'
        }
    )


# DELETE REPORT
@app.delete("/reports/{report_id}")
def delete_report(
    report_id: str,
    db: Session = Depends(get_db)
):
    report = db.query(AnalysisReport).filter(
        AnalysisReport.report_id == report_id
    ).first()

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    db.delete(report)
    db.commit()
    return {"deleted": True, "report_id": report_id}
