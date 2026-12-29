import { Badge } from "@/components/ui/badge";
import { BudgetOverviewCard } from "@/components/overview/budget-overview-card";

export default function BudgetPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs font-medium text-muted-foreground">
          Static monthly budget &amp; category limits preview
        </p>
        <Badge variant="secondary">Sample Data</Badge>
      </div>

      <BudgetOverviewCard showSeeAll={false} />
    </div>
  );
}
