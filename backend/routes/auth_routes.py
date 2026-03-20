from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from database import db
from models.user_model import User
from models.emission_model import EcoScore
from utils.jwt_handler import generate_jwt
from utils.helpers import token_required

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password') or not data.get('name'):
        return jsonify({'success': False, 'message': 'Missing required fields', 'data': {}}), 400
        
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'success': False, 'message': 'User already exists', 'data': {}}), 409
        
    hashed_password = generate_password_hash(data['password'])
    new_user = User(
        name=data['name'], 
        email=data['email'], 
        password_hash=hashed_password
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    # Init eco score
    eco_score = EcoScore(user_id=new_user.id)
    db.session.add(eco_score)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Registered successfully!', 'data': new_user.to_dict()}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'success': False, 'message': 'Missing required fields', 'data': {}}), 400
        
    user = User.query.filter_by(email=data['email']).first()
    
    if not user or not check_password_hash(user.password_hash, data['password']):
        return jsonify({'success': False, 'message': 'Invalid credentials', 'data': {}}), 401
        
    token = generate_jwt(user.id)
    
    return jsonify({
        'success': True,
        'message': 'Logged in successfully!',
        'data': {
            'token': token,
            'user': user.to_dict()
        }
    }), 200

@auth_bp.route('/profile', methods=['GET'])
@token_required
def profile(current_user_id):
    user = User.query.get(current_user_id)
    if not user:
        return jsonify({'success': False, 'message': 'User not found', 'data': {}}), 404
        
    return jsonify({'success': True, 'message': 'Profile retrieved', 'data': user.to_dict()}), 200
