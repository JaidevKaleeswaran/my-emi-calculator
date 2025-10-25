# Quick Start Guide

Get your EMI Calculator up and running in minutes!

## Option 1: Start Everything at Once (Recommended)

```bash
./start-all.sh
```

This will:
- Set up and start the backend server on http://localhost:8000
- Set up and start the frontend on http://localhost:3000
- Automatically open your browser to the application

## Option 2: Start Backend and Frontend Separately

### Terminal 1 - Start Backend
```bash
./start-backend.sh
```

### Terminal 2 - Start Frontend
```bash
./start-frontend.sh
```

## Option 3: Manual Setup

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## First Time Usage

1. Open http://localhost:3000 in your browser
2. The Calculator page will load with default values
3. Adjust the loan amount, interest rate, and tenure
4. View instant EMI calculation results
5. Explore other pages using the navigation menu:
   - **Amortization**: See detailed payment schedule
   - **Prepayment**: Analyze prepayment scenarios
   - **Compare**: Compare multiple loan options

## Common Issues

### Backend Installation Errors

**Error: `ModuleNotFoundError: No module named 'fastapi'`**
**Error: `TypeError: ForwardRef._evaluate() missing 1 required keyword-only argument`**

These errors indicate dependency or Python version issues. Run the fix script:

```bash
./fix-backend.sh
```

Or manually fix:
```bash
cd backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install --upgrade -r requirements.txt
python main.py
```

**Note:** This project requires Python 3.8-3.11. Check your version:
```bash
python3 --version
```

### Port Already in Use

If port 8000 or 3000 is already in use:

**Backend (change port 8000):**
Edit `backend/main.py` line at the bottom:
```python
uvicorn.run(app, host="0.0.0.0", port=8001)  # Changed from 8000
```
Also update `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8001';
```

**Frontend (change port 3000):**
When prompted "Would you like to run the app on another port instead?", type `y`

### Python/Node Not Found

Make sure you have:
- Python 3.8+ installed: `python3 --version`
- Node.js 14+ installed: `node --version`

### CORS Errors

The backend is configured to allow CORS from `http://localhost:3000`. If you change ports, update the CORS configuration in `backend/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:YOUR_PORT"],
    ...
)
```

## Stopping the Application

If you used `start-all.sh`:
- Press `Ctrl+C` in the terminal

If running separately:
- Press `Ctrl+C` in each terminal window

## Next Steps

- Check out the [README.md](README.md) for detailed documentation
- Explore the API documentation at http://localhost:8000/docs
- Try different loan scenarios
- Export amortization schedules to CSV
- Compare multiple loans to find the best option

## Features to Try

1. **Real-time Calculation**: Type in the calculator and see instant results
2. **Visual Analytics**: Check out the pie charts and line graphs
3. **Prepayment Impact**: See how extra payments can save you money
4. **Loan Comparison**: Compare up to 4 different loan options
5. **Export Data**: Download amortization schedules as CSV files

Enjoy using your EMI Calculator!

