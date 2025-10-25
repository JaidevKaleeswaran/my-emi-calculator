from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timedelta
from dateutil.relativedelta import relativedelta

app = FastAPI(title="EMI Calculator API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class EMIRequest(BaseModel):
    principal: float = Field(..., gt=0, description="Loan amount")
    rate: float = Field(..., gt=0, le=100, description="Annual interest rate (%)")
    tenure: int = Field(..., gt=0, description="Loan tenure in months")

class EMIResponse(BaseModel):
    emi: float
    total_payment: float
    total_interest: float
    principal: float
    rate: float
    tenure: int

class AmortizationRequest(BaseModel):
    principal: float = Field(..., gt=0)
    rate: float = Field(..., gt=0, le=100)
    tenure: int = Field(..., gt=0)
    start_date: Optional[str] = None

class AmortizationRow(BaseModel):
    month: int
    date: str
    emi: float
    principal_paid: float
    interest_paid: float
    outstanding_balance: float

class AmortizationResponse(BaseModel):
    emi: float
    total_payment: float
    total_interest: float
    schedule: List[AmortizationRow]

class PrepaymentRequest(BaseModel):
    principal: float = Field(..., gt=0)
    rate: float = Field(..., gt=0, le=100)
    tenure: int = Field(..., gt=0)
    prepayment_amount: float = Field(..., gt=0)
    prepayment_frequency: str = Field(..., description="monthly, quarterly, yearly, or one-time")
    prepayment_start_month: int = Field(default=1, gt=0)

class LoanScenario(BaseModel):
    without_prepayment: dict
    with_prepayment: dict
    savings: dict

class PrepaymentResponse(BaseModel):
    original_loan: dict
    revised_loan: dict
    interest_saved: float
    tenure_reduced_months: int
    revised_schedule: List[AmortizationRow]

class LoanConfig(BaseModel):
    name: str
    principal: float = Field(..., gt=0)
    rate: float = Field(..., gt=0, le=100)
    tenure: int = Field(..., gt=0)

class CompareLoansRequest(BaseModel):
    loans: List[LoanConfig]

class LoanComparison(BaseModel):
    name: str
    principal: float
    rate: float
    tenure: int
    emi: float
    total_payment: float
    total_interest: float

class CompareLoansResponse(BaseModel):
    comparisons: List[LoanComparison]
    best_option: str

# Helper functions
def calculate_emi(principal: float, rate: float, tenure: int) -> float:
    """Calculate EMI using the standard formula"""
    monthly_rate = rate / (12 * 100)
    if monthly_rate == 0:
        return principal / tenure
    
    emi = principal * monthly_rate * (1 + monthly_rate) ** tenure / ((1 + monthly_rate) ** tenure - 1)
    return round(emi, 2)

def generate_amortization_schedule(principal: float, rate: float, tenure: int, start_date: Optional[str] = None) -> List[AmortizationRow]:
    """Generate month-by-month amortization schedule"""
    if start_date:
        current_date = datetime.strptime(start_date, "%Y-%m-%d")
    else:
        current_date = datetime.now()
    
    emi = calculate_emi(principal, rate, tenure)
    monthly_rate = rate / (12 * 100)
    outstanding = principal
    schedule = []
    
    for month in range(1, tenure + 1):
        interest_paid = outstanding * monthly_rate
        principal_paid = emi - interest_paid
        outstanding = max(0, outstanding - principal_paid)
        
        schedule.append(AmortizationRow(
            month=month,
            date=current_date.strftime("%Y-%m-%d"),
            emi=round(emi, 2),
            principal_paid=round(principal_paid, 2),
            interest_paid=round(interest_paid, 2),
            outstanding_balance=round(outstanding, 2)
        ))
        
        current_date += relativedelta(months=1)
    
    return schedule

# API Endpoints
@app.get("/")
def read_root():
    return {"message": "EMI Calculator API", "version": "1.0"}

@app.post("/calculate-emi", response_model=EMIResponse)
def calculate_emi_endpoint(request: EMIRequest):
    """Calculate basic EMI"""
    emi = calculate_emi(request.principal, request.rate, request.tenure)
    total_payment = emi * request.tenure
    total_interest = total_payment - request.principal
    
    return EMIResponse(
        emi=emi,
        total_payment=round(total_payment, 2),
        total_interest=round(total_interest, 2),
        principal=request.principal,
        rate=request.rate,
        tenure=request.tenure
    )

@app.post("/amortization-schedule", response_model=AmortizationResponse)
def amortization_schedule_endpoint(request: AmortizationRequest):
    """Generate detailed amortization schedule"""
    emi = calculate_emi(request.principal, request.rate, request.tenure)
    schedule = generate_amortization_schedule(
        request.principal, 
        request.rate, 
        request.tenure, 
        request.start_date
    )
    
    total_payment = emi * request.tenure
    total_interest = total_payment - request.principal
    
    return AmortizationResponse(
        emi=emi,
        total_payment=round(total_payment, 2),
        total_interest=round(total_interest, 2),
        schedule=schedule
    )

@app.post("/prepayment-analysis", response_model=PrepaymentResponse)
def prepayment_analysis_endpoint(request: PrepaymentRequest):
    """Analyze impact of prepayments"""
    # Calculate original loan details
    original_emi = calculate_emi(request.principal, request.rate, request.tenure)
    original_total = original_emi * request.tenure
    original_interest = original_total - request.principal
    
    # Calculate revised loan with prepayments
    monthly_rate = request.rate / (12 * 100)
    outstanding = request.principal
    revised_schedule = []
    month = 1
    current_date = datetime.now()
    total_prepayment = 0
    
    while outstanding > 0 and month <= request.tenure * 2:  # Safety limit
        interest_paid = outstanding * monthly_rate
        principal_paid = original_emi - interest_paid
        
        # Apply prepayment logic
        prepayment = 0
        if month >= request.prepayment_start_month:
            if request.prepayment_frequency == "monthly":
                prepayment = request.prepayment_amount
            elif request.prepayment_frequency == "quarterly" and (month - request.prepayment_start_month) % 3 == 0:
                prepayment = request.prepayment_amount
            elif request.prepayment_frequency == "yearly" and (month - request.prepayment_start_month) % 12 == 0:
                prepayment = request.prepayment_amount
            elif request.prepayment_frequency == "one-time" and month == request.prepayment_start_month:
                prepayment = request.prepayment_amount
        
        total_prepayment += prepayment
        outstanding = outstanding - principal_paid - prepayment
        
        if outstanding < 0:
            principal_paid += outstanding
            outstanding = 0
        
        revised_schedule.append(AmortizationRow(
            month=month,
            date=current_date.strftime("%Y-%m-%d"),
            emi=round(original_emi, 2),
            principal_paid=round(principal_paid + prepayment, 2),
            interest_paid=round(interest_paid, 2),
            outstanding_balance=round(outstanding, 2)
        ))
        
        if outstanding <= 0:
            break
        
        month += 1
        current_date += relativedelta(months=1)
    
    revised_tenure = len(revised_schedule)
    revised_total = sum(row.emi for row in revised_schedule) + total_prepayment
    revised_interest = revised_total - request.principal
    interest_saved = original_interest - revised_interest
    tenure_reduced = request.tenure - revised_tenure
    
    return PrepaymentResponse(
        original_loan={
            "emi": original_emi,
            "tenure": request.tenure,
            "total_payment": round(original_total, 2),
            "total_interest": round(original_interest, 2)
        },
        revised_loan={
            "emi": original_emi,
            "tenure": revised_tenure,
            "total_payment": round(revised_total, 2),
            "total_interest": round(revised_interest, 2),
            "total_prepayment": round(total_prepayment, 2)
        },
        interest_saved=round(interest_saved, 2),
        tenure_reduced_months=tenure_reduced,
        revised_schedule=revised_schedule
    )

@app.post("/compare-loans", response_model=CompareLoansResponse)
def compare_loans_endpoint(request: CompareLoansRequest):
    """Compare multiple loan scenarios"""
    comparisons = []
    best_loan = None
    min_total_payment = float('inf')
    
    for loan in request.loans:
        emi = calculate_emi(loan.principal, loan.rate, loan.tenure)
        total_payment = emi * loan.tenure
        total_interest = total_payment - loan.principal
        
        comparison = LoanComparison(
            name=loan.name,
            principal=loan.principal,
            rate=loan.rate,
            tenure=loan.tenure,
            emi=emi,
            total_payment=round(total_payment, 2),
            total_interest=round(total_interest, 2)
        )
        comparisons.append(comparison)
        
        if total_payment < min_total_payment:
            min_total_payment = total_payment
            best_loan = loan.name
    
    return CompareLoansResponse(
        comparisons=comparisons,
        best_option=best_loan or "N/A"
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

