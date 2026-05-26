import { ENDPOINTS } from './config';

export const getExpenses = async () => {
  const response = await fetch(ENDPOINTS.expenses);
  if (!response.ok) throw new Error('Failed to fetch expenses');
  return response.json();
};

export const getBudget = async () => {
  const response = await fetch(ENDPOINTS.budget);
  if (!response.ok) throw new Error('Failed to fetch budget');
  return response.json();
};

export const getProfile = async () => {
  const response = await fetch(ENDPOINTS.profile);
  if (!response.ok) throw new Error('Failed to fetch profile');
  return response.json();
};

export const getCategories = async () => {
  const response = await fetch(ENDPOINTS.categories);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
};

export const addExpense = async (expense: object) => {
  const response = await fetch(ENDPOINTS.expenses, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });
  if (!response.ok) throw new Error('Failed to add expense');
  return response.json();
};