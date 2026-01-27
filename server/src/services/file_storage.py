import os
import uuid
import shutil
from fastapi import UploadFile
from src.core.config import SAMPLE_DIR

def save_image(file: UploadFile) -> str:
    os.makedirs(SAMPLE_DIR, exist_ok=True)

    ext = os.path.splitext(file.filename)[1]
    filename = f"{uuid.uuid4()}{ext}"
    path = os.path.join(SAMPLE_DIR, filename)

    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return filename, path
