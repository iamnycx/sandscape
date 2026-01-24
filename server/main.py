from fastapi import FastAPI, HTTPException, Query, Depends, File, UploadFile, BackgroundTasks
from starlette.responses import FileResponse
# from pydantic import BaseModel
# from sqlalchemy.orm import Session
import os
from typing import List
import mimetypes
import shutil
import json

from schemas import ImageDataResponse

# import crud, models
# from database import SessionLocal, engine, get_db
from server.models.run_model import run_model

from fastapi.middleware.cors import CORSMiddleware


# models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Sandscape Model",
    version="0.1"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# class ImageData(BaseModel):
#     id: int
#     image_id: str

@app.get('/health', status_code=200)
def health():
    return {"Hi from server"}

@app.get('/image', status_code=200, response_model=List[ImageDataResponse])
def get_image_data():
    IMG_DIR = "./data"
    METADATA_FILE = os.path.join(IMG_DIR, "metadata.json")
    
    if not os.path.exists(METADATA_FILE):
        return []
    
    with open(METADATA_FILE, "r") as f:
        metadata = json.load(f)
    
    # Return all entries, allowing null data
    image_data_list = [
        ImageDataResponse(
            id=item["id"], 
            image_id=item["image_id"], 
            data=item.get("data")
        )
        for item in metadata
    ]
    
    return image_data_list

@app.get("/image/{id}", response_model=ImageDataResponse)
async def get_image_data_by_id(id: int):
    IMG_DIR = "./data"
    METADATA_FILE = os.path.join(IMG_DIR, "metadata.json")
    
    if not os.path.exists(METADATA_FILE):
        raise HTTPException(status_code=404, detail="Metadata file not found")
    
    with open(METADATA_FILE, "r") as f:
        metadata = json.load(f)
    
    # Find the item with matching image_id
    for item in metadata:
        if item["id"] == id:
            return ImageDataResponse(
                id=item["id"],
                image_id=item["image_id"],
                data=item.get("data")
            )
    
    raise HTTPException(status_code=404, detail="Image data not found")



def run_model_and_update_metadata(file_path: str, new_id: int):
    result = run_model(file_path)

    IMG_DIR = "./data"
    METADATA_FILE = os.path.join(IMG_DIR, "metadata.json")
    

    # Load metadata
    with open(METADATA_FILE, "r") as f:
        metadata = json.load(f)

    # Find the item and update it
    for item in metadata:
        if item["id"] == new_id:
            item["data"] = result
            break
    
    # Write the updated metadata back
    with open(METADATA_FILE, "w") as f:
        json.dump(metadata, f, indent=4)

@app.post("/image")
async def create_upload_file(background_tasks: BackgroundTasks, file: UploadFile = File(...)):
    IMG_DIR = "./data"
    METADATA_FILE = os.path.join(IMG_DIR, "metadata.json")

    if not os.path.exists(IMG_DIR):
        os.makedirs(IMG_DIR)

    # Load existing metadata
    metadata = []
    if os.path.exists(METADATA_FILE):
        with open(METADATA_FILE, "r") as f:
            metadata = json.load(f)

    # Generate new ID
    new_id = 0
    if metadata:
        new_id = max([item["id"] for item in metadata]) + 1
    
    # Save the image file
    file_path = os.path.join(IMG_DIR, file.filename )
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Update metadata
    metadata.append({"id": new_id, "image_id": file.filename, "data": None})
    with open(METADATA_FILE, "w") as f:
        json.dump(metadata, f, indent=4)
        
    background_tasks.add_task(run_model_and_update_metadata, file_path, new_id)
    
    return {"id": new_id, "filename": file.filename, "message": "Image uploaded successfully"}



@app.get("/getimage/{item_id}")
def get_image(item_id: int):
    IMG_DIR = "./data"
    METADATA_FILE = os.path.join(IMG_DIR, "metadata.json")
    
    def load_metadata():
        with open(METADATA_FILE, "r") as f:
            return json.load(f)
    
    metadata = load_metadata()

    record = next((item for item in metadata if item["id"] == item_id), None)
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")

    image_filename = record["image_id"]
    image_path = os.path.join(IMG_DIR, image_filename)

    if not os.path.exists(image_path):
        raise HTTPException(status_code=404, detail="Image file not found")

    mime_type, _ = mimetypes.guess_type(image_path)

    return FileResponse(image_path, media_type=mime_type)
