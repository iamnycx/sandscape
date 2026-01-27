from typing import Optional, Dict, Any
from sqlmodel import SQLModel, Field
from sqlalchemy import Column, JSON


class GrainDistribution(SQLModel):
    D10: float
    D16: float
    D25: float
    D50: float
    D50mean: float
    D65: float
    D75: float
    D84: float
    D90: float


class GrainPrediction(SQLModel):
    size_mm: float
    distribution_mm: GrainDistribution


class CoinPrediction(SQLModel):
    mm_per_pixel: float
    coin_label: str
    coin_center_x: int
    coin_center_y: int
    coin_radius_px: int


class ImagePredictionData(SQLModel):
    grain_prediction: GrainPrediction
    coin_prediction: CoinPrediction


class ImageData(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    image_id: str
    data: Optional[Dict[str, Any]] = Field(
        default=None,
        sa_column=Column(JSON)
    )
