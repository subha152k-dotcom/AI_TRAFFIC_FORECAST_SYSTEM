from app.ml.forecast_model import (
    train_forecast_model
)


def auto_retrain_model():

    result = train_forecast_model()

    return {
        "message":
        "Model retrained successfully",
        "forecast": result
    }