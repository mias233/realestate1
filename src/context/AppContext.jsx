import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useLocalStorage('ai-tracker-transactions', []);
  const [budgets, setBudgets] = useLocalStorage('ai-tracker-budgets', {});
  const [theme, setTheme] = useLocalStorage('ai-tracker-theme', 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const addTransaction = (transaction) => {
    setTransactions([{ ...transaction, id: uuidv4(), date: new Date().toISOString() }, ...transactions]);
  };

  const editTransaction = (id, updatedData) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const setBudget = (category, amount) => {
    setBudgets({ ...budgets, [category]: amount });
  };

  const value = {
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    budgets,
    setBudget,
    theme,
    toggleTheme
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
