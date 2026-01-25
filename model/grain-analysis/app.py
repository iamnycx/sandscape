from fastapi import FastAPI, HTTPException, UploadFile, Form
import json
import os
from inference import run_inference

app = FastAPI()

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/predict")
async def predict(
    image: UploadFile,
    coin_center_x: float = Form(...),
    coin_center_y: float = Form(...),
    coin_radius_px: float = Form(...),
    mm_per_pixel: float = Form(...)
):
    try:
        # Read image bytes
        image_bytes = await image.read()
        
        # Save to temp file or pass directly
        temp_path = "/tmp/temp_image.jpg"
        with open(temp_path, "wb") as f:
            f.write(image_bytes)
        
        # Run inference
        result = run_inference(
            image_path=temp_path,
            coin_center_x=coin_center_x,
            coin_center_y=coin_center_y,
            coin_radius_px=coin_radius_px,
            mm_per_pixel=mm_per_pixel
        )
        
        # Clean up
        os.remove(temp_path)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))