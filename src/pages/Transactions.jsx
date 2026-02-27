import React, { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTransaction } from '../redux/slices/expenseSlice';
import TransactionCard from '../components/TransactionCard';
import './Transactions.css';

const Transactions = () => {
  const dispatch = useDispatch();
  const transactions = useSelector(state => state.expenses.transactions);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.amount) {
      dispatch(addTransaction({
        title: formData.title,
        amount: parseFloat(formData.amount),
        type: formData.type,
        date: formData.date
      }));
      setFormData({
        title: '',
        amount: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions]);

  return (
    <div className="transactions-container">
      <h1>Transactions</h1>

      <div className="transactions-content">
        <div className="form-section">
          <h2>Add New Transaction</h2>
          <form onSubmit={handleSubmit} className="transaction-form">
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter transaction title"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount</label>
              <input
                type="number"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="type">Type</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn-submit">Add Transaction</button>
          </form>
        </div>

        <div className="list-section">
          <h2>Transaction History</h2>
          {sortedTransactions.length > 0 ? (
            <div className="transactions-list">
              {sortedTransactions.map(transaction => (
                <TransactionCard key={transaction.id} transaction={transaction} />
              ))}
            </div>
          ) : (
            <p className="no-transactions">No transactions yet. Add one to get started!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
