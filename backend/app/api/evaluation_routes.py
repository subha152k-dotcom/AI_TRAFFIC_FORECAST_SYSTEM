from fastapi import APIRouter

from app.services.evaluation_service import (
    evaluate_forecast_model
)

router = APIRouter()


@router.get("/forecast-evaluation")
def forecast_evaluation():

    results = (
        evaluate_forecast_model()
    )

    return {
        "evaluation":
        results
    }