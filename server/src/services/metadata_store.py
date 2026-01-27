from typing import List, Optional
from sqlmodel import Session, select
from src.models.image import ImageData


def get_all(session: Session) -> List[ImageData]:
    """Get all image data records from the database."""
    statement = select(ImageData)
    return list(session.exec(statement).all())


def get_by_id(session: Session, item_id: int) -> Optional[ImageData]:
    """Get a single image data record by ID."""
    return session.get(ImageData, item_id)


def create(session: Session, image_id: str, data: Optional[dict] = None) -> ImageData:
    """Create a new image data record."""
    image_data = ImageData(image_id=image_id, data=data)
    session.add(image_data)
    session.commit()
    session.refresh(image_data)
    return image_data


def update(session: Session, item_id: int, data: Optional[dict] = None) -> Optional[ImageData]:
    """Update an existing image data record."""
    image_data = session.get(ImageData, item_id)
    if image_data:
        image_data.data = data
        session.add(image_data)
        session.commit()
        session.refresh(image_data)
    return image_data


def delete(session: Session, item_id: int) -> bool:
    """Delete an image data record by ID."""
    image_data = session.get(ImageData, item_id)
    if image_data:
        session.delete(image_data)
        session.commit()
        return True
    return False
