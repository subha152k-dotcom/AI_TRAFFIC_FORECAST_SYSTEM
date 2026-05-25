REQUIRED_COLUMNS = [
    "route_id",
    "vehicle_count",
    "average_speed",
    "congestion_level",
    "timestamp",
    "weather_condition",
]


def validate_dataset(df):

    missing_columns = []

    for column in REQUIRED_COLUMNS:

        if column not in df.columns:

            missing_columns.append(column)

    if missing_columns:

        return {
            "valid": False,
            "missing_columns":
            missing_columns
        }

    return {
        "valid": True
    }