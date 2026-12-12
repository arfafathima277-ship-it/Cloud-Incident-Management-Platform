from fastapi import FastAPI

app = FastAPI(title="Cloud Incident Management Platform")


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Incident Management API is running"
    }