from app.ml.forecast_model import (
    train_forecast_model
)

from app.ml.arima_model import (
    train_arima_model
)


def compare_models():

    prophet_result = (
        train_forecast_model()
    )

    arima_result = (
        train_arima_model()
    )

    return {
        "Prophet":
        "Forecast generated successfully",

        "ARIMA":
        "Forecast generated successfully",

        "recommended_model":
        "Prophet"
    }