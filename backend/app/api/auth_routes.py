from fastapi import APIRouter
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter()


fake_admin = {
    "username": "admin",
    "password": hash_password("admin123")
}


@router.post("/admin-login")
def admin_login(
    username: str,
    password: str
):

    if username != fake_admin["username"]:

        return {
            "error": "Invalid username"
        }

    if not verify_password(
        password,
        fake_admin["password"]
    ):

        return {
            "error": "Invalid password"
        }

    token = create_access_token(
        {"sub": username}
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }