from sqlalchemy.orm import Session
import models, schemas

def get_image_data(db: Session):
    return db.query(models.ImageData).all()
