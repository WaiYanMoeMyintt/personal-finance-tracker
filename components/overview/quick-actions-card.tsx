"use client";

import Link from "next/link";
import { ArrowDownLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";

export function QuickActionsCard() {
  const { openAddModal } = useTransactions();
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.overview.quickActions}
      className="animate-fade-up delay-225 space-y-3"
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
          {t.overview.quickActions}
        </h2>
      </div>

      <Card className="space-y-3 p-4">
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => openAddModal("income")}
            className="h-12 justify-start rounded-2xl border-[#D3F2E4] bg-[#F3FCF8] px-3.5 text-[#159969] hover:border-[#18A572]/40 hover:bg-[#E4F8EF] hover:text-[#128058]"
          >
            <ArrowDownLeft className="size-4 shrink-0" />
            <span className="truncate text-xs font-semibold sm:text-sm">
              {t.overview.addIncome}
            </span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => openAddModal("expense")}
            className="h-12 justify-start rounded-2xl border-[#FADADA] bg-[#FFF6F6] px-3.5 text-[#D8524F] hover:border-[#DF5B57]/40 hover:bg-[#FDECEC] hover:text-[#BE413E]"
          >
            <ArrowUpRight className="size-4 shrink-0" />
            <span className="truncate text-xs font-semibold sm:text-sm">
              {t.overview.addExpense}
            </span>
          </Button>
        </div>

        <div className="space-y-2">
          <Link
            href="/insights"
            className="group flex items-center justify-between rounded-2xl border border-primary/15 bg-[#F4F2FF] px-4 py-3 text-xs font-semibold text-primary transition-colors hover:border-primary/30 hover:bg-[#ECE9FF]"
          >
            <span>{t.overview.exploreInsights}</span>
            <ArrowRight className="size-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/transactions"
            className="group flex items-center justify-between rounded-2xl border border-border/80 bg-[#FAF9FE] px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/25 hover:bg-[#F3F1FF] hover:text-primary"
          >
            <span>{t.overview.viewAllTransactions}</span>
            <ArrowRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        </div>
      </Card>
    </section>
  );
}
