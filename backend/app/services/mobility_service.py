from app.database.db import (
    SessionLocal
)

from app.models.traffic_data import (
    TrafficData
)


def generate_mobility_recommendations():

    db = SessionLocal()

    data = db.query(
        TrafficData
    ).all()

    db.close()

    recommendations = []

    for row in data:

        if row.congestion_level >= 0.9:

            recommendations.append(
                f"Use alternative route instead of {row.route_id}"
            )

        elif row.average_speed < 30:

            recommendations.append(
                f"Avoid travel during peak hours on {row.route_id}"
            )

    return recommendations