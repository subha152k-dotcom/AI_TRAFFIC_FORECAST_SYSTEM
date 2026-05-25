from fastapi import APIRouter
from app.services.heatmap_service import (
    generate_heatmap_data
)

router = APIRouter()


@router.get("/traffic-heatmap")
def traffic_heatmap():

    heatmap = generate_heatmap_data()

    return {
        "heatmap": heatmap
    }