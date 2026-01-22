from pydantic import BaseModel
from typing import Optional, Dict, Any

class ImageDataResponse(BaseModel):
    id: int
    image_id: str
    data: Optional[Dict[str, Any]] = None
    
    class Config:
        from_attributes = True
