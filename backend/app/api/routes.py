from fastapi import APIRouter

router = APIRouter()


@router.get("/traffic-status")
def traffic_status():
    return {
        "status": "Traffic Prediction API Working"
    }