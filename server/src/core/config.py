import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAMPLE_DIR = os.path.join(BASE_DIR, "bucket")
METADATA_FILE = os.path.join(SAMPLE_DIR, "metadata.json")

DB_HOST = os.getenv("DB_HOST", "localhost")
DATABASE_URL = f"postgresql://admin:password@{DB_HOST}:5432/sandscape"

COIN_API = "http://localhost:6080/predict"
GRAIN_API = "http://localhost:6081/predict"
