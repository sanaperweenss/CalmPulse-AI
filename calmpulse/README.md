# CalmPulse AI

An AI-assisted emotional wellness companion with a dreamy retro pixel-art interface.

## Quick Start

### Option A: Automated (recommended)
```bash
chmod +x start.sh
./start.sh
```

### Option B: Manual

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

**Frontend** (new terminal):
```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000

## Tech Stack
- **Frontend**: React 18, Recharts, React Router v6
- **Backend**: Flask, SQLAlchemy, Flask-JWT-Extended
- **Database**: SQLite
- **ML/NLP**: Rule-based emotion classification + severity prediction
- **Auth**: JWT tokens

## Features
- Emotional diary with mood/anxiety/sleep tracking
- Context-aware AI chatbot (PulseBot)
- ML emotion classification & severity prediction
- Analytics dashboard with trend charts
- Calm toolkit with 8 wellness exercises
- Privacy controls & CareConnect

## Ethical Statement
CalmPulse AI is an emotional wellness support tool.
It is NOT a replacement for professional mental health care.
