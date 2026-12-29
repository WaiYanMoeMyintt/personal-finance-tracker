import { BalanceCard } from "@/components/overview/balance-card";
import { IncomeExpenseSummaryCards } from "@/components/overview/income-expense-summary-cards";
import { MobileGreeting } from "@/components/overview/mobile-greeting";
import { MonthlySummaryCard } from "@/components/overview/monthly-summary-card";
import { QuickActionsCard } from "@/components/overview/quick-actions-card";
import { RecentTransactionsCard } from "@/components/overview/recent-transactions-card";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <MobileGreeting />

      {/* Responsive Desktop 2-Column / Mobile Stacked Financial Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <BalanceCard />
          <IncomeExpenseSummaryCards />
          <RecentTransactionsCard limit={5} showFilterTabs={true} />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <MonthlySummaryCard />
          <QuickActionsCard />
        </div>
      </div>
    </div>
  );
}
