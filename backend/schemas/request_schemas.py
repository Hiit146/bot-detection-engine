from pydantic import BaseModel, Field
from typing import Optional

class UserIdRequest(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=100, description="Social media user ID")
    platform: Optional[str] = Field("twitter", description="Social media platform (twitter, instagram, tiktok)")

class DetectionResponse(BaseModel):
    user_id: str
    is_bot: bool
    confidence: float = Field(..., ge=0.0, le=1.0)
    risk_score: float = Field(..., ge=0.0, le=100.0)
    features: dict
    recommendation: str
    timestamp: str

class BulkDetectionRequest(BaseModel):
    user_ids: list[str] = Field(..., min_items=1, max_items=100)
    platform: Optional[str] = "twitter"

class BulkDetectionResponse(BaseModel):
    total: int
    processed: int
    results: list[DetectionResponse]