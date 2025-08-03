from flask import Blueprint, request, jsonify
from ..models.user import db
from ..models.property import Property
import json

properties_bp = Blueprint('properties', __name__)

@properties_bp.route('/properties', methods=['GET'])
def get_properties():
    """Get all properties"""
    try:
        properties = Property.query.all()
        return jsonify({
            'success': True,
            'properties': [prop.to_dict() for prop in properties]
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@properties_bp.route('/properties/<int:property_id>', methods=['GET'])
def get_property(property_id):
    """Get a specific property by ID"""
    try:
        property = Property.query.get_or_404(property_id)
        return jsonify({
            'success': True,
            'property': property.to_dict()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 404

@properties_bp.route('/properties', methods=['POST'])
def create_property():
    """Create a new property"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
        
        # Validate required fields
        required_fields = ['title', 'type', 'location', 'price']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Create new property
        property = Property()
        property.from_dict(data)
        
        db.session.add(property)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'property': property.to_dict(),
            'message': 'Property created successfully'
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@properties_bp.route('/properties/<int:property_id>', methods=['PUT'])
def update_property(property_id):
    """Update an existing property"""
    try:
        property = Property.query.get_or_404(property_id)
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided'
            }), 400
        
        # Update property
        property.from_dict(data)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'property': property.to_dict(),
            'message': 'Property updated successfully'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@properties_bp.route('/properties/<int:property_id>', methods=['DELETE'])
def delete_property(property_id):
    """Delete a property"""
    try:
        property = Property.query.get_or_404(property_id)
        
        db.session.delete(property)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Property deleted successfully'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@properties_bp.route('/properties/search', methods=['GET'])
def search_properties():
    """Search properties with filters"""
    try:
        # Get query parameters
        location = request.args.get('location', '')
        min_price = request.args.get('min_price', type=float)
        max_price = request.args.get('max_price', type=float)
        guests = request.args.get('guests', type=int)
        property_type = request.args.get('type', '')
        
        # Build query
        query = Property.query
        
        if location:
            query = query.filter(Property.location.ilike(f'%{location}%'))
        
        if min_price is not None:
            query = query.filter(Property.price >= min_price)
        
        if max_price is not None:
            query = query.filter(Property.price <= max_price)
        
        if guests is not None:
            query = query.filter(Property.guests >= guests)
        
        if property_type:
            query = query.filter(Property.type.ilike(f'%{property_type}%'))
        
        properties = query.all()
        
        return jsonify({
            'success': True,
            'properties': [prop.to_dict() for prop in properties],
            'count': len(properties)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@properties_bp.route('/properties/seed', methods=['POST'])
def seed_properties():
    """Seed the database with sample properties"""
    try:
        # Sample properties data
        sample_properties = [
            {
                "title": "Luxury Beach House",
                "type": "Entire house",
                "location": "New York, NY",
                "price": 189,
                "rating": 4.95,
                "reviewCount": 127,
                "description": "Experience the perfect blend of comfort and style in this beautifully designed space. Located in the heart of New York, this property offers easy access to local attractions while providing a peaceful retreat.",
                "guests": 4,
                "bedrooms": 2,
                "beds": 2,
                "bathrooms": 1,
                "hostName": "Sarah",
                "amenities": ["Wifi", "TV", "Free parking", "Kitchen"],
                "images": [
                    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
                ],
                "isGuestFavorite": True,
                "dates": "Dec 15-20"
            },
            {
                "title": "Cozy Beach House",
                "type": "Entire house",
                "location": "Malibu, CA",
                "price": 299,
                "rating": 4.87,
                "reviewCount": 89,
                "description": "Experience the perfect blend of comfort and style in this beautifully designed space. Located in the heart of Malibu, CA, this property offers easy access to local attractions while providing a peaceful retreat. The space features modern amenities, thoughtful design, and everything you need for a memorable stay.",
                "guests": 4,
                "bedrooms": 2,
                "beds": 2,
                "bathrooms": 1,
                "hostName": "Sarah",
                "amenities": ["Wifi", "TV", "Free parking", "Kitchen"],
                "images": [
                    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"
                ],
                "isGuestFavorite": False,
                "dates": "Available"
            },
            {
                "title": "Mountain Cabin Retreat",
                "type": "Entire cabin",
                "location": "Aspen, CO",
                "price": 245,
                "rating": 4.92,
                "reviewCount": 156,
                "description": "Escape to this charming mountain cabin with stunning views and cozy interiors. Perfect for a peaceful getaway in the mountains.",
                "guests": 6,
                "bedrooms": 3,
                "beds": 3,
                "bathrooms": 2,
                "hostName": "Michael",
                "amenities": ["Wifi", "TV", "Fireplace", "Kitchen", "Hot tub"],
                "images": [
                    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
                ],
                "isGuestFavorite": True,
                "dates": "Jan 5-12"
            },
            {
                "title": "Modern City Apartment",
                "type": "Private room",
                "location": "San Francisco, CA",
                "price": 125,
                "rating": 4.78,
                "reviewCount": 203,
                "description": "Stylish private room in a modern apartment with great city views and convenient location.",
                "guests": 2,
                "bedrooms": 1,
                "beds": 1,
                "bathrooms": 1,
                "hostName": "Emma",
                "amenities": ["Wifi", "TV", "Kitchen access", "Gym"],
                "images": [
                    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"
                ],
                "isGuestFavorite": False,
                "dates": "Available"
            }
        ]
        
        # Clear existing properties
        Property.query.delete()
        
        # Add sample properties
        for prop_data in sample_properties:
            property = Property()
            property.from_dict(prop_data)
            db.session.add(property)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': f'Successfully seeded {len(sample_properties)} properties'
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

