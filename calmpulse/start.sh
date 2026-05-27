#!/bin/bash
set -e

echo "✦ Starting CalmPulse AI ✦"

# Backend
echo "→ Setting up Python backend..."
cd backend
python3 -m venv venv 2>/dev/null || true
source venv/bin/activate
pip install -r requirements.txt -q
python app.py &
BACKEND_PID=$!
echo "  Backend running (PID $BACKEND_PID)"

cd ..

# Frontend
echo "→ Setting up React frontend..."
cd frontend
npm install --silent
npm start &
FRONTEND_PID=$!

echo ""
echo "✦ CalmPulse AI is starting!"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers."

trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
