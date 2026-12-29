"use client";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatMMK } from "@/lib/categories";

export function IncomeExpenseSummaryCards() {
  const { summary } = useTransactions();
  const { t } = useLanguage();

  return (
    <section
      aria-label="Income and expense summary"
      className="animate-fade-up delay-75 grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {/* Income Summary Card */}
      <Card interactive className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <IconBadge tone="mint" shape="circle" size="md">
              <ArrowDownLeft />
            </IconBadge>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                {t.overview.incomeSummary}
              </p>
              <p className="text-[11px] text-muted-foreground/80">
                {t.overview.allTimeTotal}
              </p>
            </div>
          </div>

          <Badge variant="income">
            {summary.incomeCount}{" "}
            {summary.incomeCount === 1 ? t.common.entry : t.common.entries}
          </Badge>
        </div>

        <p className="tabular-nums mt-4 truncate text-xl font-bold tracking-tight text-[#18A572] sm:text-[22px]">
          +{formatMMK(summary.totalIncome)}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3 text-xs">
          <span className="truncate text-muted-foreground">
            {summary.monthly.monthLabel}
          </span>
          <span className="tabular-nums shrink-0 font-semibold text-foreground">
            +{formatMMK(summary.monthly.income)}
          </span>
        </div>
      </Card>

      {/* Expense Summary Card */}
      <Card interactive className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <IconBadge tone="orange" shape="circle" size="md">
              <ArrowUpRight />
            </IconBadge>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                {t.overview.expenseSummary}
              </p>
              <p className="text-[11px] text-muted-foreground/80">
                {t.overview.allTimeTotal}
              </p>
            </div>
          </div>

          <Badge variant="expense">
            {summary.expenseCount}{" "}
            {summary.expenseCount === 1 ? t.common.entry : t.common.entries}
          </Badge>
        </div>

        <p className="tabular-nums mt-4 truncate text-xl font-bold tracking-tight text-[#DF5B57] sm:text-[22px]">
          -{formatMMK(summary.totalExpense)}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3 text-xs">
          <span className="truncate text-muted-foreground">
            {summary.monthly.monthLabel}
          </span>
          <span className="tabular-nums shrink-0 font-semibold text-foreground">
            -{formatMMK(summary.monthly.expense)}
          </span>
        </div>
      </Card>
    </section>
  );
}
