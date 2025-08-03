import pytest
from src.models.user import User
from werkzeug.security import check_password_hash

def test_user_model_password_hashing():
    """Test that the user model correctly hashes passwords"""
    user = User(username="testuser", email="test@example.com")
    user.set_password("password123")
    
    assert user.password is not None
    assert user.password != "password123"
    assert check_password_hash(user.password, "password123")
    assert not check_password_hash(user.password, "wrongpassword")

def test_user_to_dict():
    """Test the to_dict method properly formats user data"""
    user = User(id=1, username="testuser", email="test@example.com", is_admin=False)
    user_dict = user.to_dict()
    
    assert user_dict["id"] == 1
    assert user_dict["username"] == "testuser"
    assert user_dict["email"] == "test@example.com"
    assert user_dict["is_admin"] == False
    assert "password" not in user_dict  # Password should not be included
