from flask import Blueprint, jsonify
from database import db
from models.activity_model import Activity
from models.emission_model import EcoScore
from utils.helpers import token_required
from sqlalchemy import func
from datetime import datetime, timedelta

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/summary', methods=['GET'])
@token_required
def get_summary(current_user_id):
    score = EcoScore.query.filter_by(user_id=current_user_id).first()
    
    # Personal vs Household emissions
    personal = db.session.query(func.sum(Activity.carbon_emission)).filter(
        Activity.user_id == current_user_id, Activity.category == "Personal"
    ).scalar() or 0.0
    
    household = db.session.query(func.sum(Activity.carbon_emission)).filter(
        Activity.user_id == current_user_id, Activity.category == "Household"
    ).scalar() or 0.0

    data = {
        'eco_score': score.eco_score if score else 100,
        'level': score.level if score else 'Beginner',
        'total_emission': score.total_emission if score else 0.0,
        'personal_emission': round(personal, 2),
        'household_emission': round(household, 2)
    }

    return jsonify({
        'success': True,
        'message': 'Analytics summary retrieved',
        'data': data
    }), 200

@analytics_bp.route('/monthly', methods=['GET'])
@token_required
def monthly_analytics(current_user_id):
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    
    activities = Activity.query.filter(
        Activity.user_id == current_user_id,
        Activity.date >= thirty_days_ago
    ).all()
    
    # Process in python for compatibility across any SQL dialect
    daily_emissions = {}
    for act in activities:
        day_str = act.date.date().isoformat()
        daily_emissions[day_str] = daily_emissions.get(day_str, 0) + act.carbon_emission
        
    data = [{"date": k, "emission": round(v, 2)} for k, v in sorted(daily_emissions.items())]
    
    return jsonify({
        'success': True,
        'message': 'Monthly analytics retrieved',
        'data': data
    }), 200
    
@analytics_bp.route('/daily', methods=['GET'])
@token_required
def daily_analytics(current_user_id):
    today = datetime.utcnow().date()
    # Filter in Python to avoid dialect-specific Date casting issues
    activities = Activity.query.filter_by(user_id=current_user_id).all()
    
    total = sum([a.carbon_emission for a in activities if a.date.date() == today])
    
    return jsonify({
        'success': True,
        'message': 'Daily analytics retrieved',
        'data': {"date": today.isoformat(), "emission": round(total, 2)}
    }), 200
