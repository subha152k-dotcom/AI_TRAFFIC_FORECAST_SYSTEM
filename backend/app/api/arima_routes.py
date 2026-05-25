from fastapi import APIRouter

from app.ml.arima_model import (
    train_arima_model
)

router = APIRouter()


@router.get("/arima-forecast")
def arima_forecast():

    forecast = train_arima_model()

    return {
        "model": "ARIMA",
        "forecast": forecast
    }