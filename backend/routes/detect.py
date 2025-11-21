from fastapi import APIRouter, HTTPException
from datetime import datetime
from schemas.request_schemas import UserIdRequest, DetectionResponse
from services.feature_extractor import FeatureExtractor
from services.model_service import bot_model
from utils.logger import get_logger

router = APIRouter()
logger = get_logger(__name__)

# Mock function to fetch user data (replace with actual API calls)
async def fetch_user_data(user_id: str, platform: str = "twitter"):
    """Fetch user data from social media platform"""
    # This would call actual APIs (Twitter, Instagram, TikTok)
    # For demo, returning sample data
    return {
        'user_id': user_id,
        'username': f"user_{user_id}",
        'followers': int(user_id) % 100000,
        'following': 500,
        'tweets_count': int(user_id) % 10000,
        'avg_likes': 50,
        'avg_retweets': 10,
        'bio': 'Sample bio for testing',
        'created_at': '2020-01-01T00:00:00Z',
        'verified': int(user_id) % 10 == 0,
        'default_profile_image': False,
    }

@router.post("/detect", response_model=DetectionResponse)
async def detect_bot(request: UserIdRequest):
    """
    Detect if a user is a bot
    Takes user ID and returns bot prediction with confidence score
    """
    try:
        # Fetch user data from social media platform
        user_data = await fetch_user_data(request.user_id, request.platform)
        
        # Extract features
        features = FeatureExtractor.extract_features(user_data)
        
        # Validate features
        if not FeatureExtractor.validate_features(features):
            raise HTTPException(status_code=400, detail="Invalid feature extraction")
        
        # Make prediction
        is_bot, confidence = bot_model.predict(features)
        
        # Calculate risk score (0-100)
        risk_score = confidence * 100 if is_bot else (1 - confidence) * 100
        
        # Generate recommendation
        if confidence > 0.8:
            recommendation = "High probability of bot account"
        elif confidence > 0.6:
            recommendation = "Suspicious account activity detected"
        else:
            recommendation = "Account appears legitimate"
        
        return DetectionResponse(
            user_id=request.user_id,
            is_bot=is_bot,
            confidence=confidence,
            risk_score=risk_score,
            features=features,
            recommendation=recommendation,
            timestamp=datetime.now().isoformat()
        )
    
    except Exception as e:
        logger.error(f"Detection error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/detect/{user_id}")
async def detect_bot_get(user_id: str, platform: str = "twitter"):
    """GET endpoint for bot detection"""
    request = UserIdRequest(user_id=user_id, platform=platform)
    return await detect_bot(request)