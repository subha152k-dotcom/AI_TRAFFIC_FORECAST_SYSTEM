from fastapi import Header

from jose import jwt


SECRET_KEY = "traffic_secret_key"

ALGORITHM = "HS256"


def verify_token(
    authorization: str = Header(None)
):

    if authorization is None:

        return {
            "error":
            "Authorization token missing"
        }

    try:

        token = authorization.split(
            " "
        )[1]

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except Exception:

        return {
            "error":
            "Invalid token"
        }