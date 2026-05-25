from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends
)

from app.services.data_loader import (
    save_csv_data
)

from app.core.auth_middleware import (
    verify_token
)

router = APIRouter()


@router.post("/upload-dataset")
async def upload_dataset(
    file: UploadFile = File(...),
    token: dict = Depends(
        verify_token
    )
):

    result = save_csv_data(file)

    return result