import { TransactionList } from "@/components/transactions/transaction-list";

interface RecentTransactionsCardProps {
  showFilterTabs?: boolean;
  limit?: number;
  showHeader?: boolean;
}

export function RecentTransactionsCard({
  showFilterTabs = true,
  limit = 5,
  showHeader = true,
}: RecentTransactionsCardProps) {
  return (
    <TransactionList
      showFilterTabs={showFilterTabs}
      limit={limit}
      showHeader={showHeader}
      showAddButtonInHeader={true}
    />
  );
}
