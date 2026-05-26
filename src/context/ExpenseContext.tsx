import React, { createContext, useContext, useState } from 'react';

type Expense = {
  id: number;
  amount: number;
  category: string;
  icon: string;
  name: string;
  note: string;
  date: string;
};

type ExpenseContextType = {
  expenses: Expense[];
  setExpenses: (expenses: Expense[]) => void;
  addExpense: (expense: Expense) => void;
};

const ExpenseContext = createContext<ExpenseContextType>({
  expenses: [],
  setExpenses: () => {},
  addExpense: () => {},
});

export const ExpenseProvider = ({ children }: { children: React.ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (expense: Expense) => {
    setExpenses(prev => [expense, ...prev]);
  };

  return (
    <ExpenseContext.Provider value={{ expenses, setExpenses, addExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);