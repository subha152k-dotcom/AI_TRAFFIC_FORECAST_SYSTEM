from fastapi import APIRouter
from app.ml.forecast_model import train_forecast_model

router = APIRouter()


@router.get("/traffic-forecast")
def traffic_forecast():

    forecast = train_forecast_model()

    return {
        "forecast": forecast
    }