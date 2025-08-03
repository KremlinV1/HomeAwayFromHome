from flask import Blueprint, request, jsonify
from werkzeug.exceptions import BadRequest, NotFound, Unauthorized
from src.models.user import db, User
import hashlib

user_bp = Blueprint('user_bp', __name__)

@user_bp.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    return jsonify([user.to_dict() for user in users])

@user_bp.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = User.query.get_or_404(user_id)
    return jsonify(user.to_dict())

@user_bp.route('/users', methods=['POST'])
def create_user():
    data = request.get_json()
    if not data:
        raise BadRequest("No input data provided")
    
    required_fields = ['username', 'email', 'password']
    for field in required_fields:
        if field not in data:
            raise BadRequest(f"Missing required field: {field}")

    if User.query.filter_by(username=data['username']).first():
        raise BadRequest("Username already exists")
    
    if User.query.filter_by(email=data['email']).first():
        raise BadRequest("Email already exists")
    
    new_user = User(
        username=data['username'],
        email=data['email']
    )
    new_user.set_password(data['password'])
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify(new_user.to_dict()), 201

@user_bp.route('/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json()
    if not data or 'username' not in data or 'password' not in data:
        raise BadRequest("Username and password required")
    
    user = User.query.filter_by(username=data['username']).first()
    
    if not user or not user.check_password(data['password']):
        raise Unauthorized("Invalid credentials")
    
    if not user.is_admin:
        raise Unauthorized("User is not an admin")
    
    return jsonify({
        "message": "Login successful",
        "user": user.to_dict()
    })

@user_bp.route('/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    user = User.query.get_or_404(user_id)
    data = request.get_json()
    
    if 'username' in data:
        existing_user = User.query.filter_by(username=data['username']).first()
        if existing_user and existing_user.id != user_id:
            raise BadRequest("Username already exists")
        user.username = data['username']
    
    if 'email' in data:
        existing_user = User.query.filter_by(email=data['email']).first()
        if existing_user and existing_user.id != user_id:
            raise BadRequest("Email already exists")
        user.email = data['email']
    
    if 'password' in data:
        user.set_password(data['password'])
    
    db.session.commit()
    return jsonify(user.to_dict())

@user_bp.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    user = User.query.get_or_404(user_id)
    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": f"User {user_id} deleted"})
