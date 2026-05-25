from app.database.db import (
    SessionLocal
)

from app.models.traffic_data import (
    TrafficData
)


def generate_traffic_alerts():

    db = SessionLocal()

    data = db.query(
        TrafficData
    ).all()

    db.close()

    alerts = []

    for row in data:

        if row.congestion_level >= 0.9:

            alerts.append(
                f"High congestion expected on Route {row.route_id}"
            )

    return alerts