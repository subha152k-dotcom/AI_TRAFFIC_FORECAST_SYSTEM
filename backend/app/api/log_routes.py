from fastapi import APIRouter
from app.services.logging_service import (
    get_api_logs
)

router = APIRouter()


@router.get("/api-logs")
def api_logs():

    logs = get_api_logs()

    return {
        "logs": logs
    }