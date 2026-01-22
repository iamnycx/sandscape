from fastapi import FastAPI, HTTPException, status, UploadFile
from inference import (
    get_image_from_bytes,
    is_model_ready,
    run_inference,
)
from env import AIP_HEALTH_ROUTE, AIP_PREDICT_ROUTE
from logger import logger

app = FastAPI()


# Health check endpoint
@app.get(AIP_HEALTH_ROUTE, status_code=status.HTTP_200_OK)
def health_check():
    """Health check endpoint for Vertex AI."""
    if not is_model_ready():
        raise HTTPException(status_code=503, detail="Model not ready")
    return {"status": "healthy"}


#
@app.post(AIP_PREDICT_ROUTE, response_model=dict[str, object])
async def predict(image: UploadFile):
    """Prediction endpoint for Vertex AI."""
    try:
        # Read image bytes from the uploaded file
        image_bytes = await image.read()
        input_image = get_image_from_bytes(image_bytes)
        predictions = run_inference(input_image)
        logger.info(f"Predictions: {predictions}")
        return predictions

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")
