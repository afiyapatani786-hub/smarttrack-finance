
export enum TimeFilter {
  TODAY = 'Today',
  WEEKLY = 'Weekly',
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export const CATEGORIES = [
  'General',
  'Housing',
  'Food & Dining',
  'Transportation',
  'Utilities',
  'Healthcare',
  'Entertainment',
  'Investments',
  'Income/Salary',
  'Savings',
  'Shopping',
  'Education'
];

export interface Transaction {
  id: string;
  date: string;
  income: number;
  incomeDesc: string;
  outcome: number;
  outcomeDesc: string;
  category: string;
  createdAt: number;
}

export interface FinancialSummary {
  totalIncome: number;
  totalOutcome: number;
  totalSavings: number;
}
