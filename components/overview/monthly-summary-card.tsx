"use client";

import { ArrowDownLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatMMK, formatSignedNetCurrency } from "@/lib/categories";

export function MonthlySummaryCard() {
  const { summary } = useTransactions();
  const { t } = useLanguage();
  const { monthly } = summary;

  const spentRatio =
    monthly.income > 0
      ? Math.min(100, Math.round((monthly.expense / monthly.income) * 100))
      : monthly.expense > 0
        ? 100
        : 0;

  const statusBadge =
    monthly.balance > 0
      ? { label: t.overview.surplus, variant: "income" as const }
      : monthly.balance < 0
        ? { label: t.overview.overSpent, variant: "expense" as const }
        : { label: t.overview.balanced, variant: "secondary" as const };

  return (
    <section
      aria-label={t.overview.monthlySummary}
      className="animate-fade-up delay-150 space-y-3"
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
          {t.overview.monthlySummary}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-white/90 px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
          <CalendarDays className="size-3.5 text-primary" />
          <span>{monthly.monthLabel}</span>
        </span>
      </div>

      <Card interactive className="space-y-4 p-5">
        {/* Monthly Remaining Balance Highlight */}
        <div className="rounded-2xl border border-primary/12 bg-gradient-to-br from-[#F5F3FF] to-[#EEF4FF] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {t.overview.monthlyRemainingBalance}
            </span>
            <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
          </div>

          <p
            className={cn(
              "tabular-nums mt-1.5 truncate text-2xl font-bold tracking-tight",
              monthly.balance > 0
                ? "text-[#18A572]"
                : monthly.balance < 0
                  ? "text-[#DF5B57]"
                  : "text-foreground"
            )}
          >
            {formatSignedNetCurrency(monthly.balance)}
          </p>

          <p className="mt-1 text-[11px] text-muted-foreground">
            {monthly.count === 0
              ? t.overview.noRecordsYet
              : `${monthly.count} ${monthly.count === 1 ? t.common.transaction : t.common.transactions} · ${monthly.monthLabel}`}
          </p>
        </div>

        {/* Monthly Income & Expense Breakdown Rows */}
        <div className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-[#FAF9FE]/70 px-3.5">
          <div className="flex items-center justify-between gap-3 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <IconBadge tone="mint" size="sm">
                <ArrowDownLeft />
              </IconBadge>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {t.overview.monthlyIncome}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {monthly.incomeCount}{" "}
                  {monthly.incomeCount === 1
                    ? t.overview.incomeEntry
                    : t.overview.incomeEntries}
                </p>
              </div>
            </div>
            <span className="tabular-nums shrink-0 text-sm font-semibold text-[#18A572]">
              +{formatMMK(monthly.income)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <IconBadge tone="orange" size="sm">
                <ArrowUpRight />
              </IconBadge>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {t.overview.monthlyExpenses}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {monthly.expenseCount}{" "}
                  {monthly.expenseCount === 1
                    ? t.overview.expenseEntry
                    : t.overview.expenseEntries}
                </p>
              </div>
            </div>
            <span className="tabular-nums shrink-0 text-sm font-semibold text-[#DF5B57]">
              -{formatMMK(monthly.expense)}
            </span>
          </div>
        </div>

        {/* Simple Monthly Spending Share Indicator */}
        <div className="space-y-2 pt-0.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">
              {t.overview.monthlySpendingRatio}
            </span>
            <span className="tabular-nums font-semibold text-foreground">
              {monthly.income > 0 ? `${spentRatio}%` : "—"}
            </span>
          </div>
          <Progress
            value={spentRatio}
            tone={monthly.balance < 0 ? "purple" : "blue"}
            size="sm"
          />
        </div>
      </Card>
    </section>
  );
}
