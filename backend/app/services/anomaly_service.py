from app.database.db import (
    SessionLocal
)

from app.models.traffic_data import (
    TrafficData
)


def detect_traffic_anomalies():

    db = SessionLocal()

    data = db.query(
        TrafficData
    ).all()

    db.close()

    anomalies = []

    for row in data:

        if (
            row.vehicle_count > 1700
            or row.congestion_level > 0.95
        ):

            anomalies.append({
                "route_id":
                row.route_id,

                "vehicle_count":
                row.vehicle_count,

                "congestion_level":
                row.congestion_level,

                "message":
                "Traffic anomaly detected"
            })

    return anomalies