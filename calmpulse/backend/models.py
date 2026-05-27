from database import db
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
import json

class User(db.Model):
    __tablename__ = 'users'
    id           = db.Column(db.Integer, primary_key=True)
    username     = db.Column(db.String(80),  unique=True, nullable=False, index=True)
    email        = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash= db.Column(db.String(256), nullable=False)
    created_at   = db.Column(db.DateTime, default=datetime.utcnow)
    memory_enabled       = db.Column(db.Boolean, default=True)
    care_connect_enabled = db.Column(db.Boolean, default=False)
    trusted_contact_name = db.Column(db.String(120), default='')
    trusted_contact_info = db.Column(db.String(200), default='')

    entries     = db.relationship('DiaryEntry', backref='user', lazy=True, cascade='all, delete-orphan')
    chat_memories = db.relationship('ChatMemory', backref='user', lazy=True, cascade='all, delete-orphan')

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'memory_enabled': self.memory_enabled,
            'care_connect_enabled': self.care_connect_enabled,
            'trusted_contact_name': self.trusted_contact_name,
            'created_at': self.created_at.isoformat()
        }


class DiaryEntry(db.Model):
    __tablename__ = 'diary_entries'
    __table_args__ = (
        db.Index('ix_diary_user_created', 'user_id', 'created_at'),
    )
    id            = db.Column(db.Integer, primary_key=True)
    user_id       = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    content       = db.Column(db.Text, nullable=False)
    mood          = db.Column(db.String(60),  default='')
    anxiety_level = db.Column(db.Integer, default=5)
    energy_level  = db.Column(db.Integer, default=5)
    sleep_quality = db.Column(db.Integer, default=5)
    tags          = db.Column(db.Text, default='[]')
    emotion_label = db.Column(db.String(40), default='neutral')
    severity      = db.Column(db.String(40), default='stable')
    created_at    = db.Column(db.DateTime, default=datetime.utcnow, index=True)

    def get_tags(self):
        try:
            return json.loads(self.tags)
        except Exception:
            return []

    def set_tags(self, tags_list):
        self.tags = json.dumps(tags_list)

    def to_dict(self):
        return {
            'id': self.id,
            'content': self.content,
            'mood': self.mood,
            'anxiety_level': self.anxiety_level,
            'energy_level': self.energy_level,
            'sleep_quality': self.sleep_quality,
            'tags': self.get_tags(),
            'emotion_label': self.emotion_label,
            'severity': self.severity,
            'created_at': self.created_at.isoformat()
        }


class ChatMemory(db.Model):
    __tablename__ = 'chat_memories'
    __table_args__ = (
        db.Index('ix_chat_user_created', 'user_id', 'created_at'),
    )
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    role       = db.Column(db.String(10), nullable=False)
    content    = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'role': self.role,
            'content': self.content,
            'created_at': self.created_at.isoformat()
        }
