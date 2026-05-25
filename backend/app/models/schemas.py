from pydantic import BaseModel


class TrafficResponse(BaseModel):

    message: str


class ForecastResponse(BaseModel):

    forecast: list


class AnomalyResponse(BaseModel):

    anomalies: list


class AnalyticsResponse(BaseModel):

    analytics: dict