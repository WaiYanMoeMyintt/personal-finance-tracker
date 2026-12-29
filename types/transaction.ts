export type TransactionType = "income" | "expense";

export type IncomeCategory =
  | "Salary"
  | "Freelance"
  | "Business"
  | "Gift"
  | "Other";

export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Rent"
  | "Shopping"
  | "Health"
  | "Education"
  | "Phone Bill"
  | "Other";

/** Supports both built-in default categories and user-created custom categories */
export type TransactionCategory = string;

export type TransactionFilter = "all" | TransactionType;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  /** Calendar date in YYYY-MM-DD format */
  date: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionInput {
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  date: string;
  note?: string;
}

export interface TransactionTotals {
  balance: number;
  income: number;
  expense: number;
  count: number;
}

export interface MonthlyFinancialSummary {
  /** YYYY-MM key for the current month (null during SSR prerender) */
  monthKey: string | null;
  /** Human-readable month label, e.g. "December 2026" */
  monthLabel: string;
  income: number;
  expense: number;
  balance: number;
  incomeCount: number;
  expenseCount: number;
  count: number;
}

export interface FinancialOverviewSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  totalCount: number;
  incomeCount: number;
  expenseCount: number;
  monthly: MonthlyFinancialSummary;
}
