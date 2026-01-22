from typing import Optional
import json

from sqlalchemy import Column, Integer, String, JSON
from database import Base

class ImageData(Base):
    __tablename__ = "image_data"
    
    id = Column(Integer, primary_key=True)
    image_id = Column(String)
    # data = Column(JSON, nullable=True)
