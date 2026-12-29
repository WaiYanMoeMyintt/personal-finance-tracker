export type InsightsFilterMode =
  | "this-month"
  | "last-3-months"
  | "last-6-months"
  | "this-year"
  | "month"
  | "custom";

export interface InsightsDateFilterState {
  mode: InsightsFilterMode;
  /** YYYY-MM string used when mode === "month" */
  selectedMonth: string;
  /** YYYY-MM-DD strings used when mode === "custom" */
  customStart: string;
  customEnd: string;
}

export interface ResolvedDatePeriod {
  startIso: string;
  endIso: string;
  label: string;
  monthKeys: string[];
  isSingleMonth: boolean;
}

export interface MonthlyComparisonPoint {
  monthKey: string;
  label: string;
  fullLabel: string;
  income: number;
  expense: number;
  balance: number;
}

export interface SpendingTrendPoint {
  key: string;
  label: string;
  fullLabel: string;
  expense: number;
}

export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
  count: number;
  color: string;
}

export interface FinancialInsightsData {
  period: ResolvedDatePeriod;
  totalIncome: number;
  totalExpense: number;
  remainingBalance: number;
  incomeCount: number;
  expenseCount: number;
  transactionCount: number;
  highestSpendingCategory: CategoryBreakdownItem | null;
  monthlyComparison: MonthlyComparisonPoint[];
  spendingTrend: SpendingTrendPoint[];
  trendGranularity: "monthly" | "daily";
  categoryBreakdown: CategoryBreakdownItem[];
}
