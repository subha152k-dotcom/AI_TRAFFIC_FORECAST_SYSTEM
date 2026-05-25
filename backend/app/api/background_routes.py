from fastapi import APIRouter
from app.services.background_tasks import (
    start_model_training
)

router = APIRouter()


@router.get("/start-training")
def start_training():

    result = start_model_training()

    return result