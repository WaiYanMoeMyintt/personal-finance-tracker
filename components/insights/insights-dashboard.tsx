"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { endOfMonth, format, parse, startOfMonth, subMonths } from "date-fns";
import { CategoryDonutChart } from "@/components/insights/category-donut-chart";
import { DateFilterBar } from "@/components/insights/date-filter-bar";
import { IncomeVsExpenseChart } from "@/components/insights/income-vs-expense-chart";
import { InsightsSummaryCards } from "@/components/insights/insights-summary-cards";
import { SpendingTrendChart } from "@/components/insights/spending-trend-chart";
import { useTransactions } from "@/hooks/use-transactions";
import {
  calculateFinancialInsights,
  resolveInsightsPeriod,
} from "@/lib/financial-insights";
import {
  getCurrentMonthServerSnapshot,
  getCurrentMonthSnapshot,
} from "@/lib/financial-summary";
import type {
  InsightsDateFilterState,
  InsightsFilterMode,
} from "@/types/insights";

const emptySubscribe = () => () => {};

export function InsightsDashboard() {
  const { transactions } = useTransactions();
  const currentMonth = useSyncExternalStore(
    emptySubscribe,
    getCurrentMonthSnapshot,
    getCurrentMonthServerSnapshot
  );

  const [mode, setMode] = React.useState<InsightsFilterMode>("last-6-months");
  const [selectedMonthOverride, setSelectedMonthOverride] = React.useState<
    string | null
  >(null);
  const [customStartOverride, setCustomStartOverride] = React.useState<
    string | null
  >(null);
  const [customEndOverride, setCustomEndOverride] = React.useState<
    string | null
  >(null);

  const defaultMonthKey = currentMonth?.monthKey ?? "2026-01";
  const defaultAnchor = React.useMemo(
    () => parse(`${defaultMonthKey}-01`, "yyyy-MM-dd", new Date(2026, 0, 1)),
    [defaultMonthKey]
  );

  const filterState = React.useMemo<InsightsDateFilterState>(() => {
    const defaultStart = format(
      startOfMonth(subMonths(defaultAnchor, 2)),
      "yyyy-MM-dd"
    );
    const defaultEnd = format(endOfMonth(defaultAnchor), "yyyy-MM-dd");

    return {
      mode,
      selectedMonth: selectedMonthOverride ?? defaultMonthKey,
      customStart: customStartOverride ?? defaultStart,
      customEnd: customEndOverride ?? defaultEnd,
    };
  }, [
    mode,
    selectedMonthOverride,
    customStartOverride,
    customEndOverride,
    defaultMonthKey,
    defaultAnchor,
  ]);

  const handleFilterChange = React.useCallback(
    (next: InsightsDateFilterState) => {
      setMode(next.mode);
      setSelectedMonthOverride(next.selectedMonth);
      setCustomStartOverride(next.customStart);
      setCustomEndOverride(next.customEnd);
    },
    []
  );

  const period = React.useMemo(
    () => resolveInsightsPeriod(filterState, currentMonth),
    [filterState, currentMonth]
  );

  const insights = React.useMemo(
    () => calculateFinancialInsights(transactions, period),
    [transactions, period]
  );

  return (
    <div className="space-y-6">
      <DateFilterBar
        value={filterState}
        periodLabel={insights.period.label}
        onChange={handleFilterChange}
      />

      <InsightsSummaryCards insights={insights} />

      {/* Income vs Expenses (Bar) & Monthly Spending Trends (Line) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <IncomeVsExpenseChart
          data={insights.monthlyComparison}
          hasData={insights.transactionCount > 0}
        />
        <SpendingTrendChart
          data={insights.spendingTrend}
          granularity={insights.trendGranularity}
          hasExpenses={insights.expenseCount > 0}
        />
      </div>

      {/* Spending by Category (Donut + Breakdown) */}
      <CategoryDonutChart
        categories={insights.categoryBreakdown}
        totalExpense={insights.totalExpense}
      />
    </div>
  );
}
