import pandas as pd

from statsmodels.tsa.arima.model import (
    ARIMA
)

from app.database.db import (
    SessionLocal
)

from app.models.traffic_data import (
    TrafficData
)


def train_arima_model():

    db = SessionLocal()

    data = db.query(
        TrafficData
    ).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "vehicle_count":
            row.vehicle_count
        })

    df = pd.DataFrame(records)

    if df.empty:

        return {
            "error":
            "No traffic data found"
        }

    model = ARIMA(
        df["vehicle_count"],
        order=(2, 1, 2)
    )

    model_fit = model.fit()

    forecast = model_fit.forecast(
        steps=24
    )

    results = []

    for value in forecast:

        results.append({
            "predicted_traffic":
            round(float(value), 2)
        })

    return results