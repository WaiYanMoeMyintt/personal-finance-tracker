"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  Info,
  Plus,
  Wallet,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { CategoryIconBadge } from "@/components/transactions/category-icon";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatMMK, formatSignedNetCurrency } from "@/lib/categories";
import type { FinancialInsightsData } from "@/types/insights";

interface InsightsSummaryCardsProps {
  insights: FinancialInsightsData;
}

export function InsightsSummaryCards({ insights }: InsightsSummaryCardsProps) {
  const { openAddModal } = useTransactions();
  const { language, t, getCategoryLabel } = useLanguage();
  const {
    period,
    totalIncome,
    totalExpense,
    remainingBalance,
    incomeCount,
    expenseCount,
    transactionCount,
    highestSpendingCategory,
  } = insights;

  const balanceBadge =
    remainingBalance > 0
      ? { label: t.overview.surplus, variant: "income" as const }
      : remainingBalance < 0
        ? { label: t.overview.deficit, variant: "expense" as const }
        : { label: t.overview.balanced, variant: "secondary" as const };

  return (
    <section
      aria-label="Period financial summary"
      className="animate-fade-up delay-75 space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Income */}
        <Card interactive className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <IconBadge tone="mint" size="sm">
              <ArrowDownLeft />
            </IconBadge>
            <Badge variant="income">
              {incomeCount}{" "}
              {incomeCount === 1 ? t.common.entry : t.common.entries}
            </Badge>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {t.insightsUi.periodIncome}
          </p>
          <p className="tabular-nums mt-1 truncate text-lg font-bold text-[#18A572] sm:text-xl">
            +{formatMMK(totalIncome)}
          </p>
        </Card>

        {/* Total Expenses */}
        <Card interactive className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <IconBadge tone="orange" size="sm">
              <ArrowUpRight />
            </IconBadge>
            <Badge variant="expense">
              {expenseCount}{" "}
              {expenseCount === 1 ? t.common.entry : t.common.entries}
            </Badge>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {t.insightsUi.periodExpenses}
          </p>
          <p className="tabular-nums mt-1 truncate text-lg font-bold text-[#DF5B57] sm:text-xl">
            -{formatMMK(totalExpense)}
          </p>
        </Card>

        {/* Remaining Balance */}
        <Card interactive className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <IconBadge tone="purple" size="sm">
              <Wallet />
            </IconBadge>
            <Badge variant={balanceBadge.variant}>{balanceBadge.label}</Badge>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {t.insightsUi.remainingBalance}
          </p>
          <p
            className={cn(
              "tabular-nums mt-1 truncate text-lg font-bold sm:text-xl",
              remainingBalance > 0
                ? "text-[#18A572]"
                : remainingBalance < 0
                  ? "text-[#DF5B57]"
                  : "text-foreground"
            )}
          >
            {formatSignedNetCurrency(remainingBalance)}
          </p>
        </Card>

        {/* Highest Spending Category */}
        <Card interactive className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            {highestSpendingCategory ? (
              <CategoryIconBadge
                type="expense"
                category={highestSpendingCategory.category}
                size="sm"
              />
            ) : (
              <IconBadge tone="amber" size="sm">
                <Award />
              </IconBadge>
            )}
            <Badge variant="secondary">
              {highestSpendingCategory
                ? `${highestSpendingCategory.percentage}% ${t.insightsUi.ofSpend}`
                : t.insightsUi.topCategory}
            </Badge>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {t.insightsUi.highestSpending}
          </p>
          {highestSpendingCategory ? (
            <div className="mt-1">
              <p className="truncate text-base font-bold text-foreground">
                {getCategoryLabel(highestSpendingCategory.category)}
              </p>
              <p className="tabular-nums truncate text-xs font-semibold text-[#DF5B57]">
                {formatMMK(highestSpendingCategory.amount)}
              </p>
            </div>
          ) : (
            <p className="mt-1 text-sm font-semibold text-muted-foreground">
              {t.insightsUi.noExpensesYet}
            </p>
          )}
        </Card>
      </div>

      {/* Simple Data-Driven Summary Banner (Strictly Factual, No AI Advice) */}
      <Card className="border-primary/12 bg-gradient-to-r from-[#F6F4FF] via-white to-[#F2F6FF] p-4">
        {transactionCount === 0 ? (
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Info className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {t.insightsUi.noPeriodDataTitle} ({period.label})
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t.insightsUi.noPeriodDataDesc}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="gradient"
              size="sm"
              className="shrink-0 rounded-full px-4"
              onClick={() => openAddModal()}
            >
              <Plus className="size-3.5" />
              <span>{t.nav.addTransaction}</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Info className="size-4" />
            </span>
            {language === "my" ? (
              <p className="text-xs leading-relaxed text-foreground/85 sm:text-[13px]">
                <span className="font-semibold text-foreground">
                  {period.label}
                </span>{" "}
                ကာလအတွင်း မှတ်တမ်း{" "}
                <span className="font-semibold text-foreground">
                  {transactionCount} ခု
                </span>{" "}
                ရှိပြီး စုစုပေါင်းဝင်ငွေ{" "}
                <span className="tabular-nums font-semibold text-[#18A572]">
                  {formatMMK(totalIncome)}
                </span>{" "}
                နှင့် အသုံးစရိတ်{" "}
                <span className="tabular-nums font-semibold text-[#DF5B57]">
                  {formatMMK(totalExpense)}
                </span>{" "}
                ရှိပါသည်
                {highestSpendingCategory ? (
                  <>
                    {" "}
                    (အများဆုံးသုံးစွဲသည့်ကဏ္ဍ -{" "}
                    <span className="font-semibold text-foreground">
                      {getCategoryLabel(highestSpendingCategory.category)}
                    </span>{" "}
                    <span className="tabular-nums font-semibold">
                      {highestSpendingCategory.percentage}%
                    </span>
                    )
                  </>
                ) : null}
                ။ လက်ကျန်ငွေ{" "}
                <span
                  className={cn(
                    "tabular-nums font-semibold",
                    remainingBalance >= 0 ? "text-[#18A572]" : "text-[#DF5B57]"
                  )}
                >
                  {formatSignedNetCurrency(remainingBalance)}
                </span>{" "}
                ဖြစ်ပါသည်။
              </p>
            ) : (
              <p className="text-xs leading-relaxed text-foreground/85 sm:text-[13px]">
                For{" "}
                <span className="font-semibold text-foreground">
                  {period.label}
                </span>
                , you recorded{" "}
                <span className="font-semibold text-foreground">
                  {transactionCount}{" "}
                  {transactionCount === 1 ? "transaction" : "transactions"}
                </span>{" "}
                totalling{" "}
                <span className="tabular-nums font-semibold text-[#18A572]">
                  {formatMMK(totalIncome)}
                </span>{" "}
                in income and{" "}
                <span className="tabular-nums font-semibold text-[#DF5B57]">
                  {formatMMK(totalExpense)}
                </span>{" "}
                in expenses
                {highestSpendingCategory ? (
                  <>
                    , with{" "}
                    <span className="font-semibold text-foreground">
                      {highestSpendingCategory.category}
                    </span>{" "}
                    as the largest expense category (
                    <span className="tabular-nums font-semibold">
                      {highestSpendingCategory.percentage}%
                    </span>
                    )
                  </>
                ) : null}
                . Remaining balance:{" "}
                <span
                  className={cn(
                    "tabular-nums font-semibold",
                    remainingBalance >= 0 ? "text-[#18A572]" : "text-[#DF5B57]"
                  )}
                >
                  {formatSignedNetCurrency(remainingBalance)}
                </span>
                .
              </p>
            )}
          </div>
        )}
      </Card>
    </section>
  );
}
