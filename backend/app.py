from flask import Flask, jsonify
from flask_cors import CORS
from database import db
from config import Config

# Import blueprints
from routes.auth_routes import auth_bp
from routes.activity_routes import activity_bp
from routes.analytics_routes import analytics_bp
from routes.suggestion_routes import suggestion_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    
    # Allow credentials and specific origins if needed, here we allow all for dev
    CORS(app, supports_credentials=True)
    
    db.init_app(app)
    
    from routes.settings_routes import settings_bp
    
    # Register Blueprints matching user requested endpoints
    app.register_blueprint(auth_bp, url_prefix='/api') # /api/register, /api/login, /api/profile
    app.register_blueprint(activity_bp, url_prefix='/api/activity')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')
    app.register_blueprint(suggestion_bp, url_prefix='/api/suggestions')
    app.register_blueprint(settings_bp, url_prefix='/api/settings')
    
    @app.route('/api', methods=['GET'])
    def health_check():
        return jsonify({"success": True, "message": "Sustainable Tracker API running"}), 200

    # Ensure models are imported before creating tables
    import models.user_model
    import models.activity_model
    import models.emission_model

    # Initialize Database
    with app.app_context():
        db.create_all()
        
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
