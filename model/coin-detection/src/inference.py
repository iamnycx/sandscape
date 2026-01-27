from fastapi import HTTPException
from models import PredictionResponse
from ultralytics import YOLO
import cv2
import numpy as np
from logger import logger

# Model initialization and readiness state
model_yolo = None
_model_ready = False

MODEL_PATH = "/app/src/best.pt"


def _initialize_model():
    """Initialize the YOLO model."""
    global model_yolo, _model_ready

    try:
        model_yolo = YOLO(MODEL_PATH)
        _model_ready = True

    except Exception as e:
        logger.error(f"Error initializing YOLO model: {e}")
        _model_ready = False
        model_yolo = None


# Initialize model on module import
_initialize_model()


def is_model_ready() -> bool:
    """Check if the model is ready for inference."""
    return _model_ready and model_yolo is not None


def get_image_from_bytes(image_bytes: bytes):
    """Convert image from bytes to cv2 image"""
    image_array = np.frombuffer(image_bytes, dtype=np.uint8)
    image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    return image


COIN_DIAMETER_MM = 24.26


def run_inference(input_image, confidence_threshold: float = 0.5):
    """Run inference on an image using YOLO11n model."""
    global model_yolo

    # Check if model is ready
    if not is_model_ready():
        raise HTTPException(status_code=503, detail="Model not ready for inference")

    try:
        # Make predictions and get raw results
        results = model_yolo.predict(
            imgsz=640,
            source=input_image,
            conf=confidence_threshold,
            save=False,
            augment=False,
            verbose=False,
        )

        # Extract detections (bounding boxes, class names, and confidences)
        detections = results[0].boxes

        if len(detections) == 0:
            return

        # Take the highest confidence detection
        box = detections[0]
        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())

        # Get label

        classidx = int(box.cls.item())
        new_lab = {0: 1, 1: 4, 2: 2, 3: 3, 4: 0}
        predicted_label = new_lab[classidx]
        lab = {0: "50 paise", 1: "₹1", 2: "₹2", 3: "₹5", 4: "₹10"}
        classname = lab[predicted_label]

        # Add a little padding to the box so we don't cut off the edges of the circle
        padding = 20
        h, w = input_image.shape[:2]
        x1 = max(0, x1 - padding)
        y1 = max(0, y1 - padding)
        x2 = min(w, x2 + padding)
        y2 = min(h, y2 + padding)

        if (x1, y1, x2, y2) == (0, 0, w, h):
            raise HTTPException(
                status_code=400, detail="No coin detected in the image."
            )

        logger.info(f"{classname} detected at [{x1}, {y1}, {x2}, {y2}] by YOLO")

        # 3. CROP (Region of Interest)
        roi = input_image[y1:y2, x1:x2].copy()

        # 4. CV2 FINE MEASUREMENT (Hough Circle)
        gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
        gray = cv2.medianBlur(gray, 5)  # Blur to remove noise

        # Detect circles inside the YOLO box
        circles = cv2.HoughCircles(
            gray,
            cv2.HOUGH_GRADIENT,
            dp=1,
            minDist=50,
            param1=50,
            param2=30,
            minRadius=10,
            maxRadius=0,
        )

        if circles is not None:
            circles = np.uint16(np.around(circles))
            coin = circles[0][0]  # Take the strongest circle found
            center_x, center_y, radius_px = coin

            diameter_px = radius_px * 2
            mm_per_pixel = COIN_DIAMETER_MM / diameter_px

            return PredictionResponse(
                mm_per_pixel=float(mm_per_pixel),
                coin_label=classname,
                coin_center_x=int(center_x),
                coin_center_y=int(center_y),
                coin_radius_px=int(radius_px),
            )
        else:
            raise HTTPException(
                status_code=400,
                detail="Coin detected but circle fitting failed. Ensure the coin is fully visible and clear.",
            )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error during YOLO detection: {e}",
        )
