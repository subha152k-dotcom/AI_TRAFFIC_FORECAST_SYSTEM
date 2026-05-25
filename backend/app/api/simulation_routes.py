from fastapi import APIRouter

from app.services.simulation_service import (
    simulate_traffic_scenarios
)

router = APIRouter()


@router.get("/traffic-simulation")
def traffic_simulation():

    scenarios = (
        simulate_traffic_scenarios()
    )

    return {
        "simulation_results":
        scenarios
    }