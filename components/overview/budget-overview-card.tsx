import Link from "next/link";
import {
  Car,
  Clapperboard,
  Receipt,
  ShoppingBag,
  Utensils,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { Progress } from "@/components/ui/progress";
import {
  SAMPLE_BUDGET_CATEGORIES,
  SAMPLE_BUDGET_OVERVIEW,
  type BudgetCategoryItem,
} from "@/lib/mock-data";

function BudgetIcon({ icon }: { icon: BudgetCategoryItem["icon"] }) {
  switch (icon) {
    case "shopping-bag":
      return <ShoppingBag />;
    case "utensils":
      return <Utensils />;
    case "car":
      return <Car />;
    case "receipt":
      return <Receipt />;
    case "clapperboard":
      return <Clapperboard />;
  }
}

interface BudgetOverviewCardProps {
  limit?: number;
  showSeeAll?: boolean;
}

export function BudgetOverviewCard({
  limit,
  showSeeAll = true,
}: BudgetOverviewCardProps) {
  const categories = limit
    ? SAMPLE_BUDGET_CATEGORIES.slice(0, limit)
    : SAMPLE_BUDGET_CATEGORIES;

  return (
    <section
      aria-label="Monthly budget overview"
      className="animate-fade-up delay-225 space-y-4"
    >
      {/* Top Monthly Budget Card matching Screen 3 */}
      <Card interactive className="space-y-3.5 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Monthly Budget
            </p>
            <p className="tabular-nums mt-1 text-2xl font-bold tracking-tight text-foreground">
              {SAMPLE_BUDGET_OVERVIEW.monthlyLimit}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-muted-foreground">Spent</p>
            <p className="tabular-nums mt-1 text-[15px] font-semibold text-foreground">
              {SAMPLE_BUDGET_OVERVIEW.totalSpent}
            </p>
          </div>
        </div>

        <Progress value={SAMPLE_BUDGET_OVERVIEW.usedPercent} size="md" />

        <p className="text-xs font-medium text-muted-foreground">
          {SAMPLE_BUDGET_OVERVIEW.usedPercent}% of budget used
        </p>
      </Card>

      {/* Budget Categories List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            Categories
          </h2>
          {showSeeAll && (
            <Link
              href="/budget"
              className="text-xs font-semibold text-primary transition-colors hover:text-primary/80"
            >
              See All
            </Link>
          )}
        </div>

        <Card className="divide-y divide-border/70 overflow-hidden p-1.5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group flex items-center gap-3.5 rounded-2xl px-3.5 py-3 transition-colors duration-200 hover:bg-[#F7F6FD]"
            >
              <IconBadge
                tone={cat.tone}
                shape="circle"
                size="md"
                className="group-hover:scale-105"
              >
                <BudgetIcon icon={cat.icon} />
              </IconBadge>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {cat.name}
                  </p>
                  <span className="tabular-nums shrink-0 text-xs font-semibold text-foreground">
                    {cat.percent}%
                  </span>
                </div>

                <Progress value={cat.percent} tone={cat.barTone} size="sm" />

                <p className="tabular-nums text-[11px] font-medium text-muted-foreground">
                  {cat.spent} / {cat.limit}
                </p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}
