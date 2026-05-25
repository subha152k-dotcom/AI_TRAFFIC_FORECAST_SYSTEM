import pandas as pd
from prophet import Prophet
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData
from app.ml.model_manager import (
    save_model
)

def train_forecast_model():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "ds": row.timestamp,
            "y": (
    row.vehicle_count +
    (200 if row.weather_condition == "Rainy" else 0)
)
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    df["ds"] = pd.to_datetime(df["ds"])

    model = Prophet()

    model.fit(df)
    save_model(model)

    future = model.make_future_dataframe(
        periods=24,
        freq="h"
    )

    forecast = model.predict(future)

    return forecast[
        ["ds", "yhat"]
    ].tail(24).to_dict(
        orient="records"
    )