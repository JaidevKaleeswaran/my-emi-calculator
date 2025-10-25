import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const calculateEMI = async (principal, rate, tenure) => {
  const response = await api.post('/calculate-emi', {
    principal: parseFloat(principal),
    rate: parseFloat(rate),
    tenure: parseInt(tenure),
  });
  return response.data;
};

export const getAmortizationSchedule = async (principal, rate, tenure, startDate = null) => {
  const response = await api.post('/amortization-schedule', {
    principal: parseFloat(principal),
    rate: parseFloat(rate),
    tenure: parseInt(tenure),
    start_date: startDate,
  });
  return response.data;
};

export const analyzePrepayment = async (principal, rate, tenure, prepaymentAmount, prepaymentFrequency, prepaymentStartMonth) => {
  const response = await api.post('/prepayment-analysis', {
    principal: parseFloat(principal),
    rate: parseFloat(rate),
    tenure: parseInt(tenure),
    prepayment_amount: parseFloat(prepaymentAmount),
    prepayment_frequency: prepaymentFrequency,
    prepayment_start_month: parseInt(prepaymentStartMonth),
  });
  return response.data;
};

export const compareLoans = async (loans) => {
  const response = await api.post('/compare-loans', {
    loans: loans.map(loan => ({
      name: loan.name,
      principal: parseFloat(loan.principal),
      rate: parseFloat(loan.rate),
      tenure: parseInt(loan.tenure),
    })),
  });
  return response.data;
};

export default api;

