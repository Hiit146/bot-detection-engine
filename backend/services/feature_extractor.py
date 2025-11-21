import pandas as pd
import numpy as np
from datetime import datetime
from typing import Dict, Any

class FeatureExtractor:
    """Extract features from user data for ML model"""
    
    @staticmethod
    def extract_features(user_data: Dict[str, Any]) -> Dict[str, float]:
        """
        Extract features from user metadata
        Features can include: account age, follower/following ratio, posting frequency, etc.
        """
        features = {}
        
        # Account age (days)
        created_at = user_data.get('created_at', datetime.now().isoformat())
        account_age = (datetime.now() - datetime.fromisoformat(created_at)).days
        features['account_age_days'] = max(0, account_age)
        
        # Follower/Following ratio
        followers = user_data.get('followers', 0)
        following = user_data.get('following', 1)
        features['follower_following_ratio'] = followers / following if following > 0 else 0
        
        # Posting frequency
        tweets = user_data.get('tweets_count', 0)
        features['posts_per_day'] = tweets / max(1, account_age) if account_age > 0 else 0
        
        # Engagement metrics
        features['avg_likes_per_post'] = user_data.get('avg_likes', 0)
        features['avg_retweets_per_post'] = user_data.get('avg_retweets', 0)
        
        # Bio and profile completeness
        features['has_bio'] = 1 if user_data.get('bio') else 0
        features['has_profile_image'] = 1 if user_data.get('profile_image_url') else 0
        features['bio_length'] = len(user_data.get('bio', ''))
        
        # Verification status
        features['is_verified'] = 1 if user_data.get('verified', False) else 0
        
        # Suspicious patterns
        features['default_profile_image'] = 1 if user_data.get('default_profile_image') else 0
        features['username_has_numbers'] = 1 if any(c.isdigit() for c in user_data.get('username', '')) else 0
        
        return features
    
    @staticmethod
    def validate_features(features: Dict[str, float]) -> bool:
        """Validate extracted features"""
        required_keys = [
            'account_age_days', 'follower_following_ratio', 'posts_per_day',
            'avg_likes_per_post', 'avg_retweets_per_post', 'has_bio',
            'has_profile_image', 'bio_length', 'is_verified',
            'default_profile_image', 'username_has_numbers'
        ]
        return all(key in features for key in required_keys)