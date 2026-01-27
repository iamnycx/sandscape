import requests
from typing import Dict, Any
from sqlmodel import Session, create_engine
from src.services.metadata_store import update
from src.core.config import COIN_API, GRAIN_API, DATABASE_URL

def run_model_and_update_metadata(image_path: str, item_id: int) -> None:
    """
    Background task:
    - Runs models
    - Updates metadata store
    """
    result = run_models(image_path)

    # Create a new session for the background task
    engine = create_engine(DATABASE_URL, echo=True)
    with Session(engine) as session:
        update(session, item_id, data=result)
    

def run_models(image_path: str) -> Dict[str, Any]:
    """
    Runs coin detection first, then grain size prediction.
    Returns combined prediction dict.
    """

    with open(image_path, "rb") as f:
        image_bytes = f.read()

    # ---- Coin model ----
    response = requests.post(
        COIN_API,
        files={"image": image_bytes},
        timeout=30
    )

    if response.status_code != 200:
        raise RuntimeError(
            f"Coin model failed: {response.status_code} {response.text}"
        )

    coin_prediction = response.json()

    # ---- Grain model ----
    response = requests.post(
        GRAIN_API,
        data={
            "coin_center_x": coin_prediction["coin_center_x"],
            "coin_center_y": coin_prediction["coin_center_y"],
            "coin_radius_px": coin_prediction["coin_radius_px"],
            "mm_per_pixel": coin_prediction["mm_per_pixel"],
        },
        files={
            "image": image_bytes,
        },
        timeout=30
    )

    if response.status_code != 200:
       raise RuntimeError(
            f"Grain model failed: {response.status_code} {response.text}"
        )
    
    grain_prediction = response.json()


    return {
        "grain_prediction": grain_prediction,
        "coin_prediction": coin_prediction,
    }
