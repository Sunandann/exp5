import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTransaction } from '../redux/slices/expenseSlice';
import './TransactionCard.css';

const TransactionCard = ({ transaction }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteTransaction(transaction.id));
  };

  const isIncome = transaction.type === 'income';

  return (
    <div className={`transaction-card transaction-${transaction.type}`}>
      <div className="transaction-content">
        <div className="transaction-info">
          <h4 className="transaction-title">{transaction.title}</h4>
          <p className="transaction-date">{transaction.date}</p>
        </div>
        <div className="transaction-amount">
          <span className={`amount ${isIncome ? 'income' : 'expense'}`}>
            {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
          </span>
        </div>
      </div>
      <button 
        className="delete-btn" 
        onClick={handleDelete}
        title="Delete transaction"
      >
        🗑️
      </button>
    </div>
  );
};

export default TransactionCard;
