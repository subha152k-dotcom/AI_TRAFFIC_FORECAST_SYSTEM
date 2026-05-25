import pandas as pd
from prophet import Prophet
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def forecast_by_route(route_id):

    db = SessionLocal()

    data = db.query(TrafficData).filter(
        TrafficData.route_id == route_id
    ).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "ds": row.timestamp,
            "y": row.vehicle_count
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error":
            "No data found for this route"
        }

    df["ds"] = pd.to_datetime(df["ds"])

    model = Prophet()

    model.fit(df)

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