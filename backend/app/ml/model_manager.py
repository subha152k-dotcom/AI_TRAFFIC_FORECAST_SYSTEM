import joblib


MODEL_PATH = (
    "trained_models/traffic_forecast_model.pkl"
)


def save_model(model):

    joblib.dump(
        model,
        MODEL_PATH
    )


def load_model():

    return joblib.load(
        MODEL_PATH
    )