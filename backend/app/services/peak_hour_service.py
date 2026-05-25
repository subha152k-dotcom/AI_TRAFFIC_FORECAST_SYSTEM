import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def get_peak_hour_analytics():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "timestamp": row.timestamp,
            "vehicle_count": row.vehicle_count
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    df["timestamp"] = pd.to_datetime(
        df["timestamp"]
    )

    df["hour"] = df["timestamp"].dt.hour

    peak_data = df.groupby("hour")[
        "vehicle_count"
    ].mean()

    peak_hour = peak_data.idxmax()

    return {
        "peak_hour": f"{peak_hour}:00",
        "average_vehicle_count":
        round(peak_data.max(), 2)
    }