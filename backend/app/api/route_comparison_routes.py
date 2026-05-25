from fastapi import APIRouter

from app.services.route_comparison_service import (
    compare_routes
)

router = APIRouter()


@router.get("/route-comparison")
def route_comparison():

    comparison = compare_routes()

    return {
        "route_comparison":
        comparison
    }