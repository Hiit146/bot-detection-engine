from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from contextlib import asynccontextmanager
from routes import detect, health
from config import settings
from utils.logger import get_logger

logger = get_logger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Bot Detection API Starting...")
    yield
    logger.info("Bot Detection API Shutting down...")

app = FastAPI(
    title="Bot Detection API",
    description="ML-based bot/fake account detection",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Trusted host middleware
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=settings.TRUSTED_HOSTS
)

# Include routes
app.include_router(health.router, prefix="/api", tags=["health"])
app.include_router(detect.router, prefix="/api", tags=["detection"])

@app.get("/")
async def root():
    return {
        "status": "success",
        "message": "Bot Detection API is running",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG
    )