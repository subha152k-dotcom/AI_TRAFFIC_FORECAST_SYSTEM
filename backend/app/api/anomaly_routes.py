from fastapi import APIRouter

from app.services.anomaly_service import (
    detect_traffic_anomalies
)

router = APIRouter()


@router.get("/traffic-anomalies")
def traffic_anomalies():

    anomalies = (
        detect_traffic_anomalies()
    )

    return {
        "anomalies":
        anomalies
    }