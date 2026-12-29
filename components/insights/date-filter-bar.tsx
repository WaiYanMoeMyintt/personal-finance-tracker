"use client";

import { addMonths, format, isValid, parse, subMonths } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { useLanguage } from "@/hooks/use-language";
import type {
  InsightsDateFilterState,
  InsightsFilterMode,
} from "@/types/insights";

interface DateFilterBarProps {
  value: InsightsDateFilterState;
  periodLabel: string;
  onChange: (next: InsightsDateFilterState) => void;
}

function shiftMonthKey(monthKey: string, delta: number): string {
  const parsed = parse(`${monthKey}-01`, "yyyy-MM-dd", new Date(2026, 0, 1));
  if (!isValid(parsed)) return monthKey;
  const shifted =
    delta >= 0 ? addMonths(parsed, delta) : subMonths(parsed, -delta);
  return format(shifted, "yyyy-MM");
}

export function DateFilterBar({
  value,
  periodLabel,
  onChange,
}: DateFilterBarProps) {
  const { t } = useLanguage();

  const filterOptions: Array<{ mode: InsightsFilterMode; label: string }> = [
    { mode: "this-month", label: t.insightsUi.thisMonth },
    { mode: "last-3-months", label: t.insightsUi.last3Months },
    { mode: "last-6-months", label: t.insightsUi.last6Months },
    { mode: "this-year", label: t.insightsUi.thisYear },
    { mode: "month", label: t.insightsUi.specificMonth },
    { mode: "custom", label: t.insightsUi.dateRange },
  ];

  return (
    <Card className="animate-fade-up space-y-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <span className="flex size-7 items-center justify-center rounded-xl bg-[#EFEAFE] text-primary">
            <CalendarDays className="size-4" />
          </span>
          <span>{t.insightsUi.filterPeriod}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F2FA] px-3 py-1 text-xs font-semibold text-primary">
          {periodLabel}
        </span>
      </div>

      {/* Mode Selection Pills */}
      <div
        role="tablist"
        aria-label={t.insightsUi.filterPeriod}
        className="flex flex-wrap gap-1.5"
      >
        {filterOptions.map((option) => {
          const active = value.mode === option.mode;
          return (
            <button
              key={option.mode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange({ ...value, mode: option.mode })}
              className={cn(
                "h-9 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-all duration-200",
                active
                  ? "primary-pill-gradient text-white"
                  : "border border-border/80 bg-[#FAF9FE] text-muted-foreground hover:border-primary/30 hover:bg-white hover:text-foreground"
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Specific Month Controls */}
      {value.mode === "month" && (
        <div className="flex flex-wrap items-end gap-2.5 border-t border-border/70 pt-3.5">
          <div className="min-w-[180px] flex-1 space-y-1 sm:max-w-xs">
            <Label htmlFor="insights-month-picker">
              {t.insightsUi.selectMonth}
            </Label>
            <Input
              id="insights-month-picker"
              type="month"
              value={value.selectedMonth}
              onChange={(e) =>
                onChange({ ...value, selectedMonth: e.target.value })
              }
              className="h-10"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous month"
              onClick={() =>
                onChange({
                  ...value,
                  selectedMonth: shiftMonthKey(value.selectedMonth, -1),
                })
              }
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next month"
              onClick={() =>
                onChange({
                  ...value,
                  selectedMonth: shiftMonthKey(value.selectedMonth, 1),
                })
              }
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Custom Date Range Controls */}
      {value.mode === "custom" && (
        <div className="grid grid-cols-1 gap-3 border-t border-border/70 pt-3.5 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="insights-start-date">{t.insightsUi.fromDate}</Label>
            <Input
              id="insights-start-date"
              type="date"
              value={value.customStart}
              onChange={(e) =>
                onChange({ ...value, customStart: e.target.value })
              }
              className="h-10"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="insights-end-date">{t.insightsUi.toDate}</Label>
            <Input
              id="insights-end-date"
              type="date"
              value={value.customEnd}
              onChange={(e) =>
                onChange({ ...value, customEnd: e.target.value })
              }
              className="h-10"
            />
          </div>
        </div>
      )}
    </Card>
  );
}
