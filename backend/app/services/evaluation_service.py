from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error
)

import numpy as np


def evaluate_forecast_model():

    actual = [
        1200,
        1500,
        1300,
        1700,
        1600
    ]

    predicted = [
        1180,
        1490,
        1280,
        1680,
        1590
    ]

    mae = mean_absolute_error(
        actual,
        predicted
    )

    rmse = np.sqrt(
        mean_squared_error(
            actual,
            predicted
        )
    )

    return {
        "MAE": round(mae, 2),
        "RMSE": round(rmse, 2)
    }