from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import declarative_base

Base = declarative_base()


class TrafficData(Base):

    __tablename__ = "traffic_data"

    id = Column(Integer, primary_key=True, index=True)

    route_id = Column(String)

    vehicle_count = Column(Integer)

    average_speed = Column(Float)

    congestion_level = Column(Float)

    weather_condition = Column(String)

    timestamp = Column(String)