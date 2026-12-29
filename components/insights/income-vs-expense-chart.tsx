"use client";

import { BarChart3 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { useIsClient } from "@/hooks/use-is-client";
import { useLanguage } from "@/hooks/use-language";
import { formatMMK, formatSignedNetCurrency } from "@/lib/categories";
import { formatCompactMMK } from "@/lib/financial-insights";
import type { MonthlyComparisonPoint } from "@/types/insights";

interface IncomeVsExpenseChartProps {
  data: MonthlyComparisonPoint[];
  hasData: boolean;
}

interface BarTooltipPayloadItem {
  payload?: MonthlyComparisonPoint;
}

function CustomBarTooltip({
  active,
  payload,
  incomeLabel,
  expensesLabel,
}: {
  active?: boolean;
  payload?: BarTooltipPayloadItem[];
  incomeLabel: string;
  expensesLabel: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-2xl border border-border/90 bg-white/96 p-3 text-xs shadow-[0_14px_30px_-10px_rgba(65,58,160,0.22)] backdrop-blur-md">
      <p className="mb-2 font-semibold text-foreground">{point.fullLabel}</p>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-full bg-[#18A572]" />
            {incomeLabel}
          </span>
          <span className="tabular-nums font-semibold text-[#18A572]">
            +{formatMMK(point.income)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="size-2 rounded-full bg-[#DF5B57]" />
            {expensesLabel}
          </span>
          <span className="tabular-nums font-semibold text-[#DF5B57]">
            -{formatMMK(point.expense)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-4 border-t border-border/70 pt-1.5">
          <span className="font-medium text-muted-foreground">Net</span>
          <span className="tabular-nums font-bold text-foreground">
            {formatSignedNetCurrency(point.balance)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function IncomeVsExpenseChart({
  data,
  hasData,
}: IncomeVsExpenseChartProps) {
  const isClient = useIsClient();
  const { t } = useLanguage();

  return (
    <Card interactive className="animate-fade-up delay-150 flex flex-col p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.insightsUi.incomeVsExpenses}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.insightsUi.monthlyComparisonSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#18A572]" />
            {t.common.income}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#DF5B57]" />
            {t.common.expenses}
          </span>
        </div>
      </div>

      {!hasData ? (
        <div className="flex h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-[#FAF9FE] px-4 text-center">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-[#EFEAFE] text-primary">
            <BarChart3 className="size-5" />
          </div>
          <p className="mt-3 text-xs font-semibold text-foreground">
            {t.insightsUi.noChartData}
          </p>
          <p className="mt-1 max-w-xs text-[11px] text-muted-foreground">
            {t.insightsUi.noChartDataDesc}
          </p>
        </div>
      ) : (
        <div className="h-[240px] w-full min-w-0">
          {isClient ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                barGap={6}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#ECEAF7"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#74738F", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#74738F", fontSize: 11 }}
                  tickFormatter={(v: number) => formatCompactMMK(v)}
                  width={56}
                />
                <Tooltip
                  content={
                    <CustomBarTooltip
                      incomeLabel={t.common.income}
                      expensesLabel={t.common.expenses}
                    />
                  }
                  cursor={{ fill: "rgba(94, 92, 230, 0.06)", radius: 8 }}
                />
                <Bar
                  dataKey="income"
                  name={t.common.income}
                  fill="#18A572"
                  radius={[8, 8, 2, 2]}
                  maxBarSize={28}
                />
                <Bar
                  dataKey="expense"
                  name={t.common.expenses}
                  fill="#DF5B57"
                  radius={[8, 8, 2, 2]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full rounded-2xl bg-[#F4F3FB]"
            />
          )}
        </div>
      )}
    </Card>
  );
}
