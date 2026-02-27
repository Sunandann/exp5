import { createSlice } from '@reduxjs/toolkit';

// Sample dummy transactions for demo
const dummyTransactions = [
  {
    id: 1,
    title: 'Salary',
    amount: 5000,
    type: 'income',
    date: '2025-01-01'
  },
  {
    id: 2,
    title: 'Freelance Project',
    amount: 1500,
    type: 'income',
    date: '2025-01-05'
  },
  {
    id: 3,
    title: 'Groceries',
    amount: 200,
    type: 'expense',
    date: '2025-01-03'
  },
  {
    id: 4,
    title: 'Electricity Bill',
    amount: 120,
    type: 'expense',
    date: '2025-01-07'
  },
  {
    id: 5,
    title: 'Restaurant',
    amount: 85,
    type: 'expense',
    date: '2025-01-10'
  },
  {
    id: 6,
    title: 'Bonus',
    amount: 3000,
    type: 'income',
    date: '2025-01-15'
  },
  {
    id: 7,
    title: 'Gas',
    amount: 60,
    type: 'expense',
    date: '2025-01-12'
  }
];

const expenseSlice = createSlice({
  name: 'expenses',
  initialState: {
    transactions: dummyTransactions
  },
  reducers: {
    addTransaction: (state, action) => {
      const newTransaction = {
        id: state.transactions.length > 0 
          ? Math.max(...state.transactions.map(t => t.id)) + 1 
          : 1,
        ...action.payload
      };
      state.transactions.push(newTransaction);
    },
    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        transaction => transaction.id !== action.payload
      );
    },
    updateTransaction: (state, action) => {
      const index = state.transactions.findIndex(
        transaction => transaction.id === action.payload.id
      );
      if (index !== -1) {
        state.transactions[index] = {
          ...state.transactions[index],
          ...action.payload
        };
      }
    },
    clearTransactions: (state) => {
      state.transactions = [];
    }
  }
});

export const { addTransaction, deleteTransaction, updateTransaction, clearTransactions } = expenseSlice.actions;
export default expenseSlice.reducer;
