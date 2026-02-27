import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Expense Tracker - Experiment 5. All rights reserved.</p>
        <p>Built with React, Redux Toolkit, and Vite</p>
      </div>
    </footer>
  );
};

export default Footer;
