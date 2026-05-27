from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models import User, ChatMemory, DiaryEntry
from ml_engine import generate_ai_response

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/messages', methods=['GET'])
@jwt_required()
def get_messages():
    user_id = int(get_jwt_identity())
    messages = ChatMemory.query.filter_by(user_id=user_id).order_by(ChatMemory.created_at.asc()).limit(50).all()
    return jsonify({'messages': [m.to_dict() for m in messages]}), 200

@chat_bp.route('/send', methods=['POST'])
@jwt_required()
def send_message():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    if not data or not data.get('message'):
        return jsonify({'error': 'Message is required'}), 400

    user = User.query.get_or_404(user_id)
    message = data['message'].strip()

    user_msg = ChatMemory(user_id=user_id, role='user', content=message)
    db.session.add(user_msg)

    recent_entries = [e.to_dict() for e in
        DiaryEntry.query.filter_by(user_id=user_id)
        .order_by(DiaryEntry.created_at.desc()).limit(5).all()]

    chat_history = [m.to_dict() for m in
        ChatMemory.query.filter_by(user_id=user_id)
        .order_by(ChatMemory.created_at.desc()).limit(10).all()]

    ai_response = generate_ai_response(message, recent_entries, chat_history)

    if user.memory_enabled:
        ai_msg = ChatMemory(user_id=user_id, role='assistant', content=ai_response)
        db.session.add(ai_msg)

    db.session.commit()
    return jsonify({'response': ai_response}), 200

@chat_bp.route('/clear', methods=['DELETE'])
@jwt_required()
def clear_memory():
    user_id = int(get_jwt_identity())
    ChatMemory.query.filter_by(user_id=user_id).delete()
    db.session.commit()
    return jsonify({'message': 'Memory cleared'}), 200
