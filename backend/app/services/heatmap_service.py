import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData


def generate_heatmap_data():

    db = SessionLocal()

    data = db.query(TrafficData).all()

    db.close()

    records = []

    for row in data:

        records.append({
            "route_id": row.route_id,
            "congestion_level": row.congestion_level
        })

    df = pd.DataFrame(records)

    if df.empty:
        return {
            "error": "No traffic data found"
        }

    heatmap_data = df.groupby(
        "route_id"
    )["congestion_level"].mean()

    results = []

    for route, congestion in (
        heatmap_data.items()
    ):

        results.append({
            "route": route,
            "average_congestion":
            round(congestion, 2)
        })

    return results