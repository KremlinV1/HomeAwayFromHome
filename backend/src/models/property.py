from .user import db
from datetime import datetime
import json

class Property(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    type = db.Column(db.String(100), nullable=False)  # e.g., "Entire house", "Private room"
    location = db.Column(db.String(200), nullable=False)
    price = db.Column(db.Float, nullable=False)
    rating = db.Column(db.Float, default=0.0)
    review_count = db.Column(db.Integer, default=0)
    description = db.Column(db.Text)
    
    # Property details
    guests = db.Column(db.Integer, default=1)
    bedrooms = db.Column(db.Integer, default=1)
    beds = db.Column(db.Integer, default=1)
    bathrooms = db.Column(db.Integer, default=1)
    
    # Host information
    host_name = db.Column(db.String(100), default="Host")
    
    # Amenities (stored as JSON string)
    amenities = db.Column(db.Text)  # JSON array of amenities
    
    # Images (stored as JSON string)
    images = db.Column(db.Text)  # JSON array of image URLs
    
    # Availability and features
    is_guest_favorite = db.Column(db.Boolean, default=False)
    dates_available = db.Column(db.String(100), default="Available")
    
    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __repr__(self):
        return f'<Property {self.title}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'type': self.type,
            'location': self.location,
            'price': self.price,
            'rating': self.rating,
            'reviewCount': self.review_count,
            'description': self.description,
            'guests': self.guests,
            'bedrooms': self.bedrooms,
            'beds': self.beds,
            'bathrooms': self.bathrooms,
            'hostName': self.host_name,
            'amenities': json.loads(self.amenities) if self.amenities else [],
            'images': json.loads(self.images) if self.images else [],
            'isGuestFavorite': self.is_guest_favorite,
            'dates': self.dates_available,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
            'updatedAt': self.updated_at.isoformat() if self.updated_at else None
        }
    
    def from_dict(self, data):
        """Update property from dictionary data"""
        for field in ['title', 'type', 'location', 'price', 'rating', 'review_count', 
                     'description', 'guests', 'bedrooms', 'beds', 'bathrooms', 
                     'host_name', 'is_guest_favorite', 'dates_available']:
            if field in data:
                # Convert camelCase to snake_case for some fields
                if field == 'review_count' and 'reviewCount' in data:
                    setattr(self, field, data['reviewCount'])
                elif field == 'host_name' and 'hostName' in data:
                    setattr(self, field, data['hostName'])
                elif field == 'is_guest_favorite' and 'isGuestFavorite' in data:
                    setattr(self, field, data['isGuestFavorite'])
                elif field == 'dates_available' and 'dates' in data:
                    setattr(self, field, data['dates'])
                elif field in data:
                    setattr(self, field, data[field])
        
        # Handle JSON fields
        if 'amenities' in data:
            self.amenities = json.dumps(data['amenities'])
        if 'images' in data:
            self.images = json.dumps(data['images'])
        
        self.updated_at = datetime.utcnow()


class Admin(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<Admin {self.username}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

