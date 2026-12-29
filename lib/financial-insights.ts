import {
  eachDayOfInterval,
  eachMonthOfInterval,
  endOfMonth,
  endOfYear,
  format,
  isAfter,
  isValid,
  parse,
  parseISO,
  startOfMonth,
  startOfYear,
  subMonths,
} from "date-fns";
import { getCategoryMeta } from "@/lib/categories";
import type { CurrentMonthInfo } from "@/lib/financial-summary";
import type { IconTone } from "@/lib/mock-data";
import type {
  CategoryBreakdownItem,
  FinancialInsightsData,
  InsightsDateFilterState,
  MonthlyComparisonPoint,
  ResolvedDatePeriod,
  SpendingTrendPoint,
} from "@/types/insights";
import type { Transaction } from "@/types/transaction";

export const EXPENSE_CATEGORY_COLORS: Record<string, string> = {
  Food: "#F57C2D",
  Transport: "#3B82F6",
  Rent: "#6C5CE7",
  Shopping: "#9B6BFF",
  Health: "#1EA975",
  Education: "#14A8B0",
  "Phone Bill": "#E5A910",
  Other: "#8E8CA8",
};

const TONE_CHART_COLORS: Record<IconTone, string> = {
  purple: "#7B5CF6",
  mint: "#1EA975",
  blue: "#3B82F6",
  orange: "#F57C2D",
  amber: "#E5A910",
  teal: "#14A8B0",
  green: "#28B45E",
};

function getExpenseCategoryColor(category: string): string {
  if (EXPENSE_CATEGORY_COLORS[category]) {
    return EXPENSE_CATEGORY_COLORS[category];
  }
  const meta = getCategoryMeta("expense", category);
  return TONE_CHART_COLORS[meta.tone] ?? "#7B5CF6";
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function parseMonthKey(monthKey: string, fallback: Date): Date {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) return fallback;
  const parsed = parse(`${monthKey}-01`, "yyyy-MM-dd", fallback);
  return isValid(parsed) ? parsed : fallback;
}

function parseSafeIso(isoDate: string, fallback: Date): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return fallback;
  const parsed = parseISO(isoDate);
  return isValid(parsed) ? parsed : fallback;
}

export function resolveInsightsPeriod(
  filter: InsightsDateFilterState,
  currentMonth: CurrentMonthInfo | null
): ResolvedDatePeriod {
  const anchor = currentMonth
    ? parseMonthKey(currentMonth.monthKey, new Date(2026, 0, 1))
    : new Date(2026, 0, 1);

  let startDate: Date;
  let endDate: Date;

  switch (filter.mode) {
    case "this-month": {
      startDate = startOfMonth(anchor);
      endDate = endOfMonth(anchor);
      break;
    }
    case "last-3-months": {
      startDate = startOfMonth(subMonths(anchor, 2));
      endDate = endOfMonth(anchor);
      break;
    }
    case "last-6-months": {
      startDate = startOfMonth(subMonths(anchor, 5));
      endDate = endOfMonth(anchor);
      break;
    }
    case "this-year": {
      startDate = startOfYear(anchor);
      endDate = endOfYear(anchor);
      break;
    }
    case "month": {
      const target = parseMonthKey(filter.selectedMonth, anchor);
      startDate = startOfMonth(target);
      endDate = endOfMonth(target);
      break;
    }
    case "custom": {
      const rawStart = parseSafeIso(filter.customStart, startOfMonth(anchor));
      const rawEnd = parseSafeIso(filter.customEnd, endOfMonth(anchor));
      if (isAfter(rawStart, rawEnd)) {
        startDate = rawEnd;
        endDate = rawStart;
      } else {
        startDate = rawStart;
        endDate = rawEnd;
      }
      break;
    }
  }

  const startIso = format(startDate, "yyyy-MM-dd");
  const endIso = format(endDate, "yyyy-MM-dd");

  const monthDates = eachMonthOfInterval({
    start: startOfMonth(startDate),
    end: startOfMonth(endDate),
  });
  const monthKeys = monthDates.map((d) => format(d, "yyyy-MM"));
  const isSingleMonth = monthKeys.length === 1;

  let label: string;
  if (filter.mode === "this-month" || filter.mode === "month") {
    label = format(startDate, "MMMM yyyy");
  } else if (filter.mode === "this-year") {
    label = format(startDate, "yyyy");
  } else if (filter.mode === "custom") {
    label = `${format(startDate, "dd MMM yyyy")} – ${format(endDate, "dd MMM yyyy")}`;
  } else {
    label = `${format(startDate, "MMM yyyy")} – ${format(endDate, "MMM yyyy")}`;
  }

  return {
    startIso,
    endIso,
    label,
    monthKeys,
    isSingleMonth,
  };
}

export function formatCompactMMK(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000_000) {
    return `${sign}${(abs / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (abs >= 1_000_000) {
    return `${sign}${(abs / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (abs >= 1_000) {
    return `${sign}${(abs / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return `${sign}${abs}`;
}

export function calculateFinancialInsights(
  transactions: readonly Transaction[],
  period: ResolvedDatePeriod
): FinancialInsightsData {
  // Filter transactions strictly within [startIso, endIso]
  const inPeriod = transactions.filter(
    (tx) => tx.date >= period.startIso && tx.date <= period.endIso
  );

  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  // Prepare monthly comparison buckets for every month in the selected range
  const monthBucketMap = new Map<string, { income: number; expense: number }>();
  for (const key of period.monthKeys) {
    monthBucketMap.set(key, { income: 0, expense: 0 });
  }

  // Expense category aggregation
  const categoryMap = new Map<string, { amount: number; count: number }>();

  // Daily expense aggregation (used for single-month trend lines)
  const dailyExpenseMap = new Map<string, number>();

  for (const tx of inPeriod) {
    const monthKey = tx.date.slice(0, 7);
    const bucket = monthBucketMap.get(monthKey);

    if (tx.type === "income") {
      totalIncome += tx.amount;
      incomeCount += 1;
      if (bucket) {
        bucket.income += tx.amount;
      }
    } else {
      totalExpense += tx.amount;
      expenseCount += 1;
      if (bucket) {
        bucket.expense += tx.amount;
      }

      const categoryKey = tx.category;
      const existing = categoryMap.get(categoryKey);
      if (existing) {
        existing.amount += tx.amount;
        existing.count += 1;
      } else {
        categoryMap.set(categoryKey, { amount: tx.amount, count: 1 });
      }

      dailyExpenseMap.set(
        tx.date,
        (dailyExpenseMap.get(tx.date) ?? 0) + tx.amount
      );
    }
  }

  totalIncome = roundMoney(totalIncome);
  totalExpense = roundMoney(totalExpense);
  const remainingBalance = roundMoney(totalIncome - totalExpense);

  const monthlyComparison: MonthlyComparisonPoint[] = period.monthKeys.map(
    (monthKey) => {
      const bucket = monthBucketMap.get(monthKey) ?? { income: 0, expense: 0 };
      const dateObj = parse(`${monthKey}-01`, "yyyy-MM-dd", new Date(2026, 0, 1));
      const income = roundMoney(bucket.income);
      const expense = roundMoney(bucket.expense);
      return {
        monthKey,
        label: format(dateObj, "MMM"),
        fullLabel: format(dateObj, "MMMM yyyy"),
        income,
        expense,
        balance: roundMoney(income - expense),
      };
    }
  );

  // Build trend points: monthly over multi-month ranges, or daily within a single month
  let trendGranularity: "monthly" | "daily" = "monthly";
  let spendingTrend: SpendingTrendPoint[];

  if (period.isSingleMonth) {
    trendGranularity = "daily";
    const days = eachDayOfInterval({
      start: parseISO(period.startIso),
      end: parseISO(period.endIso),
    });
    spendingTrend = days.map((day) => {
      const iso = format(day, "yyyy-MM-dd");
      return {
        key: iso,
        label: format(day, "d"),
        fullLabel: format(day, "dd MMM yyyy"),
        expense: roundMoney(dailyExpenseMap.get(iso) ?? 0),
      };
    });
  } else {
    spendingTrend = monthlyComparison.map((point) => ({
      key: point.monthKey,
      label: point.label,
      fullLabel: point.fullLabel,
      expense: point.expense,
    }));
  }

  // Category breakdown sorted highest-to-lowest
  const categoryBreakdown: CategoryBreakdownItem[] = Array.from(
    categoryMap.entries()
  )
    .map(([category, stats]) => {
      const amount = roundMoney(stats.amount);
      const percentage =
        totalExpense > 0
          ? Math.round((amount / totalExpense) * 1000) / 10
          : 0;
      return {
        category,
        amount,
        percentage,
        count: stats.count,
        color: getExpenseCategoryColor(category),
      };
    })
    .sort((a, b) => b.amount - a.amount);

  const highestSpendingCategory = categoryBreakdown[0] ?? null;

  return {
    period,
    totalIncome,
    totalExpense,
    remainingBalance,
    incomeCount,
    expenseCount,
    transactionCount: inPeriod.length,
    highestSpendingCategory,
    monthlyComparison,
    spendingTrend,
    trendGranularity,
    categoryBreakdown,
  };
}
