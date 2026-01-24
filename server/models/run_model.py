import argparse
import requests
import json

COIN_API = "http://localhost:6080/predict"
GRAIN_API = "http://localhost:6081/predict"

def run_model(image):
    # parser = argparse.ArgumentParser(description="DIY SandSnap Grain Analyzer")
    # parser.add_argument("--image", required=True, help="Path to input image")
    # args = parser.parse_args()

    with open(image, "rb") as f:
        image_bytes = f.read()

    # 1. Get Scale
    print("[*] Requesting coin model inference for scale detection...")
    response = requests.post(
        COIN_API,
        files={"image": image_bytes},
    )

    if response.status_code != 200:
        print(f"Error: Coin model inference failed with status {response.status_code}")
        return

    coin_prediction = response.json()
    print(f"Coin Model Prediction: {coin_prediction}")
    # prediction = {
    #     "mm_per_pixel": 0.049510204081632654,
    #     "coin_label": "₹1",
    #     "coin_center_x": 298,
    #     "coin_center_y": 302,
    #     "coin_radius_px": 245,
    # }

    # 2. Get Grain Size Distribution
    print("[*] Requesting grain model inference for grain size distribution...")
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
    )

    if response.status_code != 200:
        print(f"Error: Grain model inference failed with status {response.status_code}")
        return

    grain_prediction = response.json()

    print(f"Grain Model Prediction: {grain_prediction}")
    
    result = {
    "grain_prediction": grain_prediction,
    "coin_prediction": coin_prediction
    }
   
    return result
