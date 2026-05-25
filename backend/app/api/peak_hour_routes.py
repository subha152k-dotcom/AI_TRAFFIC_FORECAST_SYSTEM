from fastapi import APIRouter
from app.services.peak_hour_service import (
    get_peak_hour_analytics
)

router = APIRouter()


@router.get("/peak-hour-analytics")
def peak_hour_analytics():

    analytics = (
        get_peak_hour_analytics()
    )

    return {
        "peak_hour_analytics": analytics
    }