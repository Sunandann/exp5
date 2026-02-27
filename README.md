# Expense Tracker – Experiment 5

A full-featured React + Vite expense tracking application with advanced state management, context API, and performance optimization techniques.

## 🎯 Project Overview

This is a modern, multi-page expense tracker application built with React + Vite that demonstrates:
- Redux Toolkit for state management
- Context API for theme management
- useMemo for performance optimization
- React Router for multi-page navigation
- Responsive design with light/dark mode toggle

## 📋 Features

- **Multi-Page Navigation**: Home, Transactions, Analytics, and Reports pages
- **Transaction Management**: Add, delete, and update income/expense transactions
- **Financial Analytics**: Real-time calculations and financial summaries
- **Theme Toggle**: Light/Dark mode support
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Report Generation**: Download financial reports as text files
- **Performance Optimized**: Uses useMemo for efficient calculations

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool
- **React Router DOM 7.0.0** - Routing
- **Redux Toolkit 2.0.0** - State management
- **React-Redux 9.0.0** - Redux React bindings
- **CSS3** - Styling with responsive design

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── Footer.jsx
│   ├── Footer.css
│   ├── ThemeToggle.jsx
│   ├── ThemeToggle.css
│   ├── TransactionCard.jsx
│   ├── TransactionCard.css
│   ├── SummaryCard.jsx
│   └── SummaryCard.css
│
├── context/             # Context API
│   └── AppContext.jsx   # Theme management
│
├── redux/               # Redux Toolkit state
│   ├── store.js         # Redux store configuration
│   └── slices/
│       └── expenseSlice.js  # Transaction reducers & actions
│
├── pages/               # Page components
│   ├── Home.jsx
│   ├── Home.css
│   ├── Transactions.jsx
│   ├── Transactions.css
│   ├── Analytics.jsx
│   ├── Analytics.css
│   ├── Reports.jsx      # NEW - Experiment 5
│   └── Reports.css
│
├── App.jsx              # Main app with routing
├── App.css
├── main.jsx             # Entry point with providers
├── index.css            # Global styles
```

## 🚀 Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd "exp5/Expense tracker"
```

2. Install dependencies:
```bash
npm install
```

### Running the Project

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📄 Experiment 5 Updates

### New Features Implemented

#### 1. **Redux Toolkit Integration**
- Centralized state management using Redux Toolkit
- Slice-based reducer pattern (`expenseSlice.js`)
- Action creators: `addTransaction`, `deleteTransaction`, `updateTransaction`, `clearTransactions`
- Pre-loaded sample transactions for demo purposes

#### 2. **Reports Page**
- New page demonstrating Redux state consumption
- Financial summary with income/expense breakdown
- Transaction filtering by type (income/expense)
- **Download Report** functionality - exports financial summary as text file
- **Clear All Transactions** button with confirmation dialog
- Live statistics display with expense and savings ratios

#### 3. **useMemo Performance Optimization**
Implemented in all analytics pages:
- `totalIncome` - Sum of all income transactions
- `totalExpense` - Sum of all expense transactions
- `netBalance` - Income minus expenses
- `filteredTransactions` - Grouped by type
- `reportData` - Comprehensive analytics calculations

These memoized values recompute only when transactions change, improving performance.

#### 4. **Context API for Theme Management**
- `AppContext.jsx` - Centralized theme state (light/dark)
- `useAppContext()` hook - Easy access to theme and toggle function
- Applied in:
  - **Navbar** - Shows current theme
  - **Reports Page** - Displays active theme in report metadata
  - Global app styling with theme-aware CSS

#### 5. **Advanced Features**
- Form validation in Transactions page
- Real-time calculations and updates
- Sorting transactions by date (newest first)
- Color-coded transactions (green for income, red for expense)
- Responsive grid layouts
- Smooth animations and transitions
- Dark mode support across all pages

## 🎨 UI/UX Design

### Color Scheme
- **Income**: Green (#28a745)
- **Expense**: Red (#dc3545)
- **Balance**: Blue (#007bff)
- **Light Theme**: White background with dark text
- **Dark Theme**: Dark background (#1a1a1a) with light text

### Components
- **Navbar**: Navigation with theme toggle button
- **Footer**: Copyright information
- **SummaryCard**: Financial metric display with gradients
- **TransactionCard**: Individual transaction with delete button
- **Forms**: Clean input styling with validation

## 📊 Pages Overview

### 1. Home
- Welcome section with project description
- Three summary cards (Income, Expense, Balance)
- Quick feature highlights
- Transaction count display

### 2. Transactions
- Add new transaction form
- Transaction history list (sorted by date)
- Delete transactions functionality
- Form validation

### 3. Analytics
- Real-time financial statistics
- Income and expense breakdown
- Average calculations
- Financial ratios (expense %, savings %)
- Detailed analytics table

### 4. Reports (NEW - Experiment 5)
- Comprehensive financial report
- Income and expense transaction lists
- Download report as file
- Clear all transactions option
- Key metrics display
- Expense and savings ratios
- Theme indicator

## 🔧 Redux Store Structure

### State Schema
```javascript
{
  expenses: {
    transactions: [
      {
        id: number,
        title: string,
        amount: number,
        type: 'income' | 'expense',
        date: string (YYYY-MM-DD)
      }
    ]
  }
}
```

### Available Actions
- `addTransaction(payload)` - Add new transaction
- `deleteTransaction(id)` - Remove transaction by ID
- `updateTransaction(payload)` - Update existing transaction
- `clearTransactions()` - Remove all transactions

## 📱 Responsive Design

The app is fully responsive with breakpoints:
- **Mobile**: < 768px - Single column layouts
- **Tablet**: 768px - 1024px - Optimized grid
- **Desktop**: > 1024px - Full multi-column layouts

## 🎯 Sample Data

Pre-loaded transactions include:
- Salary income ($5000)
- Freelance income ($1500)
- Grocery expenses ($200)
- Utility bills ($120)
- Dining expenses ($85)
- Bonus income ($3000)
- Gas expenses ($60)

## 📦 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.0.0",
  "@reduxjs/toolkit": "^2.0.0",
  "react-redux": "^9.0.0"
}
```

## 🚀 Performance Optimizations

1. **useMemo**: Derived state calculations only recompute when dependencies change
2. **Code Splitting**: Lazy-loaded pages via React Router (optional enhancement)
3. **CSS**: Optimized selectors and minimal reflows
4. **State Management**: Centralized Redux store prevents prop drilling

## 🔄 Development Workflow

The project uses:
- Vite for fast HMR (Hot Module Replacement)
- ESLint for code quality
- React Compiler for automatic optimization

## 📝 License

This project is part of a learning series - Experiment 5.

## 🎓 Learning Outcomes

This project demonstrates:
- Advanced React patterns (hooks, context, state management)
- Redux Toolkit best practices
- Performance optimization techniques
- Responsive design principles
- Component composition
- State management strategies
- Form handling in React
- Routing and navigation
- Styling approaches (CSS + responsive design)
