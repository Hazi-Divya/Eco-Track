import smtplib
from functools import wraps
from flask import request, jsonify
from utils.jwt_handler import decode_jwt

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        if 'Authorization' in request.headers:
            parts = request.headers['Authorization'].split()
            if len(parts) == 2 and parts[0] == 'Bearer':
                token = parts[1]
                
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
            
        is_valid, data = decode_jwt(token)
        if not is_valid:
            return jsonify({'message': 'Token is invalid or expired!'}), 401
            
        return f(current_user_id=data['user_id'], *args, **kwargs)
        
    return decorated
