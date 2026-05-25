from app.database.db import engine
from app.models.traffic_data import Base


def create_tables():
    Base.metadata.create_all(bind=engine)