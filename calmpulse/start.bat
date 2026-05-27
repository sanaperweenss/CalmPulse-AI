@echo off
echo CalmPulse AI - Windows Start

echo Setting up Python backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
start /B python app.py

cd ..

echo Setting up React frontend...
cd frontend
npm install
npm start
