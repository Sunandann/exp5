import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import SummaryCard from '../components/SummaryCard';
import './Home.css';

const Home = () => {
  const transactions = useSelector(state => state.expenses.transactions);

  const { totalIncome, totalExpense, netBalance } = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    };
  }, [transactions]);

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Welcome to Expense Tracker</h1>
        <p>Manage your finances efficiently with real-time insights</p>
      </div>

      <div className="summary-grid">
        <SummaryCard label="Total Income" amount={totalIncome} type="income" />
        <SummaryCard label="Total Expense" amount={totalExpense} type="expense" />
        <SummaryCard label="Net Balance" amount={netBalance} type="balance" />
      </div>

      <div className="home-info">
        <div className="info-card">
          <h3>📊 Track Transactions</h3>
          <p>Add income and expenses to keep track of your financial activities.</p>
        </div>
        <div className="info-card">
          <h3>📈 View Analytics</h3>
          <p>Analyze your spending patterns and financial trends.</p>
        </div>
        <div className="info-card">
          <h3>📄 Generate Reports</h3>
          <p>Create detailed reports of your financial summary.</p>
        </div>
      </div>

      <div className="stats-info">
        <p>Total Transactions: <strong>{transactions.length}</strong></p>
      </div>
    </div>
  );
};

export default Home;
