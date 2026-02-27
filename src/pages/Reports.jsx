import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearTransactions } from '../redux/slices/expenseSlice';
import { useAppContext } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import TransactionCard from '../components/TransactionCard';
import './Reports.css';

const Reports = () => {
  const dispatch = useDispatch();
  const { theme } = useAppContext();
  const transactions = useSelector(state => state.expenses.transactions);

  const reportData = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netBalance = totalIncome - totalExpense;
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const expenseTransactions = transactions.filter(t => t.type === 'expense');

    return {
      totalIncome,
      totalExpense,
      netBalance,
      incomeCount: incomeTransactions.length,
      expenseCount: expenseTransactions.length,
      incomeTransactions,
      expenseTransactions
    };
  }, [transactions]);

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all transactions? This cannot be undone.')) {
      dispatch(clearTransactions());
    }
  };

  const generateReport = () => {
    const reportText = `
EXPENSE TRACKER REPORT
========================================
Generated: ${new Date().toLocaleString()}
Current Theme: ${theme === 'light' ? 'Light Mode' : 'Dark Mode'}

FINANCIAL SUMMARY
----------------------------------------
Total Income:     $${reportData.totalIncome.toFixed(2)}
Total Expense:    $${reportData.totalExpense.toFixed(2)}
Net Balance:      $${reportData.netBalance.toFixed(2)}

TRANSACTION STATISTICS
----------------------------------------
Income Transactions:   ${reportData.incomeCount}
Expense Transactions:  ${reportData.expenseCount}
Total Transactions:    ${transactions.length}

EXPENSE RATIO: ${reportData.totalIncome > 0 ? ((reportData.totalExpense / reportData.totalIncome) * 100).toFixed(1) : 0}%
SAVINGS RATIO: ${reportData.totalIncome > 0 ? ((reportData.netBalance / reportData.totalIncome) * 100).toFixed(1) : 0}%

========================================
    `;
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportText));
    element.setAttribute('download', `expense-report-${new Date().toISOString().split('T')[0]}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>Financial Reports</h1>
        <p>Current Theme: <strong>{theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}</strong></p>
      </div>

      <div className="summary-grid">
        <SummaryCard label="Total Income" amount={reportData.totalIncome} type="income" />
        <SummaryCard label="Total Expense" amount={reportData.totalExpense} type="expense" />
        <SummaryCard label="Net Balance" amount={reportData.netBalance} type="balance" />
      </div>

      <div className="reports-actions">
        <button className="btn-download" onClick={generateReport}>
          📥 Download Report
        </button>
        <button className="btn-clear" onClick={handleClearAll}>
          🗑️ Clear All Transactions
        </button>
      </div>

      <div className="reports-content">
        <div className="report-section">
          <h2>Income Transactions ({reportData.incomeCount})</h2>
          {reportData.incomeTransactions.length > 0 ? (
            <div className="transactions-list">
              {reportData.incomeTransactions.map(transaction => (
                <TransactionCard key={transaction.id} transaction={transaction} />
              ))}
            </div>
          ) : (
            <p className="no-data">No income transactions</p>
          )}
        </div>

        <div className="report-section">
          <h2>Expense Transactions ({reportData.expenseCount})</h2>
          {reportData.expenseTransactions.length > 0 ? (
            <div className="transactions-list">
              {reportData.expenseTransactions.map(transaction => (
                <TransactionCard key={transaction.id} transaction={transaction} />
              ))}
            </div>
          ) : (
            <p className="no-data">No expense transactions</p>
          )}
        </div>
      </div>

      <div className="report-stats">
        <h2>Key Metrics</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Expense Ratio</span>
            <span className="stat-value">
              {reportData.totalIncome > 0 
                ? ((reportData.totalExpense / reportData.totalIncome) * 100).toFixed(1) 
                : 0}%
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Savings Ratio</span>
            <span className="stat-value">
              {reportData.totalIncome > 0 
                ? ((reportData.netBalance / reportData.totalIncome) * 100).toFixed(1) 
                : 0}%
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Income</span>
            <span className="stat-value">
              ${reportData.incomeCount > 0 
                ? (reportData.totalIncome / reportData.incomeCount).toFixed(2)
                : '0.00'}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Expense</span>
            <span className="stat-value">
              ${reportData.expenseCount > 0 
                ? (reportData.totalExpense / reportData.expenseCount).toFixed(2)
                : '0.00'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
