"use client";

import { PieChart as PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CategoryIconBadge } from "@/components/transactions/category-icon";
import { useIsClient } from "@/hooks/use-is-client";
import { useLanguage } from "@/hooks/use-language";
import { formatMMK } from "@/lib/categories";
import type { CategoryBreakdownItem } from "@/types/insights";

interface CategoryDonutChartProps {
  categories: CategoryBreakdownItem[];
  totalExpense: number;
}

interface DonutTooltipPayloadItem {
  payload?: CategoryBreakdownItem;
}

function CustomDonutTooltip({
  active,
  payload,
  getCategoryLabel,
  expenseLabel,
  expensesLabel,
}: {
  active?: boolean;
  payload?: DonutTooltipPayloadItem[];
  getCategoryLabel: (name: string) => string;
  expenseLabel: string;
  expensesLabel: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-2xl border border-border/90 bg-white/96 p-3 text-xs shadow-[0_14px_30px_-10px_rgba(65,58,160,0.22)] backdrop-blur-md">
      <div className="flex items-center gap-2">
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-semibold text-foreground">
          {getCategoryLabel(item.category)}
        </span>
      </div>
      <p className="tabular-nums mt-1 font-bold text-foreground">
        {formatMMK(item.amount)}
      </p>
      <p className="tabular-nums text-[11px] text-muted-foreground">
        {item.percentage}% · {item.count}{" "}
        {item.count === 1 ? expenseLabel : expensesLabel}
      </p>
    </div>
  );
}

export function CategoryDonutChart({
  categories,
  totalExpense,
}: CategoryDonutChartProps) {
  const isClient = useIsClient();
  const { t, getCategoryLabel } = useLanguage();

  return (
    <Card interactive className="animate-fade-up delay-225 p-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.insightsUi.spendingByCategory}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.insightsUi.categoryBreakdownSubtitle}
          </p>
        </div>

        <Badge variant="secondary">
          {categories.length}{" "}
          {categories.length === 1 ? t.common.category : t.common.categories}
        </Badge>
      </div>

      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-[#FAF9FE] px-6 py-12 text-center">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-[#EFEAFE] text-primary">
            <PieChartIcon className="size-5" />
          </div>
          <p className="mt-3 text-sm font-semibold text-foreground">
            {t.insightsUi.noCategoryData}
          </p>
          <p className="mt-1 max-w-xs text-xs text-muted-foreground">
            {t.insightsUi.noCategoryDataDesc}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* Donut Chart with Centered Total */}
          <div className="flex justify-center md:col-span-5">
            <div className="relative flex size-[204px] shrink-0 items-center justify-center">
              {isClient ? (
                <PieChart width={204} height={204}>
                  <Pie
                    data={categories}
                    dataKey="amount"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={64}
                    outerRadius={90}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={categories.length > 1 ? 2 : 0}
                    stroke="none"
                    cornerRadius={6}
                    isAnimationActive={true}
                    animationDuration={650}
                  >
                    {categories.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={
                      <CustomDonutTooltip
                        getCategoryLabel={getCategoryLabel}
                        expenseLabel={t.common.expense}
                        expensesLabel={t.common.expenses}
                      />
                    }
                  />
                </PieChart>
              ) : (
                <div
                  aria-hidden="true"
                  className="size-[180px] rounded-full border-[26px] border-[#ECEAF9]"
                />
              )}

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {t.insightsUi.totalSpent}
                </span>
                <span className="tabular-nums mt-0.5 max-w-[116px] truncate text-sm font-bold tracking-tight text-foreground">
                  {formatMMK(totalExpense)}
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Category Breakdown List */}
          <div className="space-y-3 md:col-span-7">
            {categories.map((item) => (
              <div
                key={item.category}
                className="rounded-2xl border border-border/70 bg-[#FAF9FE]/80 p-3 transition-colors hover:bg-[#F4F2FD]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <CategoryIconBadge
                      type="expense"
                      category={item.category}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <p className="truncate text-sm font-semibold text-foreground">
                          {getCategoryLabel(item.category)}
                        </p>
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {item.count}{" "}
                        {item.count === 1
                          ? t.common.expense
                          : t.common.expenses}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="tabular-nums text-sm font-semibold text-foreground">
                      {formatMMK(item.amount)}
                    </p>
                    <p className="tabular-nums text-xs font-semibold text-primary">
                      {item.percentage}%
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEAF9]">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.max(2, Math.min(100, item.percentage))}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
