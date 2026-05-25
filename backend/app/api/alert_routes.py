from fastapi import APIRouter

from app.services.alert_service import (
    generate_traffic_alerts
)

router = APIRouter()


@router.get("/traffic-alerts")
def traffic_alerts():

    alerts = generate_traffic_alerts()

    return {
        "alerts": alerts
    }