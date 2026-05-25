from fastapi import APIRouter
from app.ml.route_forecast import (
    forecast_by_route
)

router = APIRouter()


@router.get("/route-forecast/{route_id}")
def route_forecast(route_id: str):

    forecast = forecast_by_route(
        route_id
    )

    return {
        "route_id": route_id,
        "forecast": forecast
    }