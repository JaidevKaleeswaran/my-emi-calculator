# EMI Calculator - Advanced Web Application

A comprehensive EMI (Equated Monthly Installment) calculator with advanced features including amortization schedules, prepayment analysis, and loan comparison tools.

## Features

- **EMI Calculator**: Calculate monthly EMI with instant results and visual breakdown
- **Amortization Schedule**: Detailed month-by-month payment schedule with export to CSV
- **Prepayment Analysis**: Analyze the impact of prepayments on your loan
- **Loan Comparison**: Compare multiple loan scenarios side-by-side
- **Interactive Charts**: Beautiful visualizations using Chart.js
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **Python 3.8+**: Core backend language
- **Uvicorn**: ASGI server for FastAPI

### Frontend
- **React**: Modern JavaScript library for UI
- **React Router**: Client-side routing
- **Chart.js**: Data visualization
- **Axios**: HTTP client for API calls
- **CSS3**: Modern styling with gradients and animations

## Project Structure

```
my-emi-calculator/
├── backend/
│   ├── main.py              # FastAPI application with all endpoints
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html       # HTML template
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Main pages (Calculator, Amortization, etc.)
│   │   ├── services/        # API service layer
│   │   ├── App.js           # Main app with routing
│   │   └── index.js         # Entry point
│   └── package.json         # Node dependencies
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the FastAPI server:
```bash
python main.py
```

The backend API will be available at `http://localhost:8000`

You can access the interactive API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### POST /calculate-emi
Calculate basic EMI details.

**Request Body:**
```json
{
  "principal": 500000,
  "rate": 8.5,
  "tenure": 240
}
```

**Response:**
```json
{
  "emi": 3940.15,
  "total_payment": 945636.00,
  "total_interest": 445636.00,
  "principal": 500000,
  "rate": 8.5,
  "tenure": 240
}
```

### POST /amortization-schedule
Generate detailed month-by-month payment schedule.

### POST /prepayment-analysis
Analyze the impact of prepayments on loan tenure and interest.

### POST /compare-loans
Compare multiple loan scenarios.

For detailed API documentation, visit `http://localhost:8000/docs` after starting the backend server.

## Usage

### Calculating EMI
1. Navigate to the home page
2. Enter loan amount, interest rate, and tenure
3. View instant EMI calculation with visual breakdown
4. Click "View Detailed Schedule" to see the amortization schedule

### Viewing Amortization Schedule
1. Navigate to the Amortization page
2. Enter loan details or use values from the calculator
3. View month-by-month breakdown
4. Toggle between monthly and yearly views
5. Export schedule to CSV

### Analyzing Prepayment
1. Navigate to the Prepayment page
2. Enter original loan details
3. Configure prepayment amount, frequency, and start month
4. View savings summary and revised schedule

### Comparing Loans
1. Navigate to the Compare page
2. Add 2-4 loan scenarios
3. Click "Compare Loans"
4. View side-by-side comparison with visual charts
5. See the recommended best option

## Features in Detail

### Real-time Calculation
The calculator updates results in real-time as you type, providing instant feedback.

### Visual Analytics
- Pie charts showing principal vs interest breakdown
- Line charts showing payment trends over time
- Bar charts for loan comparisons

### Export Functionality
Export amortization schedules to CSV for use in spreadsheet applications.

### Responsive Design
Optimized for all screen sizes with mobile-first approach.

### Print-Friendly
Amortization schedules are print-friendly for easy documentation.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

