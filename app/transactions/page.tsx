"use client";

import { ArrowDownLeft, ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TransactionList } from "@/components/transactions/transaction-list";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatCurrency } from "@/lib/categories";

export default function TransactionsPage() {
  const { totals, openAddModal } = useTransactions();
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Compact Income & Expense Summary + Add Action */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="flex items-center gap-3 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E4F8EF] text-[#18A572]">
            <ArrowDownLeft className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-foreground">
              {t.overview.totalIncome}
            </p>
            <p className="tabular-nums truncate text-base font-bold text-[#18A572]">
              +{formatCurrency(totals.income)}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-3 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FDECEC] text-[#DF5B57]">
            <ArrowUpRight className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-foreground">
              {t.overview.totalExpenses}
            </p>
            <p className="tabular-nums truncate text-base font-bold text-[#DF5B57]">
              -{formatCurrency(totals.expense)}
            </p>
          </div>
        </Card>

        <Card className="flex items-center justify-between gap-3 p-4 sm:flex-col sm:items-stretch sm:justify-center">
          <div className="sm:hidden">
            <p className="text-[11px] font-medium text-muted-foreground">
              {t.common.records}
            </p>
            <p className="tabular-nums text-base font-bold text-foreground">
              {totals.count}
            </p>
          </div>
          <Button
            type="button"
            variant="gradient"
            size="lg"
            className="rounded-2xl sm:w-full"
            onClick={() => openAddModal()}
          >
            <Plus className="size-4 stroke-[2.5]" />
            <span>{t.nav.addTransaction}</span>
          </Button>
        </Card>
      </div>

      {/* Full Interactive Transaction History */}
      <TransactionList showFilterTabs={true} showHeader={false} />
    </div>
  );
}
