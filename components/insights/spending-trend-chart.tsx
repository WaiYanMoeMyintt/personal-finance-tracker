"use client";

import { TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useIsClient } from "@/hooks/use-is-client";
import { useLanguage } from "@/hooks/use-language";
import { formatMMK } from "@/lib/categories";
import { formatCompactMMK } from "@/lib/financial-insights";
import type { SpendingTrendPoint } from "@/types/insights";

interface SpendingTrendChartProps {
  data: SpendingTrendPoint[];
  granularity: "monthly" | "daily";
  hasExpenses: boolean;
}

interface LineTooltipPayloadItem {
  payload?: SpendingTrendPoint;
}

function CustomLineTooltip({
  active,
  payload,
  totalSpentLabel,
}: {
  active?: boolean;
  payload?: LineTooltipPayloadItem[];
  totalSpentLabel: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-2xl border border-border/90 bg-white/96 p-3 text-xs shadow-[0_14px_30px_-10px_rgba(65,58,160,0.22)] backdrop-blur-md">
      <p className="font-semibold text-foreground">{point.fullLabel}</p>
      <p className="tabular-nums mt-1 font-bold text-primary">
        {formatMMK(point.expense)}
      </p>
      <p className="text-[11px] text-muted-foreground">{totalSpentLabel}</p>
    </div>
  );
}

export function SpendingTrendChart({
  data,
  granularity,
  hasExpenses,
}: SpendingTrendChartProps) {
  const isClient = useIsClient();
  const { t } = useLanguage();

  return (
    <Card interactive className="animate-fade-up delay-150 flex flex-col p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.insightsUi.spendingTrends}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {granularity === "monthly"
              ? t.insightsUi.monthlyTrendsSubtitle
              : t.insightsUi.dailyTrendsSubtitle}
          </p>
        </div>

        <Badge variant="default">
          {granularity === "monthly"
            ? t.insightsUi.monthly
            : t.insightsUi.daily}
        </Badge>
      </div>

      {!hasExpenses ? (
        <div className="flex h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-[#FAF9FE] px-4 text-center">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-[#EFEAFE] text-primary">
            <TrendingUp className="size-5" />
          </div>
          <p className="mt-3 text-xs font-semibold text-foreground">
            {t.insightsUi.noExpenseChartData}
          </p>
          <p className="mt-1 max-w-xs text-[11px] text-muted-foreground">
            {t.insightsUi.noExpenseChartDataDesc}
          </p>
        </div>
      ) : (
        <div className="h-[240px] w-full min-w-0">
          {isClient ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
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
                  interval="preserveStartEnd"
                  minTickGap={16}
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
                    <CustomLineTooltip
                      totalSpentLabel={t.insightsUi.totalSpent}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  name={t.common.expenses}
                  stroke="#6C5CE7"
                  strokeWidth={3}
                  dot={
                    granularity === "monthly"
                      ? {
                          r: 4.5,
                          fill: "#5E5CE6",
                          stroke: "#FFFFFF",
                          strokeWidth: 2,
                        }
                      : false
                  }
                  activeDot={{
                    r: 6,
                    fill: "#5E5CE6",
                    stroke: "#FFFFFF",
                    strokeWidth: 2.5,
                  }}
                />
              </LineChart>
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
