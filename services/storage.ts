
import { Transaction } from '../types';

const STORAGE_KEY = 'daily_finance_tracker_v1';

export const loadData = (): Transaction[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load data', error);
    return [];
  }
};

export const saveData = (transactions: Transaction[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Failed to save data', error);
  }
};

export const resetData = () => {
  localStorage.removeItem(STORAGE_KEY);
};
