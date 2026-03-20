from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash
from database import db
from models.user_model import User
from utils.helpers import token_required

settings_bp = Blueprint('settings', __name__)

@settings_bp.route('/update', methods=['PUT'])
@token_required
def update_settings(current_user_id):
    data = request.get_json()
    user = User.query.get(current_user_id)
    
    if not user:
        return jsonify({'success': False, 'message': 'User not found', 'data': {}}), 404
        
    if 'name' in data and data['name'].strip():
        user.name = data['name'].strip()
        
    if 'password' in data and data['password'].strip():
        user.password_hash = generate_password_hash(data['password'])
        
    db.session.commit()
    
    return jsonify({
        'success': True,
        'message': 'Settings updated successfully',
        'data': user.to_dict()
    }), 200
