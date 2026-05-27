import os
from dotenv import load_dotenv
load_dotenv()
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from database import db
from routes.auth import auth_bp
from routes.diary import diary_bp
from routes.chat import chat_bp
from routes.analytics import analytics_bp

def create_app():
    app = Flask(__name__)

    # ── Config from environment (falls back to safe defaults for dev) ──
    app.config['SECRET_KEY'] = os.environ.get(
        'SECRET_KEY', 'change-me-in-production-at-least-32-chars!!')
    app.config['JWT_SECRET_KEY'] = os.environ.get(
        'JWT_SECRET_KEY', 'change-jwt-in-production-at-least-32-chars!')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get(
        'DATABASE_URL', 'sqlite:///calmpulse.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = False

    # ── CORS: allow localhost in dev, real domain in prod ──
    allowed_origins = os.environ.get(
        'CORS_ORIGINS', 'http://localhost:3000').split(',')
    CORS(app, origins=allowed_origins, supports_credentials=True)

    JWTManager(app)
    db.init_app(app)

    app.register_blueprint(auth_bp,      url_prefix='/api/auth')
    app.register_blueprint(diary_bp,     url_prefix='/api/diary')
    app.register_blueprint(chat_bp,      url_prefix='/api/chat')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')

    # ── Global error handlers ──
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({'error': 'Resource not found'}), 404

    @app.errorhandler(405)
    def method_not_allowed(e):
        return jsonify({'error': 'Method not allowed'}), 405

    @app.errorhandler(500)
    def server_error(e):
        return jsonify({'error': 'Internal server error'}), 500

    @app.errorhandler(422)
    def unprocessable(e):
        return jsonify({'error': 'Unprocessable request'}), 422

    with app.app_context():
        db.create_all()

    return app

if __name__ == '__main__':
    app = create_app()
    # debug=False always; use FLASK_DEBUG=1 env var during development
    debug = os.environ.get('FLASK_DEBUG', '0') == '1'
    port  = int(os.environ.get('PORT', 5000))
    app.run(debug=debug, host='0.0.0.0', port=port)
