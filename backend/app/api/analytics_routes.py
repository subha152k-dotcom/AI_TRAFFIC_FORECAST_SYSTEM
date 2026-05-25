from fastapi import APIRouter
from app.services.analytics_service import (
    generate_traffic_analytics
)

router = APIRouter()


@router.get("/traffic-analytics")
def traffic_analytics():

    analytics = generate_traffic_analytics()

    return {
        "analytics": analytics
    }