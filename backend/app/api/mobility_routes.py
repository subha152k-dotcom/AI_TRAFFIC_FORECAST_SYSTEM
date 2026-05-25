from fastapi import APIRouter

from app.services.mobility_service import (
    generate_mobility_recommendations
)

router = APIRouter()


@router.get("/mobility-recommendations")
def mobility_recommendations():

    recommendations = (
        generate_mobility_recommendations()
    )

    return {
        "recommendations":
        recommendations
    }