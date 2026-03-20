from flask import Blueprint, jsonify
from models.activity_model import Activity
from utils.helpers import token_required
from services.suggestion_engine import generate_suggestions

suggestion_bp = Blueprint('suggestion', __name__)

@suggestion_bp.route('', methods=['GET'])
@token_required
def get_suggestions(current_user_id):
    recent_activities = Activity.query.filter_by(user_id=current_user_id).order_by(Activity.date.desc()).limit(50).all()
    suggestions = generate_suggestions(recent_activities, current_user_id)
    
    return jsonify({
        'success': True,
        'message': 'Suggestions generated successfully',
        'data': suggestions
    }), 200
