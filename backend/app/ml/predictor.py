from app.ml.model_manager import (
    load_model
)

from app.services.prediction_history_service import (
    save_prediction
)


def predict_future_traffic():

    model = load_model()

    future = model.make_future_dataframe(
        periods=24,
        freq="h"
    )

    forecast = model.predict(future)

    result = forecast[
        ["ds", "yhat"]
    ].tail(24).to_dict(
        orient="records"
    )

    save_prediction(result)

    return result