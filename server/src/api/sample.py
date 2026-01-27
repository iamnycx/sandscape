from fastapi import APIRouter, HTTPException, File, UploadFile, BackgroundTasks, Depends
from fastapi.responses import FileResponse
from typing import List
from sqlmodel import Session
import mimetypes
import os

from src.models.image import ImageData
from src.services.metadata_store import (
    get_all, get_by_id, create, update
)
from src.services.file_storage import save_image
from src.services.model_runner import run_model_and_update_metadata
from src.core.config import SAMPLE_DIR
from src.main import get_session


router = APIRouter(prefix="/sample", tags=["sample"])


@router.get("", status_code=200, response_model=List[ImageData])
def get_all_samples(session: Session = Depends(get_session)):
    return get_all(session)


@router.get("/{item_id}", response_model=ImageData)
def get_by_item_id(item_id: int, session: Session = Depends(get_session)):
    item = get_by_id(session, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Sample data not found")
    return item


@router.post("")
async def upload_sample(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    filename, file_path = save_image(file)

    image_data = create(session, image_id=filename, data=None)

    background_tasks.add_task(run_model_and_update_metadata, file_path, image_data.id)

    return {"id": image_data.id, "image_id": filename}


@router.get("/{item_id}/image")
def get_image(item_id: int, session: Session = Depends(get_session)):
    record = get_by_id(session, item_id)
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")

    path = os.path.join(SAMPLE_DIR, record.image_id)
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Image not found")

    mime, _ = mimetypes.guess_type(path)
    return FileResponse(path, media_type=mime)
