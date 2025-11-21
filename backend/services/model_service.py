import pickle
import numpy as np
from pathlib import Path
from config import settings
from utils.logger import get_logger

logger = get_logger(__name__)

class BotDetectionModel:
    """ML Model wrapper for bot detection"""
    
    def __init__(self):
        self.model = None
        self.scaler = None
        self.load_model()
    
    def load_model(self):
        """Load pre-trained model"""
        try:
            model_path = Path(settings.MODEL_PATH)
            if model_path.exists():
                with open(model_path, 'rb') as f:
                    model_data = pickle.load(f)
                    self.model = model_data.get('model')
                    self.scaler = model_data.get('scaler')
                logger.info("Model loaded successfully")
            else:
                logger.warning("Model file not found, using dummy model")
                self._create_dummy_model()
        except Exception as e:
            logger.error(f"Error loading model: {e}")
            self._create_dummy_model()
    
    def _create_dummy_model(self):
        """Create a simple dummy model for demo"""
        from sklearn.ensemble import RandomForestClassifier
        from sklearn.preprocessing import StandardScaler
        
        # Create simple dummy data for initialization
        X_dummy = np.array([[1, 2, 3, 4, 5, 1, 1, 50, 1, 0, 1]] * 10)
        y_dummy = np.array([0, 1] * 5)
        
        self.scaler = StandardScaler()
        self.scaler.fit(X_dummy)
        self.model = RandomForestClassifier(n_estimators=10, random_state=42)
        self.model.fit(self.scaler.transform(X_dummy), y_dummy)
        logger.info("Dummy model created for demo")
    
    def predict(self, features_dict: dict) -> tuple[bool, float]:
        """
        Predict if user is a bot
        Returns: (is_bot: bool, confidence: float)
        """
        if not self.model:
            return False, 0.5
        
        try:
            # Convert features dict to ordered array
            feature_names = [
                'account_age_days', 'follower_following_ratio', 'posts_per_day',
                'avg_likes_per_post', 'avg_retweets_per_post', 'has_bio',
                'has_profile_image', 'bio_length', 'is_verified',
                'default_profile_image', 'username_has_numbers'
            ]
            
            features_array = np.array([[features_dict.get(f, 0) for f in feature_names]])
            features_scaled = self.scaler.transform(features_array)
            
            # Get prediction and probability
            prediction = self.model.predict(features_scaled)[0]
            probability = self.model.predict_proba(features_scaled)[0][1]
            
            is_bot = bool(prediction == 1)
            confidence = float(probability)
            
            return is_bot, confidence
        except Exception as e:
            logger.error(f"Prediction error: {e}")
            return False, 0.5

# Global model instance
bot_model = BotDetectionModel()
