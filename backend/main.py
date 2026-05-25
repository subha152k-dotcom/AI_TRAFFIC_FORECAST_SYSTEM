from fastapi import FastAPI

from fastapi.middleware.cors import (
    CORSMiddleware
)

from app.database.init_db import (
    create_tables
)

from app.middleware.request_logger import (
    RequestLoggerMiddleware
)

from app.api.routes import (
    router as traffic_router
)

from app.api.upload_routes import (
    router as upload_router
)

from app.api.forecast_routes import (
    router as forecast_router
)

from app.api.anomaly_routes import (
    router as anomaly_router
)

from app.api.mobility_routes import (
    router as mobility_router
)

from app.api.analytics_routes import (
    router as analytics_router
)

from app.api.simulation_routes import (
    router as simulation_router
)

from app.api.evaluation_routes import (
    router as evaluation_router
)

from app.api.background_routes import (
    router as background_router
)

from app.api.predict_routes import (
    router as predict_router
)

from app.api.alert_routes import (
    router as alert_router
)

from app.api.route_forecast_routes import (
    router as route_forecast_router
)

from app.api.peak_hour_routes import (
    router as peak_hour_router
)

from app.api.heatmap_routes import (
    router as heatmap_router
)

from app.api.auth_routes import (
    router as auth_router
)

from app.api.log_routes import (
    router as log_router
)

from app.api.arima_routes import (
    router as arima_router
)

from app.api.model_comparison_routes import (
    router as comparison_router
)

from app.api.route_comparison_routes import (
    router as route_comparison_router
)

from app.api.prediction_history_routes import (
    router as prediction_history_router
)

app = FastAPI(
    title="AI Traffic Forecast System"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.add_middleware(
    RequestLoggerMiddleware
)


create_tables()


app.include_router(
    auth_router,
    tags=["Authentication"]
)

app.include_router(
    log_router,
    tags=["API Logs"]
)

app.include_router(
    arima_router,
    tags=["ARIMA Forecasting"]
)

app.include_router(
    comparison_router,
    tags=["Model Comparison"]
)

app.include_router(
    route_comparison_router,
    tags=["Route Comparison"]
)

app.include_router(
    traffic_router
)

app.include_router(
    prediction_history_router,
    tags=["Prediction History"]
)
app.include_router(
    upload_router,
    tags=["Dataset Upload"]
)

app.include_router(
    forecast_router,
    tags=["Forecasting"]
)

app.include_router(
    anomaly_router,
    tags=["Anomaly Detection"]
)

app.include_router(
    mobility_router,
    tags=["Mobility Optimization"]
)

app.include_router(
    simulation_router,
    tags=["Simulation"]
)

app.include_router(
    analytics_router,
    tags=["Analytics"]
)

app.include_router(
    evaluation_router,
    tags=["Model Evaluation"]
)

app.include_router(
    background_router,
    tags=["Background Tasks"]
)

app.include_router(
    predict_router,
    tags=["Prediction"]
)

app.include_router(
    alert_router,
    tags=["Traffic Alerts"]
)

app.include_router(
    route_forecast_router,
    tags=["Route Forecast"]
)

app.include_router(
    peak_hour_router,
    tags=["Peak Hour Analytics"]
)

app.include_router(
    heatmap_router,
    tags=["Heatmap Analytics"]
)


@app.get("/")
def home():

    return {
        "message":
        "AI Traffic Forecast System Running"
    }