import pandas as pd
from app.database.db import SessionLocal
from app.models.traffic_data import TrafficData
from app.services.retraining_service import (
    auto_retrain_model
)
from app.utils.data_validator import (
    validate_dataset
)

def save_csv_data(file):

    df = pd.read_csv(file.file)
    validation = validate_dataset(df)
    if not validation["valid"]:
        return {
        "error":
        "Invalid dataset",
        "missing_columns":
        validation["missing_columns"]
    }

    db = SessionLocal()

    for _, row in df.iterrows():

        traffic = TrafficData(
            route_id=row["route_id"],
            vehicle_count=row["vehicle_count"],
            average_speed=row["average_speed"],
            congestion_level=row["congestion_level"],
            weather_condition=row["weather_condition"],
            timestamp=row["timestamp"]
        )

        db.add(traffic)

    db.commit()
    auto_retrain_model()
    db.close()

    return {
        "message": "Dataset saved successfully"
    }