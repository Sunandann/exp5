import React from 'react';
import './SummaryCard.css';

const SummaryCard = ({ label, amount, type }) => {
  return (
    <div className={`summary-card summary-${type}`}>
      <h3 className="summary-label">{label}</h3>
      <p className="summary-amount">${amount.toFixed(2)}</p>
    </div>
  );
};

export default SummaryCard;
