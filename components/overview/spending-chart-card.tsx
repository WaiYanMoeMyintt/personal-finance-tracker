"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { Card } from "@/components/ui/card";
import { SAMPLE_SPENDING, SAMPLE_SPENDING_TOTAL } from "@/lib/mock-data";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function SpendingChartCard() {
  const isClient = useIsClient();

  return (
    <section
      aria-label="Spending overview"
      className="animate-fade-up delay-150 space-y-3"
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
          Spending Overview
        </h2>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border/80 bg-white/90 px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs transition-colors hover:border-primary/25 hover:text-foreground"
        >
          <span>This Month</span>
          <ChevronDown className="size-3.5" />
        </button>
      </div>

      <Card interactive className="p-5">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Recharts Donut Chart */}
          <div className="relative flex size-[168px] shrink-0 items-center justify-center">
            {isClient ? (
              <PieChart width={168} height={168}>
                <Pie
                  data={SAMPLE_SPENDING}
                  dataKey="percentage"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={54}
                  outerRadius={76}
                  startAngle={90}
                  endAngle={-270}
                  paddingAngle={2}
                  stroke="none"
                  cornerRadius={6}
                  isAnimationActive={true}
                  animationDuration={700}
                >
                  {SAMPLE_SPENDING.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, "Share"]}
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.96)",
                    border: "1px solid #E9E7F5",
                    borderRadius: "12px",
                    boxShadow: "0 10px 24px -10px rgba(94, 92, 230, 0.2)",
                    fontSize: "12px",
                    padding: "6px 10px",
                  }}
                />
              </PieChart>
            ) : (
              <div
                aria-hidden="true"
                className="size-[152px] rounded-full border-[22px] border-[#ECEAF9]"
              />
            )}

            {/* Centered Total Spent Overlay */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="tabular-nums text-[16px] font-bold tracking-tight text-foreground">
                {SAMPLE_SPENDING_TOTAL}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                Total Spent
              </span>
            </div>
          </div>

          {/* Category Legend matching reference layout */}
          <ul className="w-full min-w-0 flex-1 space-y-2.5">
            {SAMPLE_SPENDING.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-xs sm:text-[13px]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate font-medium text-foreground/85">
                    {item.name}
                  </span>
                </div>
                <span className="tabular-nums shrink-0 font-semibold text-foreground">
                  {item.percentage}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </section>
  );
}
