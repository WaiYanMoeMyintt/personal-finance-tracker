"use client";

import * as React from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { formatMMK } from "@/lib/categories";

export function BalanceCard() {
  const { summary } = useTransactions();
  const { t } = useLanguage();
  const [hidden, setHidden] = React.useState(false);

  const displayBalance = hidden
    ? "•••••• MMK"
    : formatMMK(summary.totalBalance);
  const displayIncome = hidden ? "•••• MMK" : formatMMK(summary.totalIncome);
  const displayExpense = hidden ? "•••• MMK" : formatMMK(summary.totalExpense);

  return (
    <section
      aria-label={t.overview.totalBalance}
      className="balance-hero-gradient animate-fade-up relative overflow-hidden rounded-[26px] p-5 text-white sm:p-6"
    >
      {/* Ambient soft light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-8 size-44 rounded-full bg-white/18 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-12 size-40 rounded-full bg-[#64C7FF]/22 blur-2xl"
      />

      <div className="relative flex items-center justify-between gap-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 text-sm font-medium text-white/85">
            <span>{t.overview.totalBalance}</span>
            <button
              type="button"
              onClick={() => setHidden((prev) => !prev)}
              aria-label={hidden ? "Show balance" : "Hide balance"}
              className="inline-flex cursor-pointer items-center justify-center rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              {hidden ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>

          <p className="tabular-nums truncate text-[28px] leading-tight font-bold tracking-tight sm:text-[34px]">
            {displayBalance}
          </p>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white/95 backdrop-blur-xs">
            <span>
              {summary.totalCount === 0
                ? `${t.overview.remainingBalance} · ${t.overview.noRecordsYet}`
                : `${t.overview.remainingBalance} · ${summary.totalCount} ${summary.totalCount === 1 ? t.common.record : t.common.records}`}
            </span>
          </div>
        </div>

        {/* Frosted Wallet Tile */}
        <div className="flex size-13 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-[#5368F5]/75 shadow-[0_10px_24px_-6px_rgba(37,43,140,0.45)] backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:size-15">
          <Wallet className="size-6 text-white sm:size-7" />
        </div>
      </div>

      {/* Live All-Time Cashflow Strip */}
      <div className="relative mt-5 grid grid-cols-2 gap-3 border-t border-white/18 pt-4">
        <div className="flex items-center gap-2.5 rounded-2xl bg-white/12 px-3.5 py-2.5 backdrop-blur-xs">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#D4FFEB]">
            <ArrowDownLeft className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-white/75">
              {t.overview.totalIncome}
            </p>
            <p className="tabular-nums truncate text-sm font-semibold text-white">
              {displayIncome}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl bg-white/12 px-3.5 py-2.5 backdrop-blur-xs">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/20 text-[#FFE1E1]">
            <ArrowUpRight className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-white/75">
              {t.overview.totalExpenses}
            </p>
            <p className="tabular-nums truncate text-sm font-semibold text-white">
              {displayExpense}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
