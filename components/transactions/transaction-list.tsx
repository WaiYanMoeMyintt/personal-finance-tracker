"use client";

import * as React from "react";
import Link from "next/link";
import { format, isToday, isYesterday, parseISO } from "date-fns";
import {
  AlertCircle,
  Pencil,
  Plus,
  ReceiptText,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CategoryIconBadge } from "@/components/transactions/category-icon";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatSignedCurrency } from "@/lib/categories";
import type { Transaction, TransactionFilter } from "@/types/transaction";

interface TransactionListProps {
  showFilterTabs?: boolean;
  limit?: number;
  showHeader?: boolean;
  showAddButtonInHeader?: boolean;
}

export function TransactionList({
  showFilterTabs = true,
  limit,
  showHeader = true,
  showAddButtonInHeader = false,
}: TransactionListProps) {
  const {
    transactions,
    storageWarning,
    openAddModal,
    openEditModal,
    requestDelete,
  } = useTransactions();
  const { t, getCategoryLabel } = useLanguage();

  const [filter, setFilter] = React.useState<TransactionFilter>("all");

  const filteredTransactions = React.useMemo(() => {
    const matching =
      filter === "all"
        ? transactions
        : transactions.filter((tx) => tx.type === filter);
    return limit ? matching.slice(0, limit) : matching;
  }, [transactions, filter, limit]);

  const grouped = React.useMemo(() => {
    const groups: Array<{ dateKey: string; label: string; items: Transaction[] }> =
      [];
    const indexByDate = new Map<string, number>();

    for (const tx of filteredTransactions) {
      const existingIdx = indexByDate.get(tx.date);
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push(tx);
      } else {
        const parsed = parseISO(tx.date);
        const label = isToday(parsed)
          ? t.common.today
          : isYesterday(parsed)
            ? t.common.yesterday
            : format(parsed, "dd MMM yyyy");
        indexByDate.set(tx.date, groups.length);
        groups.push({
          dateKey: tx.date,
          label,
          items: [tx],
        });
      }
    }

    return groups;
  }, [filteredTransactions, t.common.today, t.common.yesterday]);

  const filterTabs: Array<{ value: TransactionFilter; label: string }> = [
    { value: "all", label: t.common.all },
    { value: "income", label: t.common.income },
    { value: "expense", label: t.common.expense },
  ];

  return (
    <section
      aria-label={t.overview.recentTransactions}
      className="animate-fade-up delay-150 space-y-3.5"
    >
      {showHeader && (
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.overview.recentTransactions}
          </h2>
          <div className="flex items-center gap-3">
            {showAddButtonInHeader && (
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => openAddModal()}
              >
                <Plus className="size-3.5" />
                <span>{t.common.add}</span>
              </Button>
            )}
            <Link
              href="/transactions"
              className="text-xs font-semibold text-primary transition-colors hover:text-primary/80"
            >
              {t.common.seeAll}
            </Link>
          </div>
        </div>
      )}

      {storageWarning && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800"
        >
          <AlertCircle className="size-4 shrink-0" />
          <span>{storageWarning}</span>
        </div>
      )}

      {/* Segmented Filter Tabs */}
      {showFilterTabs && (
        <div
          role="tablist"
          aria-label="Filter transactions by type"
          className="grid grid-cols-3 rounded-full border border-border/80 bg-white/90 p-1 fintech-card-shadow"
        >
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.value)}
                className={cn(
                  "flex h-9 cursor-pointer items-center justify-center rounded-full text-xs font-semibold transition-all duration-200",
                  isSelected
                    ? "primary-pill-gradient text-white"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State or Date-grouped Transaction Cards */}
      {grouped.length === 0 ? (
        <Card className="flex flex-col items-center justify-center px-6 py-10 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#EFEAFE] text-primary">
            <ReceiptText className="size-6" />
          </div>
          <h3 className="mt-3.5 text-sm font-semibold text-foreground">
            {transactions.length === 0
              ? t.transactionsUi.noTransactionsTitle
              : t.transactionsUi.noFilteredTitle}
          </h3>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
            {transactions.length === 0
              ? t.transactionsUi.noTransactionsDesc
              : t.transactionsUi.noFilteredDesc}
          </p>
          <Button
            type="button"
            variant="gradient"
            size="sm"
            className="mt-4 rounded-full px-4"
            onClick={() =>
              openAddModal(filter === "income" ? "income" : "expense")
            }
          >
            <Plus className="size-4" />
            <span>
              {filter === "income"
                ? t.transactionsUi.addIncomeCta
                : filter === "expense"
                  ? t.transactionsUi.addExpenseCta
                  : t.nav.addTransaction}
            </span>
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {grouped.map((group) => (
            <div key={group.dateKey} className="space-y-2">
              <p className="px-1 text-xs font-semibold text-muted-foreground">
                {group.label}
              </p>
              <Card className="divide-y divide-border/70 overflow-hidden p-1.5">
                {group.items.map((tx) => (
                  <div
                    key={tx.id}
                    className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-3 transition-colors duration-200 hover:bg-[#F7F6FD] sm:px-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <CategoryIconBadge
                        type={tx.type}
                        category={tx.category}
                        size="md"
                        className="group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {tx.note || getCategoryLabel(tx.category)}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {getCategoryLabel(tx.category)} ·{" "}
                          {tx.type === "income"
                            ? t.common.income
                            : t.common.expense}{" "}
                          · {format(parseISO(tx.date), "dd MMM yyyy")}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                      <span
                        className={cn(
                          "tabular-nums text-sm font-semibold",
                          tx.type === "income"
                            ? "text-[#18A572]"
                            : "text-[#DF5B57]"
                        )}
                      >
                        {formatSignedCurrency(tx.amount, tx.type)}
                      </span>

                      <div className="flex items-center gap-0.5 pl-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`${t.common.edit} ${tx.category}`}
                          title={t.common.edit}
                          onClick={() => openEditModal(tx)}
                          className="text-muted-foreground hover:bg-[#EEECFF] hover:text-primary"
                        >
                          <Pencil className="size-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`${t.common.delete} ${tx.category}`}
                          title={t.common.delete}
                          onClick={() => requestDelete(tx)}
                          className="text-muted-foreground hover:bg-[#FDECEC] hover:text-[#DF5B57]"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
