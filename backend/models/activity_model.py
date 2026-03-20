from database import db
from datetime import datetime

class Activity(db.Model):
    __tablename__ = 'activities'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    category = db.Column(db.String(50), nullable=False) # e.g., 'personal', 'household'
    activity_type = db.Column(db.String(100), nullable=False) # e.g., 'car', 'electricity', etc.
    value = db.Column(db.Float, nullable=False)
    unit = db.Column(db.String(20), nullable=False)
    carbon_emission = db.Column(db.Float, nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "category": self.category,
            "activity_type": self.activity_type,
            "value": self.value,
            "unit": self.unit,
            "carbon_emission": self.carbon_emission,
            "date": self.date.isoformat()
        }
