import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import InputField from '../components/InputField';
import Button from '../components/Button';
import PieChart from '../components/PieChart';
import { calculateEMI } from '../services/api';
import './Calculator.css';

function Calculator() {
  const [principal, setPrincipal] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('240');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-calculate on mount and when values change
    if (principal && rate && tenure) {
      handleCalculate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [principal, rate, tenure]);

  const handleCalculate = async () => {
    if (!principal || !rate || !tenure) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await calculateEMI(principal, rate, tenure);
      setResult(data);
      // Store in sessionStorage for use in other pages
      sessionStorage.setItem('loanDetails', JSON.stringify({ principal, rate, tenure }));
    } catch (err) {
      setError('Failed to calculate EMI. Please check your inputs.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleViewSchedule = () => {
    navigate('/amortization');
  };

  return (
    <div className="calculator-page">
      <div className="calculator-container">
        <div className="calculator-input-section">
          <Card title="EMI Calculator">
            <form onSubmit={(e) => { e.preventDefault(); handleCalculate(); }}>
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
              {error && <div className="error-message">{error}</div>}
            </form>
          </Card>
        </div>

        {result && (
          <div className="calculator-results-section">
            <Card title="EMI Results">
              <div className="result-grid">
                <div className="result-item highlight">
                  <span className="result-label">Monthly EMI</span>
                  <span className="result-value">{formatCurrency(result.emi)}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Principal Amount</span>
                  <span className="result-value">{formatCurrency(result.principal)}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Total Interest</span>
                  <span className="result-value interest">{formatCurrency(result.total_interest)}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Total Payment</span>
                  <span className="result-value">{formatCurrency(result.total_payment)}</span>
                </div>
              </div>

              <div className="chart-container">
                <h3>Principal vs Interest Breakdown</h3>
                <PieChart 
                  principal={result.principal} 
                  interest={result.total_interest} 
                />
              </div>

              <div className="action-buttons">
                <Button onClick={handleViewSchedule}>
                  View Detailed Schedule
                </Button>
              </div>
            </Card>
          </div>
        )}

        {loading && (
          <div className="loading-overlay">
            <div className="spinner"></div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;

