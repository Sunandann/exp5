import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import SummaryCard from '../components/SummaryCard';
import './Analytics.css';

const Analytics = () => {
  const transactions = useSelector(state => state.expenses.transactions);

  const analytics = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const incomeCount = transactions.filter(t => t.type === 'income').length;
    const expenseCount = transactions.filter(t => t.type === 'expense').length;

    const avgIncome = incomeCount > 0 ? totalIncome / incomeCount : 0;
    const avgExpense = expenseCount > 0 ? totalExpense / expenseCount : 0;

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      incomeCount,
      expenseCount,
      avgIncome,
      avgExpense
    };
  }, [transactions]);

  return (
    <div className="analytics-container">
      <h1>Analytics Dashboard</h1>

      <div className="summary-grid">
        <SummaryCard label="Total Income" amount={analytics.totalIncome} type="income" />
        <SummaryCard label="Total Expense" amount={analytics.totalExpense} type="expense" />
        <SummaryCard label="Net Balance" amount={analytics.netBalance} type="balance" />
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Income Statistics</h3>
          <div className="stat-row">
            <span>Total Transactions:</span>
            <strong>{analytics.incomeCount}</strong>
          </div>
          <div className="stat-row">
            <span>Average Amount:</span>
            <strong>${analytics.avgIncome.toFixed(2)}</strong>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Expense Statistics</h3>
          <div className="stat-row">
            <span>Total Transactions:</span>
            <strong>{analytics.expenseCount}</strong>
          </div>
          <div className="stat-row">
            <span>Average Amount:</span>
            <strong>${analytics.avgExpense.toFixed(2)}</strong>
          </div>
        </div>

        <div className="analytics-card">
          <h3>Financial Overview</h3>
          <div className="stat-row">
            <span>Expense Ratio:</span>
            <strong>
              {analytics.totalIncome > 0 
                ? ((analytics.totalExpense / analytics.totalIncome) * 100).toFixed(1) 
                : 0}%
            </strong>
          </div>
          <div className="stat-row">
            <span>Savings Ratio:</span>
            <strong>
              {analytics.totalIncome > 0 
                ? ((analytics.netBalance / analytics.totalIncome) * 100).toFixed(1) 
                : 0}%
            </strong>
          </div>
        </div>
      </div>

      <div className="analytics-details">
        <h2>Detailed Breakdown</h2>
        <table className="analytics-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Count</th>
              <th>Average</th>
            </tr>
          </thead>
          <tbody>
            <tr className="income-row">
              <td>Income</td>
              <td>${analytics.totalIncome.toFixed(2)}</td>
              <td>{analytics.incomeCount}</td>
              <td>${analytics.avgIncome.toFixed(2)}</td>
            </tr>
            <tr className="expense-row">
              <td>Expense</td>
              <td>${analytics.totalExpense.toFixed(2)}</td>
              <td>{analytics.expenseCount}</td>
              <td>${analytics.avgExpense.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;
