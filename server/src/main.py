from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, create_engine, Session
from src.api import sample
from src.core.config import DATABASE_URL

engine = create_engine(DATABASE_URL, echo=True)

def create_database():
    SQLModel.metadata.create_all(engine)

def get_session():
    """Dependency function to get database session."""
    with Session(engine) as session:
        yield session

@asynccontextmanager
async def lifespan(app: FastAPI):
    create_database()
    yield

app = FastAPI(
    title="sandscape-server",
    version="0.1",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sample.router)

@app.get('/health', status_code=200)
def health():
    return {"server is up"}
