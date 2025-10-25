import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import InputField from '../components/InputField';
import Button from '../components/Button';
import LineChart from '../components/LineChart';
import { getAmortizationSchedule } from '../services/api';
import './Amortization.css';

function Amortization() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('monthly'); // monthly or yearly

  useEffect(() => {
    // Load from sessionStorage if available
    const savedLoanDetails = sessionStorage.getItem('loanDetails');
    if (savedLoanDetails) {
      const { principal: p, rate: r, tenure: t } = JSON.parse(savedLoanDetails);
      setPrincipal(p);
      setRate(r);
      setTenure(t);
      // Auto-fetch schedule
      fetchSchedule(p, r, t);
    }
  }, []);

  const fetchSchedule = async (p, r, t) => {
    if (!p || !r || !t) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await getAmortizationSchedule(p, r, t);
      setSchedule(data);
    } catch (err) {
      setError('Failed to fetch amortization schedule.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCalculate = () => {
    fetchSchedule(principal, rate, tenure);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const exportToCSV = () => {
    if (!schedule || !schedule.schedule) return;

    const headers = ['Month', 'Date', 'EMI', 'Principal Paid', 'Interest Paid', 'Outstanding Balance'];
    const rows = schedule.schedule.map(row => [
      row.month,
      row.date,
      row.emi,
      row.principal_paid,
      row.interest_paid,
      row.outstanding_balance,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'amortization-schedule.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getDisplaySchedule = () => {
    if (!schedule || !schedule.schedule) return [];
    
    if (viewMode === 'yearly') {
      const yearlyData = [];
      for (let i = 0; i < schedule.schedule.length; i += 12) {
        const yearData = schedule.schedule.slice(i, i + 12);
        const year = Math.floor(i / 12) + 1;
        const totalEMI = yearData.reduce((sum, row) => sum + row.emi, 0);
        const totalPrincipal = yearData.reduce((sum, row) => sum + row.principal_paid, 0);
        const totalInterest = yearData.reduce((sum, row) => sum + row.interest_paid, 0);
        const lastBalance = yearData[yearData.length - 1].outstanding_balance;
        
        yearlyData.push({
          month: `Year ${year}`,
          date: yearData[0].date,
          emi: totalEMI,
          principal_paid: totalPrincipal,
          interest_paid: totalInterest,
          outstanding_balance: lastBalance,
        });
      }
      return yearlyData;
    }
    
    return schedule.schedule;
  };

  return (
    <div className="amortization-page">
      <Card title="Amortization Schedule">
        <div className="amortization-input">
          <div className="input-row">
            <InputField
              label="Loan Amount"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="Enter loan amount"
              min="1"
              symbol="₹"
            />
            <InputField
              label="Interest Rate (% per annum)"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Enter interest rate"
              min="0.1"
              max="100"
              step="0.1"
              symbol="%"
            />
            <InputField
              label="Loan Tenure (months)"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure in months"
              min="1"
            />
          </div>
          <div className="button-row">
            <Button onClick={handleCalculate} disabled={loading}>
              {loading ? 'Calculating...' : 'Generate Schedule'}
            </Button>
          </div>
          {error && <div className="error-message">{error}</div>}
        </div>

        {schedule && (
          <>
            <div className="schedule-summary">
              <div className="summary-item">
                <span className="summary-label">Monthly EMI:</span>
                <span className="summary-value">{formatCurrency(schedule.emi)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Total Payment:</span>
                <span className="summary-value">{formatCurrency(schedule.total_payment)}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Total Interest:</span>
                <span className="summary-value interest">{formatCurrency(schedule.total_interest)}</span>
              </div>
            </div>

            <div className="chart-section">
              <h3>Payment Breakdown Over Time</h3>
              <LineChart schedule={schedule.schedule} />
            </div>

            <div className="schedule-controls">
              <div className="view-toggle">
                <button 
                  className={`toggle-btn ${viewMode === 'monthly' ? 'active' : ''}`}
                  onClick={() => setViewMode('monthly')}
                >
                  Monthly
                </button>
                <button 
                  className={`toggle-btn ${viewMode === 'yearly' ? 'active' : ''}`}
                  onClick={() => setViewMode('yearly')}
                >
                  Yearly
                </button>
              </div>
              <Button onClick={exportToCSV} variant="secondary">
                Export to CSV
              </Button>
            </div>

            <div className="schedule-table-wrapper">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>{viewMode === 'monthly' ? 'Month' : 'Period'}</th>
                    <th>Date</th>
                    <th>EMI</th>
                    <th>Principal Paid</th>
                    <th>Interest Paid</th>
                    <th>Outstanding Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {getDisplaySchedule().map((row, index) => (
                    <tr key={index}>
                      <td>{row.month}</td>
                      <td>{row.date}</td>
                      <td>{formatCurrency(row.emi)}</td>
                      <td className="principal">{formatCurrency(row.principal_paid)}</td>
                      <td className="interest">{formatCurrency(row.interest_paid)}</td>
                      <td>{formatCurrency(row.outstanding_balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

export default Amortization;

