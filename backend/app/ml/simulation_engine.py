import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def simulate_traffic_scenarios():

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

    df["simulated_congestion"] = (
        df["congestion_level"] * 1.25
    )

    simulations = []

    for _, row in df.iterrows():

        simulations.append({
            "route": row["route_id"],
            "current_congestion":
            row["congestion_level"],
            "predicted_congestion":
            round(row["simulated_congestion"], 2),
            "scenario":
            "Heavy Rain Impact"
        })

    return simulations