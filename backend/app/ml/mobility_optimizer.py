import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def generate_mobility_recommendations():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "route_id": row.route_id,
            "vehicle_count": row.vehicle_count,
            "congestion_level": row.congestion_level,
            "timestamp": row.timestamp
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    recommendations = []

    high_congestion = df[
        df["congestion_level"] > 70
    ]

    for _, row in high_congestion.iterrows():

        recommendations.append({
            "route": row["route_id"],
            "recommendation":
            "Use alternative route during peak hours",
            "timestamp": row["timestamp"]
        })

    return recommendations