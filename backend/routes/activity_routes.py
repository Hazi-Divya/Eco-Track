from flask import Blueprint, request, jsonify
from database import db
from models.activity_model import Activity
from models.emission_model import EcoScore
from utils.helpers import token_required
from services.carbon_calculator import calculate_emission
from datetime import datetime

activity_bp = Blueprint('activity', __name__)

@activity_bp.route('/add', methods=['POST'])
@token_required
def add_activity(current_user_id):
    data = request.get_json()
    
    if not all(k in data for k in ("category", "activity_type", "value", "unit")):
        return jsonify({'success': False, 'message': 'Missing required fields', 'data': {}}), 400
        
    activity_type = data['activity_type']
    value = float(data['value'])
    
    emission = calculate_emission(activity_type, value)
    
    new_activity = Activity(
        user_id=current_user_id,
        category=data['category'],
        activity_type=activity_type,
        value=value,
        unit=data['unit'],
        carbon_emission=emission
    )
    
    db.session.add(new_activity)
    
    # Update EcoScore
    score = EcoScore.query.filter_by(user_id=current_user_id).first()
    if score:
        score.total_emission += emission
        score.eco_score = max(0, int(100 - (score.total_emission / 10))) 
        if score.eco_score > 80:
            score.level = 'Eco Warrior'
        elif score.eco_score > 50:
            score.level = 'Earth Friend'
        else:
            score.level = 'Beginner'
            
    db.session.commit()
    
    return jsonify({
        'success': True,
        'message': 'Activity logged successfully!',
        'data': new_activity.to_dict()
    }), 201

@activity_bp.route('/list', methods=['GET'])
@token_required
def list_activities(current_user_id):
    activities = Activity.query.filter_by(user_id=current_user_id).order_by(Activity.date.desc()).all()
    return jsonify({
        'success': True, 
        'message': 'Activities retrieved', 
        'data': [act.to_dict() for act in activities]
    }), 200

@activity_bp.route('/<int:activity_id>', methods=['DELETE'])
@token_required
def delete_activity(current_user_id, activity_id):
    activity = Activity.query.filter_by(id=activity_id, user_id=current_user_id).first()
    
    if not activity:
        return jsonify({'success': False, 'message': 'Activity not found', 'data': {}}), 404
        
    # Reverse EcoScore update
    score = EcoScore.query.filter_by(user_id=current_user_id).first()
    if score:
        score.total_emission = max(0.0, score.total_emission - activity.carbon_emission)
        score.eco_score = max(0, int(100 - (score.total_emission / 10)))
        
    db.session.delete(activity)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Activity deleted successfully', 'data': {}}), 200
