
from fastapi import FastAPI

app = FastAPI(
    title="BLACK ROSE API",
    description="검은 장미 판타지 프로젝트 백엔드",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "BLACK ROSE Backend is running!"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "BLACK ROSE"
    }
