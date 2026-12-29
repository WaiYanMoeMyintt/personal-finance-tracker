import { format } from "date-fns";
import type {
  FinancialOverviewSummary,
  Transaction,
} from "@/types/transaction";

export interface CurrentMonthInfo {
  monthKey: string;
  monthLabel: string;
}

let cachedMonthKey: string | null = null;
let cachedMonthInfo: CurrentMonthInfo | null = null;

/**
 * Returns a referentially stable snapshot of the current calendar month on the client.
 * Safe for useSyncExternalStore without evaluating new Date() during SSR prerender.
 */
export function getCurrentMonthSnapshot(): CurrentMonthInfo | null {
  if (typeof window === "undefined") {
    return null;
  }

  const now = new Date();
  const nextKey = format(now, "yyyy-MM");

  if (cachedMonthKey === nextKey && cachedMonthInfo !== null) {
    return cachedMonthInfo;
  }

  cachedMonthKey = nextKey;
  cachedMonthInfo = {
    monthKey: nextKey,
    monthLabel: format(now, "MMMM yyyy"),
  };

  return cachedMonthInfo;
}

export function getCurrentMonthServerSnapshot(): CurrentMonthInfo | null {
  return null;
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculateFinancialSummary(
  transactions: readonly Transaction[],
  currentMonth: CurrentMonthInfo | null
): FinancialOverviewSummary {
  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  let monthlyIncome = 0;
  let monthlyExpense = 0;
  let monthlyIncomeCount = 0;
  let monthlyExpenseCount = 0;

  const monthKey = currentMonth?.monthKey ?? null;

  for (const tx of transactions) {
    const inCurrentMonth =
      monthKey !== null && tx.date.startsWith(`${monthKey}-`);

    if (tx.type === "income") {
      totalIncome += tx.amount;
      incomeCount += 1;
      if (inCurrentMonth) {
        monthlyIncome += tx.amount;
        monthlyIncomeCount += 1;
      }
    } else {
      totalExpense += tx.amount;
      expenseCount += 1;
      if (inCurrentMonth) {
        monthlyExpense += tx.amount;
        monthlyExpenseCount += 1;
      }
    }
  }

  totalIncome = roundMoney(totalIncome);
  totalExpense = roundMoney(totalExpense);
  monthlyIncome = roundMoney(monthlyIncome);
  monthlyExpense = roundMoney(monthlyExpense);

  return {
    totalBalance: roundMoney(totalIncome - totalExpense),
    totalIncome,
    totalExpense,
    totalCount: transactions.length,
    incomeCount,
    expenseCount,
    monthly: {
      monthKey,
      monthLabel: currentMonth?.monthLabel ?? "This Month",
      income: monthlyIncome,
      expense: monthlyExpense,
      balance: roundMoney(monthlyIncome - monthlyExpense),
      incomeCount: monthlyIncomeCount,
      expenseCount: monthlyExpenseCount,
      count: monthlyIncomeCount + monthlyExpenseCount,
    },
  };
}
