import pandas as pd
from sklearn.ensemble import IsolationForest
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def detect_traffic_anomalies():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "vehicle_count": row.vehicle_count,
            "congestion_level": row.congestion_level,
            "route_id": row.route_id,
            "timestamp": row.timestamp
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    model = IsolationForest(
        contamination=0.05,
        random_state=42
    )

    df["anomaly"] = model.fit_predict(
        df[["vehicle_count", "congestion_level"]]
    )

    anomalies = df[df["anomaly"] == -1]

    return anomalies[
        [
            "route_id",
            "vehicle_count",
            "congestion_level",
            "timestamp"
        ]
    ].to_dict(orient="records")