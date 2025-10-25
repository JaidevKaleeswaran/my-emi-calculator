# EMI Calculator - Features Guide

## 🏠 Page 1: EMI Calculator (Home)

**URL:** `/` or `http://localhost:3000`

### What You'll See:
- A clean input form on the left side
- Real-time results display on the right side
- A colorful pie chart showing principal vs interest breakdown

### Inputs:
1. **Loan Amount (₹)** - The principal amount you want to borrow
   - Example: 500000 (5 lakhs)
   
2. **Interest Rate (% per annum)** - Annual interest rate
   - Example: 8.5
   
3. **Loan Tenure (months)** - How long you'll take to repay
   - Example: 240 (20 years)

### What It Shows:
- **Monthly EMI** - Your monthly payment amount (highlighted in purple)
- **Principal Amount** - The original loan amount
- **Total Interest** - Total interest you'll pay (in red)
- **Total Payment** - Principal + Interest
- **Pie Chart** - Visual breakdown of principal (green) vs interest (red)

### Key Features:
✨ **Real-time Calculation**: Results update as you type
✨ **Session Storage**: Values are saved when you navigate to other pages
✨ **Quick Navigation**: "View Detailed Schedule" button takes you to Amortization page

---

## 📊 Page 2: Amortization Schedule

**URL:** `/amortization` or `http://localhost:3000/amortization`

### What You'll See:
- Input form (auto-filled if coming from Calculator)
- Summary cards showing total EMI, payment, and interest
- Interactive line chart showing payment trends
- Comprehensive table with month-by-month breakdown

### The Table Shows:
- **Month** - Payment number (1, 2, 3...)
- **Date** - Payment date
- **EMI** - Monthly payment
- **Principal Paid** - How much goes toward principal (green)
- **Interest Paid** - How much goes toward interest (red)
- **Outstanding Balance** - Remaining loan amount

### Controls:
- **Monthly/Yearly Toggle** - Switch between views
  - Monthly: Shows every single month
  - Yearly: Aggregates data by year
  
- **Export to CSV** - Download the schedule
  - Opens in Excel/Google Sheets
  - Perfect for record keeping

### The Chart:
- Three lines showing:
  - **Principal Paid** (green/teal area)
  - **Interest Paid** (red area)
  - **Outstanding Balance** (blue line)
- Hover over any point to see exact values
- Notice how principal increases and interest decreases over time!

---

## 💰 Page 3: Prepayment Analysis

**URL:** `/prepayment` or `http://localhost:3000/prepayment`

### What You'll See:
- Two input sections
- Side-by-side comparison cards
- Savings summary with emoji indicators
- Revised amortization schedule

### Input Section 1: Original Loan Details
Same as calculator:
- Loan Amount
- Interest Rate
- Tenure

### Input Section 2: Prepayment Configuration
- **Prepayment Amount** - Extra amount to pay
  - Example: 50000 (additional 50k)
  
- **Prepayment Frequency** - How often you'll prepay
  - One-time: Pay once and done
  - Monthly: Every month
  - Quarterly: Every 3 months
  - Yearly: Once per year
  
- **Start from Month** - When to begin prepaying
  - Example: 1 (start immediately) or 12 (after 1 year)

### The Comparison Shows:
**Original Loan Card** (left):
- Monthly EMI
- Tenure
- Total Payment
- Total Interest

**With Prepayment Card** (right, highlighted):
- Same EMI (stays constant)
- Revised Tenure (shortened!)
- New Total Payment
- New Total Interest (lower!)
- Total Prepayment amount

### Savings Summary:
💰 **Interest Saved** - How much money you save (in green)
⏱️ **Tenure Reduced** - How many months shorter (in green)

### Example Scenario:
- Loan: ₹50 lakhs @ 8.5% for 20 years
- Prepayment: ₹50,000 yearly from month 1
- Result: Save ~₹4.5 lakhs in interest, reduce tenure by ~4 years!

---

## 🔍 Page 4: Loan Comparison

**URL:** `/compare` or `http://localhost:3000/compare`

### What You'll See:
- Multiple loan input cards (start with 2)
- Comparison table
- Three bar charts for visual comparison

### How It Works:

1. **Add Loans** (2-4 loans)
   - Click "Add Another Loan" to add more
   - Each loan has:
     - Custom name
     - Principal
     - Interest Rate
     - Tenure
   - Click "Remove" to delete a loan

2. **Compare**
   - Click "Compare Loans" button
   - See comprehensive comparison

### Best Option Banner:
- Shows the loan with the **lowest total payment**
- Highlighted in purple gradient
- Includes note "(Lowest total payment)"

### Comparison Table:
Shows for each loan:
- Loan Name
- Principal
- Rate
- Tenure
- Monthly EMI (blue)
- Total Interest (red)
- Total Payment (green)
- Best option has a "Best" badge

### Visual Comparison Charts:

**Chart 1: Monthly EMI Comparison**
- Blue bars
- Shows monthly payment for each loan
- Lower is better for cash flow

**Chart 2: Total Interest Comparison**
- Red bars
- Shows total interest for each loan
- Lower is better for savings

**Chart 3: Total Payment Comparison**
- Green/teal bars
- Shows total amount paid over loan life
- This determines the "Best Option"

### Example Use Cases:

**Scenario 1: Same Amount, Different Rates**
- Loan 1: ₹50L @ 8.5% for 20 years
- Loan 2: ₹50L @ 9.0% for 20 years
- See how 0.5% rate difference impacts total cost

**Scenario 2: Same Amount, Different Tenures**
- Loan 1: ₹50L @ 8.5% for 15 years
- Loan 2: ₹50L @ 8.5% for 20 years
- Compare higher EMI vs lower EMI options

**Scenario 3: Different Banks**
- Bank A: ₹50L @ 8.5% for 20 years
- Bank B: ₹48L @ 8.75% for 18 years (different processing fee)
- Bank C: ₹50L @ 8.25% for 20 years
- Find the actual best deal!

---

## 🎨 UI Elements Explained

### Navigation Bar:
- **EMI Calculator** logo on left
- Four navigation links: Calculator | Amortization | Prepayment | Compare
- Active page is highlighted in purple
- Sticky header (stays at top when scrolling)

### Color Coding:
- **Purple/Blue Gradient** - Primary actions, headers, highlights
- **Green** - Principal amount, positive values, savings
- **Red** - Interest amount, costs
- **Blue** - Neutral values, balance
- **White cards** - Main content areas with shadows

### Interactive Elements:
- **Hover Effects** - Cards lift up, buttons change
- **Loading States** - Spinner appears during API calls
- **Error Messages** - Red background with clear text
- **Tooltips** - Hover over charts for details

---

## 📱 Mobile Experience

The app is fully responsive:

- **Navigation** - Stacks vertically on mobile
- **Input Forms** - Full width on small screens
- **Cards** - Stack instead of side-by-side
- **Tables** - Horizontal scroll enabled
- **Charts** - Optimized for mobile viewing
- **Font Size** - Prevents zoom on iOS (16px minimum)

---

## 💡 Pro Tips

1. **Quick Navigation Flow**:
   Calculator → adjust values → click "View Detailed Schedule" → see full breakdown

2. **Compare While You Type**:
   Open Calculator page, values update instantly as you type

3. **Export for Analysis**:
   Use CSV export to analyze in Excel, create custom reports

4. **Test Different Scenarios**:
   Use Comparison page to test multiple options before committing

5. **Understand Prepayment Impact**:
   Even small regular prepayments can save significant interest

6. **Session Storage**:
   Values persist between pages - no need to re-enter data

7. **Print Schedule**:
   Amortization page is print-friendly (Ctrl/Cmd + P)

8. **API Documentation**:
   Visit http://localhost:8000/docs to see all API endpoints

---

## 🎯 Common Use Cases

### Use Case 1: First-time Home Buyer
1. Start with Calculator
2. Enter loan amount, rate, tenure
3. Check if EMI is affordable
4. View Amortization to see payment progression
5. Use Comparison to evaluate different banks

### Use Case 2: Existing Loan with Bonus
1. Go to Prepayment page
2. Enter current loan details
3. Add yearly prepayment = bonus amount
4. See how much you can save!

### Use Case 3: Choosing Between Offers
1. Go to Comparison page
2. Add each bank's offer as a loan
3. Compare total costs
4. Choose the best option

### Use Case 4: Planning Finances
1. Use Calculator for quick estimates
2. Export Amortization schedule
3. Plan yearly finances based on schedule
4. Adjust and re-export as needed

---

## 🚀 Keyboard Shortcuts

- **Tab** - Navigate between inputs
- **Enter** - Submit form / trigger calculation
- **Ctrl/Cmd + P** - Print amortization schedule
- **Hover** over charts - See detailed values

---

## 📊 Understanding the Calculations

### EMI Formula:
```
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)

Where:
P = Principal loan amount
r = Monthly interest rate (annual rate / 12 / 100)
n = Tenure in months
```

### Amortization Logic:
Each month:
1. Interest = Outstanding Balance × Monthly Rate
2. Principal = EMI - Interest
3. New Balance = Old Balance - Principal

### Prepayment Logic:
- EMI remains constant
- Extra payment reduces principal directly
- Loan finishes earlier
- Less interest paid overall

---

Enjoy exploring your EMI Calculator! 🎉

For technical details, see [README.md](README.md)
For quick start, see [QUICKSTART.md](QUICKSTART.md)

