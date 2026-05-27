from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import DiaryEntry
from ml_engine import get_pattern_insights
from datetime import datetime, timedelta
from collections import Counter
import json

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/trends', methods=['GET'])
@jwt_required()
def get_trends():
    user_id = int(get_jwt_identity())
    days = 7
    cutoff = datetime.utcnow() - timedelta(days=days)
    entries = DiaryEntry.query.filter(
        DiaryEntry.user_id == user_id,
        DiaryEntry.created_at >= cutoff
    ).order_by(DiaryEntry.created_at.asc()).all()

    trend_data = []
    for i in range(days):
        day = cutoff + timedelta(days=i)
        day_entries = [e for e in entries if e.created_at.date() == day.date()]
        if day_entries:
            avg_mood = sum(10 - e.anxiety_level for e in day_entries) / len(day_entries)
            avg_anx = sum(e.anxiety_level for e in day_entries) / len(day_entries)
            avg_sleep = sum(e.sleep_quality for e in day_entries) / len(day_entries)
            avg_energy = sum(e.energy_level for e in day_entries) / len(day_entries)
        else:
            avg_mood = avg_anx = avg_sleep = avg_energy = 0
        trend_data.append({
            'date': day.strftime('%b %d'),
            'day': day.strftime('%a'),
            'mood': round(avg_mood, 1),
            'anxiety': round(avg_anx, 1),
            'sleep': round(avg_sleep, 1),
            'energy': round(avg_energy, 1)
        })

    return jsonify({'trends': trend_data}), 200

@analytics_bp.route('/summary', methods=['GET'])
@jwt_required()
def get_summary():
    user_id = int(get_jwt_identity())
    entries = DiaryEntry.query.filter_by(user_id=user_id).order_by(DiaryEntry.created_at.desc()).limit(30).all()
    entries_dicts = [e.to_dict() for e in entries]

    emotion_counts = Counter(e.emotion_label for e in entries)
    severity_counts = Counter(e.severity for e in entries)

    all_tags = []
    for e in entries:
        all_tags.extend(e.get_tags())
    tag_counts = Counter(all_tags)

    patterns = get_pattern_insights(entries_dicts)

    return jsonify({
        'total_entries': len(entries),
        'emotion_distribution': dict(emotion_counts),
        'severity_distribution': dict(severity_counts),
        'top_tags': dict(tag_counts.most_common(6)),
        'patterns': patterns
    }), 200
