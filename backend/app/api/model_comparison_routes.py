from fastapi import APIRouter

from app.services.model_comparison_service import (
    compare_models
)

router = APIRouter()


@router.get("/model-comparison")
def model_comparison():

    comparison = compare_models()

    return {
        "comparison": comparison
    }