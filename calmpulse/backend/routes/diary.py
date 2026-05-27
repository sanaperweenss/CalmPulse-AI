from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models import DiaryEntry
from ml_engine import classify_emotion, predict_severity
import json

diary_bp = Blueprint('diary', __name__)

@diary_bp.route('/', methods=['GET'])
@jwt_required()
def get_entries():
    user_id = int(get_jwt_identity())
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 20, type=int)
    search = request.args.get('search', '')

    query = DiaryEntry.query.filter_by(user_id=user_id)
    if search:
        query = query.filter(DiaryEntry.content.ilike(f'%{search}%'))
    query = query.order_by(DiaryEntry.created_at.desc())
    entries = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'entries': [e.to_dict() for e in entries.items],
        'total': entries.total,
        'pages': entries.pages,
        'current_page': page
    }), 200

@diary_bp.route('/', methods=['POST'])
@jwt_required()
def create_entry():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    if not data or not data.get('content'):
        return jsonify({'error': 'Content is required'}), 400

    emotion = classify_emotion(data['content'])
    severity = predict_severity(emotion, data.get('anxiety_level', 5), data.get('energy_level', 5))

    entry = DiaryEntry(
        user_id=user_id,
        content=data['content'],
        mood=data.get('mood', ''),
        anxiety_level=data.get('anxiety_level', 5),
        energy_level=data.get('energy_level', 5),
        sleep_quality=data.get('sleep_quality', 5),
        emotion_label=emotion,
        severity=severity
    )
    entry.set_tags(data.get('tags', []))
    db.session.add(entry)
    db.session.commit()
    return jsonify({'entry': entry.to_dict()}), 201

@diary_bp.route('/<int:entry_id>', methods=['PUT'])
@jwt_required()
def update_entry(entry_id):
    user_id = int(get_jwt_identity())
    entry = DiaryEntry.query.filter_by(id=entry_id, user_id=user_id).first_or_404()
    data = request.get_json()
    if 'content' in data:
        entry.content = data['content']
        entry.emotion_label = classify_emotion(data['content'])
        entry.severity = predict_severity(entry.emotion_label, entry.anxiety_level, entry.energy_level)
    for field in ('mood', 'anxiety_level', 'energy_level', 'sleep_quality'):
        if field in data:
            setattr(entry, field, data[field])
    if 'tags' in data:
        entry.set_tags(data['tags'])
    db.session.commit()
    return jsonify({'entry': entry.to_dict()}), 200

@diary_bp.route('/<int:entry_id>', methods=['DELETE'])
@jwt_required()
def delete_entry(entry_id):
    user_id = int(get_jwt_identity())
    entry = DiaryEntry.query.filter_by(id=entry_id, user_id=user_id).first_or_404()
    db.session.delete(entry)
    db.session.commit()
    return jsonify({'message': 'Entry deleted'}), 200
