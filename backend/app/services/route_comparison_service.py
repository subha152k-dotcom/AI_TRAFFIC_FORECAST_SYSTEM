from app.database.db import (
    SessionLocal
)

from app.models.traffic_data import (
    TrafficData
)

import pandas as pd


def compare_routes():

    db = SessionLocal()

    data = db.query(
        TrafficData
    ).all()

    db.close()

    records = []

    for row in data:

        records.append({

            "route_id":
            row.route_id,

            "vehicle_count":
            row.vehicle_count,

            "congestion_level":
            row.congestion_level
        })



    if not records:

        return {
            "message":
            "No traffic data found"
        }



    df = pd.DataFrame(records)



    comparison = df.groupby(
        "route_id"
    ).agg({

        "vehicle_count": "mean",

        "congestion_level": "mean"
    })



    results = []

    for route, row in comparison.iterrows():

        results.append({

            "route_id": route,

            "avg_vehicle_count":
            round(row["vehicle_count"], 2),

            "avg_congestion":
            round(row["congestion_level"], 2)
        })



    return results