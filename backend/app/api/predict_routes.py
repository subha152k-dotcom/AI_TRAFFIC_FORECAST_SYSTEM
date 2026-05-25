from fastapi import APIRouter
from app.ml.predictor import (
    predict_future_traffic
)
from app.services.logging_service import (
    save_api_log
)
router = APIRouter()


@router.get("/predict-traffic")
def predict_traffic():

    predictions = (
        predict_future_traffic()
    )

    save_api_log(
    "/predict-traffic",
    "success"
)

    return {
        "predictions": predictions
    }