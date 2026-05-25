from fastapi import APIRouter

from app.services.prediction_history_service import (
    get_prediction_history
)

router = APIRouter()


@router.get("/prediction-history")
def prediction_history():

    history = (
        get_prediction_history()
    )

    return {
        "history":
        history
    }