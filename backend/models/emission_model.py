from database import db

class EcoScore(db.Model):
    __tablename__ = 'eco_scores'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, unique=True)
    total_emission = db.Column(db.Float, default=0.0)
    eco_score = db.Column(db.Integer, default=100)
    level = db.Column(db.String(50), default='Beginner')

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "total_emission": self.total_emission,
            "eco_score": self.eco_score,
            "level": self.level
        }
