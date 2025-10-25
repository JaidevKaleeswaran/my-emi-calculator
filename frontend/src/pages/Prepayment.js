import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { analyzePrepayment } from '../services/api';
import './Prepayment.css';

function Prepayment() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [prepaymentAmount, setPrepaymentAmount] = useState('');
  const [prepaymentFrequency, setPrepaymentFrequency] = useState('monthly');
  const [prepaymentStartMonth, setPrepaymentStartMonth] = useState('1');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load from sessionStorage if available
    const savedLoanDetails = sessionStorage.getItem('loanDetails');
    if (savedLoanDetails) {
      const { principal: p, rate: r, tenure: t } = JSON.parse(savedLoanDetails);
      setPrincipal(p);
      setRate(r);
      setTenure(t);
    }
  }, []);

  const handleAnalyze = async () => {
    if (!principal || !rate || !tenure || !prepaymentAmount) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await analyzePrepayment(
        principal,
        rate,
        tenure,
        prepaymentAmount,
        prepaymentFrequency,
        prepaymentStartMonth
      );
      setResult(data);
    } catch (err) {
      setError('Failed to analyze prepayment.');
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

  return (
    <div className="prepayment-page">
      <div className="prepayment-container">
        <Card title="Prepayment Analysis">
          <div className="prepayment-form">
            <div className="form-section">
              <h3>Original Loan Details</h3>
              <div className="input-grid">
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
            </div>

            <div className="form-section">
              <h3>Prepayment Configuration</h3>
              <div className="input-grid">
                <InputField
                  label="Prepayment Amount"
                  value={prepaymentAmount}
                  onChange={(e) => setPrepaymentAmount(e.target.value)}
                  placeholder="Enter prepayment amount"
                  min="1"
                  symbol="₹"
                />
                <div className="input-field">
                  <label className="input-label">Prepayment Frequency</label>
                  <select
                    value={prepaymentFrequency}
                    onChange={(e) => setPrepaymentFrequency(e.target.value)}
                    className="input"
                  >
                    <option value="one-time">One-time</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
                <InputField
                  label="Start from Month"
                  value={prepaymentStartMonth}
                  onChange={(e) => setPrepaymentStartMonth(e.target.value)}
                  placeholder="Enter start month"
                  min="1"
                />
              </div>
            </div>

            <div className="button-center">
              <Button onClick={handleAnalyze} disabled={loading}>
                {loading ? 'Analyzing...' : 'Analyze Prepayment'}
              </Button>
            </div>

            {error && <div className="error-message">{error}</div>}
          </div>
        </Card>

        {result && (
          <>
            <div className="comparison-cards">
              <Card title="Original Loan" className="comparison-card">
                <div className="comparison-details">
                  <div className="detail-item">
                    <span className="detail-label">Monthly EMI:</span>
                    <span className="detail-value">{formatCurrency(result.original_loan.emi)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Tenure:</span>
                    <span className="detail-value">{result.original_loan.tenure} months</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Payment:</span>
                    <span className="detail-value">{formatCurrency(result.original_loan.total_payment)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Interest:</span>
                    <span className="detail-value interest">{formatCurrency(result.original_loan.total_interest)}</span>
                  </div>
                </div>
              </Card>

              <Card title="With Prepayment" className="comparison-card highlight">
                <div className="comparison-details">
                  <div className="detail-item">
                    <span className="detail-label">Monthly EMI:</span>
                    <span className="detail-value">{formatCurrency(result.revised_loan.emi)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Revised Tenure:</span>
                    <span className="detail-value">{result.revised_loan.tenure} months</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Payment:</span>
                    <span className="detail-value">{formatCurrency(result.revised_loan.total_payment)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Interest:</span>
                    <span className="detail-value interest">{formatCurrency(result.revised_loan.total_interest)}</span>
                  </div>
                  {result.revised_loan.total_prepayment && (
                    <div className="detail-item">
                      <span className="detail-label">Total Prepayment:</span>
                      <span className="detail-value">{formatCurrency(result.revised_loan.total_prepayment)}</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            <Card title="Savings Summary" className="savings-card">
              <div className="savings-grid">
                <div className="savings-item">
                  <span className="savings-icon">💰</span>
                  <div className="savings-details">
                    <span className="savings-label">Interest Saved</span>
                    <span className="savings-value success">{formatCurrency(result.interest_saved)}</span>
                  </div>
                </div>
                <div className="savings-item">
                  <span className="savings-icon">⏱️</span>
                  <div className="savings-details">
                    <span className="savings-label">Tenure Reduced</span>
                    <span className="savings-value success">{result.tenure_reduced_months} months</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Revised Amortization Schedule">
              <div className="schedule-table-wrapper">
                <table className="schedule-table">
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Date</th>
                      <th>EMI</th>
                      <th>Principal Paid</th>
                      <th>Interest Paid</th>
                      <th>Outstanding Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.revised_schedule.map((row, index) => (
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
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

export default Prepayment;

