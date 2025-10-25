#!/bin/bash

echo "Starting EMI Calculator Application..."
echo "=================================="

# Start backend in background
echo "Starting Backend..."
cd backend

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

source venv/bin/activate
pip install --upgrade pip > /dev/null 2>&1
pip install --upgrade -r requirements.txt > /dev/null 2>&1

python main.py &
BACKEND_PID=$!
echo "Backend started (PID: $BACKEND_PID) on http://localhost:8000"

cd ..

# Wait for backend to start
sleep 3

# Start frontend
echo "Starting Frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

npm start &
FRONTEND_PID=$!
echo "Frontend started (PID: $FRONTEND_PID) on http://localhost:3000"

cd ..

echo ""
echo "=================================="
echo "EMI Calculator is running!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8000"
echo "API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "=================================="

# Wait for Ctrl+C
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait

