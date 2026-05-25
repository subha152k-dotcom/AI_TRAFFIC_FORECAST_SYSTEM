from starlette.middleware.base import (
    BaseHTTPMiddleware
)

from app.services.logging_service import (
    save_api_log
)


class RequestLoggerMiddleware(
    BaseHTTPMiddleware
):

    async def dispatch(
        self,
        request,
        call_next
    ):

        response = await call_next(
            request
        )

        save_api_log(
            request.url.path,
            response.status_code
        )

        return response