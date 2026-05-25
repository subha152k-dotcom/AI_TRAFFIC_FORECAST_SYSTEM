import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def generate_traffic_analytics():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "route_id": row.route_id,
            "vehicle_count": row.vehicle_count,
            "congestion_level": row.congestion_level
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    analytics = {
        "total_routes":
        df["route_id"].nunique(),

        "average_vehicle_count":
        round(df["vehicle_count"].mean(), 2),

        "average_congestion":
        round(df["congestion_level"].mean(), 2),

        "highest_traffic_route":
        df.groupby("route_id")[
            "vehicle_count"
        ].mean().idxmax()
    }

    return analytics