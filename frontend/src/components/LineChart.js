import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function LineChart({ schedule }) {
  const labels = schedule.map((row) => `Month ${row.month}`);
  const principalData = schedule.map((row) => row.principal_paid);
  const interestData = schedule.map((row) => row.interest_paid);
  const balanceData = schedule.map((row) => row.outstanding_balance);

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Principal Paid',
        data: principalData,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Interest Paid',
        data: interestData,
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Outstanding Balance',
        data: balanceData,
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        fill: false,
        tension: 0.4,
        yAxisID: 'y1',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 15,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.dataset.label || '';
            const value = context.parsed.y || 0;
            const formatted = new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 0,
            }).format(value);
            return `${label}: ${formatted}`;
          },
        },
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Payment Amount (₹)',
        },
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Outstanding Balance (₹)',
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  // Reduce data points for better performance on mobile
  const reducedSchedule = schedule.length > 100 
    ? schedule.filter((_, index) => index % 3 === 0 || index === schedule.length - 1)
    : schedule;

  if (reducedSchedule.length !== schedule.length) {
    data.labels = reducedSchedule.map((row) => `Month ${row.month}`);
    data.datasets[0].data = reducedSchedule.map((row) => row.principal_paid);
    data.datasets[1].data = reducedSchedule.map((row) => row.interest_paid);
    data.datasets[2].data = reducedSchedule.map((row) => row.outstanding_balance);
  }

  return <Line data={data} options={options} />;
}

export default LineChart;

