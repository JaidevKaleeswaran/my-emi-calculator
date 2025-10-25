import React, { useState } from 'react';
import Card from '../components/Card';
import InputField from '../components/InputField';
import Button from '../components/Button';
import BarChart from '../components/BarChart';
import { compareLoans } from '../services/api';
import './Comparison.css';

function Comparison() {
  const [loans, setLoans] = useState([
    { name: 'Loan 1', principal: '500000', rate: '8.5', tenure: '240' },
    { name: 'Loan 2', principal: '500000', rate: '9.0', tenure: '180' },
  ]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLoanChange = (index, field, value) => {
    const newLoans = [...loans];
    newLoans[index][field] = value;
    setLoans(newLoans);
  };

  const addLoan = () => {
    if (loans.length < 4) {
      setLoans([
        ...loans,
        { name: `Loan ${loans.length + 1}`, principal: '', rate: '', tenure: '' },
      ]);
    }
  };

  const removeLoan = (index) => {
    if (loans.length > 2) {
      const newLoans = loans.filter((_, i) => i !== index);
      setLoans(newLoans);
    }
  };

  const handleCompare = async () => {
    // Validate all loans have data
    const invalidLoans = loans.filter(
      (loan) => !loan.principal || !loan.rate || !loan.tenure
    );

    if (invalidLoans.length > 0) {
      setError('Please fill in all loan details');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await compareLoans(loans);
      setResult(data);
    } catch (err) {
      setError('Failed to compare loans.');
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
    <div className="comparison-page">
      <Card title="Loan Comparison">
        <div className="loans-container">
          {loans.map((loan, index) => (
            <div key={index} className="loan-card">
              <div className="loan-header">
                <InputField
                  label="Loan Name"
                  value={loan.name}
                  onChange={(e) => handleLoanChange(index, 'name', e.target.value)}
                  type="text"
                />
                {loans.length > 2 && (
                  <Button variant="danger" onClick={() => removeLoan(index)}>
                    Remove
                  </Button>
                )}
              </div>
              <InputField
                label="Loan Amount"
                value={loan.principal}
                onChange={(e) => handleLoanChange(index, 'principal', e.target.value)}
                placeholder="Enter loan amount"
                min="1"
                symbol="₹"
              />
              <InputField
                label="Interest Rate (% per annum)"
                value={loan.rate}
                onChange={(e) => handleLoanChange(index, 'rate', e.target.value)}
                placeholder="Enter interest rate"
                min="0.1"
                max="100"
                step="0.1"
                symbol="%"
              />
              <InputField
                label="Loan Tenure (months)"
                value={loan.tenure}
                onChange={(e) => handleLoanChange(index, 'tenure', e.target.value)}
                placeholder="Enter tenure in months"
                min="1"
              />
            </div>
          ))}
        </div>

        <div className="button-group">
          {loans.length < 4 && (
            <Button variant="secondary" onClick={addLoan}>
              Add Another Loan
            </Button>
          )}
          <Button onClick={handleCompare} disabled={loading}>
            {loading ? 'Comparing...' : 'Compare Loans'}
          </Button>
        </div>

        {error && <div className="error-message">{error}</div>}
      </Card>

      {result && (
        <>
          <Card title="Comparison Results">
            <div className="best-option">
              <span className="best-option-label">Best Option:</span>
              <span className="best-option-value">{result.best_option}</span>
              <span className="best-option-note">(Lowest total payment)</span>
            </div>

            <div className="comparison-table-wrapper">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Loan Name</th>
                    <th>Principal</th>
                    <th>Rate</th>
                    <th>Tenure</th>
                    <th>Monthly EMI</th>
                    <th>Total Interest</th>
                    <th>Total Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {result.comparisons.map((loan, index) => (
                    <tr
                      key={index}
                      className={loan.name === result.best_option ? 'best-row' : ''}
                    >
                      <td className="loan-name">
                        {loan.name}
                        {loan.name === result.best_option && (
                          <span className="best-badge">Best</span>
                        )}
                      </td>
                      <td>{formatCurrency(loan.principal)}</td>
                      <td>{loan.rate}%</td>
                      <td>{loan.tenure} months</td>
                      <td className="emi-value">{formatCurrency(loan.emi)}</td>
                      <td className="interest-value">{formatCurrency(loan.total_interest)}</td>
                      <td className="total-value">{formatCurrency(loan.total_payment)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Visual Comparison">
            <div className="charts-grid">
              <div className="chart-section">
                <h4>Monthly EMI Comparison</h4>
                <BarChart
                  labels={result.comparisons.map((loan) => loan.name)}
                  data={result.comparisons.map((loan) => loan.emi)}
                  label="Monthly EMI"
                  color="rgba(54, 162, 235, 0.8)"
                />
              </div>
              <div className="chart-section">
                <h4>Total Interest Comparison</h4>
                <BarChart
                  labels={result.comparisons.map((loan) => loan.name)}
                  data={result.comparisons.map((loan) => loan.total_interest)}
                  label="Total Interest"
                  color="rgba(255, 99, 132, 0.8)"
                />
              </div>
              <div className="chart-section">
                <h4>Total Payment Comparison</h4>
                <BarChart
                  labels={result.comparisons.map((loan) => loan.name)}
                  data={result.comparisons.map((loan) => loan.total_payment)}
                  label="Total Payment"
                  color="rgba(75, 192, 192, 0.8)"
                />
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

export default Comparison;

