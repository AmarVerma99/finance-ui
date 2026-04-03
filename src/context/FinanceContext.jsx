import React, { createContext, useContext, useState, useMemo } from 'react';
import { initialTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [role, setRole] = useState('Admin'); // 'Admin' or 'Viewer'
  const [transactions, setTransactions] = useState(initialTransactions);

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    return { balance: income - expense, income, expense };
  }, [transactions]);

  const addTransaction = (tx) => {
    if (role === 'Admin') {
      setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev]);
    }
  };

  return (
    <FinanceContext.Provider value={{ transactions, stats, role, setRole, addTransaction }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);