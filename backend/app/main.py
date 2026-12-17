from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.incidents import router as incidents_router
from app import models
from app.database import engine

app = FastAPI(title="Cloud Incident Management Platform")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

app.include_router(incidents_router)


@app.get("/")
def root():
    return {"message": "Cloud Incident Management Platform API", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Incident Management API is running"
    }