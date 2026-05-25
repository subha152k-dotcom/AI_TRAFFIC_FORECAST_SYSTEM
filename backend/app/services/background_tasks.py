from threading import Thread
from app.ml.forecast_model import (
    train_forecast_model
)


def start_model_training():

    thread = Thread(
        target=train_forecast_model
    )

    thread.start()

    return {
        "message":
        "Model training started in background"
    }