from ultralytics import YOLO
import cv2
import numpy as np

model_yolo = None
_model_ready = False

def _initialize_model():
    """Initialize the YOLO model."""
    global model_yolo, _model_ready

    try:
        model_yolo = YOLO("/app/src/best.pt")
        _model_ready = True

    except Exception as e:
        print(f"Error initializing YOLO model: {e}")
        _model_ready = False
        model_yolo = None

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

    if not is_model_ready():
        print("Model not ready for inference")
        return {"detections": [], "results": None}

    try:
        results = model_yolo.predict(
            imgsz=640,
            source=input_image,
            conf=confidence_threshold,
            save=False,
            augment=False,
            verbose=False,
        )

        detections = results[0].boxes

        if len(detections) == 0:
            return

        box = detections[0]
        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())

        classidx = int(box.cls.item())
        new_lab = {0: 1, 1: 4, 2: 2, 3: 3, 4: 0}
        predicted_label = new_lab[classidx]
        lab = {0: "50 paise", 1: "₹1", 2: "₹2", 3: "₹5", 4: "₹10"}
        classname = lab[predicted_label]

        padding = 20
        h, w = input_image.shape[:2]
        x1 = max(0, x1 - padding)
        y1 = max(0, y1 - padding)
        x2 = min(w, x2 + padding)
        y2 = min(h, y2 + padding)

        print(f"{classname} - coin detected at [{x1}, {y1}, {x2}, {y2}]")

        roi = input_image[y1:y2, x1:x2].copy()

        gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
        gray = cv2.medianBlur(gray, 5)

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
            coin = circles[0][0]
            center_x, center_y, radius_px = coin

            diameter_px = radius_px * 2
            mm_per_pixel = COIN_DIAMETER_MM / diameter_px

            print(f" - Coin detected at ({center_x}, {center_y})")
            print(f" - Diameter: {diameter_px}px")
            print(f" - Scale: {mm_per_pixel:.4f} mm/pixel")

            return {
                "mm_per_pixel": float(mm_per_pixel),
                "circle": {
                    "center_x": int(center_x),
                    "center_y": int(center_y),
                    "radius_px": int(radius_px),
                },
            }
        else:
            print(
                "YOLO found the coin, but OpenCV could not find a perfect circle inside it."
            )

    except Exception as e:
        print(f"Error in YOLO detection: {e}")
