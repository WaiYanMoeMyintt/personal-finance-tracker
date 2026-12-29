export type IconTone =
  | "mint"
  | "blue"
  | "purple"
  | "orange"
  | "amber"
  | "teal"
  | "green";

export interface AccountItem {
  id: string;
  name: string;
  subtitle: string;
  balance: string;
  icon: "wallet" | "landmark" | "trending-up";
  tone: IconTone;
}

export interface SpendingSlice {
  id: string;
  name: string;
  percentage: number;
  amount: number;
  color: string;
}

export interface TransactionItem {
  id: string;
  title: string;
  category: string;
  amount: string;
  type: "income" | "expense";
  group: string;
  time: string;
  icon:
    | "shopping-basket"
    | "arrow-down-circle"
    | "shopping-bag"
    | "wallet-cards"
    | "zap"
    | "car";
  tone: IconTone;
}

export interface BudgetCategoryItem {
  id: string;
  name: string;
  spent: string;
  limit: string;
  percent: number;
  icon: "shopping-bag" | "utensils" | "car" | "receipt" | "clapperboard";
  tone: IconTone;
  barTone: "purple" | "blue";
}

export const SAMPLE_USER = {
  greeting: "Good Morning,",
  greetingMm: "မင်္ဂလာနံနက်ခင်းပါ",
  name: "Alex Smith",
  initials: "AS",
  role: "Personal Workspace",
};

export const SAMPLE_BALANCE = {
  total: "$24,560.50",
  deltaLabel: "12.5% from last month",
  monthlyIncome: "$5,420.00",
  monthlyExpense: "$2,890.50",
};

export const SAMPLE_ACCOUNTS: AccountItem[] = [
  {
    id: "main",
    name: "Main Account",
    subtitle: "Daily checking",
    balance: "$8,540.00",
    icon: "wallet",
    tone: "mint",
  },
  {
    id: "savings",
    name: "Savings Account",
    subtitle: "Emergency & goals",
    balance: "$10,250.50",
    icon: "landmark",
    tone: "blue",
  },
  {
    id: "investment",
    name: "Investment",
    subtitle: "Long-term portfolio",
    balance: "$5,770.50",
    icon: "trending-up",
    tone: "purple",
  },
];

export const SAMPLE_SPENDING_TOTAL = "$2,890.50";

export const SAMPLE_SPENDING: SpendingSlice[] = [
  {
    id: "shopping",
    name: "Shopping",
    percentage: 40,
    amount: 1156.2,
    color: "#6C5CE7",
  },
  {
    id: "food",
    name: "Food & Dining",
    percentage: 25,
    amount: 722.6,
    color: "#5B7CFA",
  },
  {
    id: "transport",
    name: "Transport",
    percentage: 15,
    amount: 433.6,
    color: "#F2C94C",
  },
  {
    id: "bills",
    name: "Bills",
    percentage: 10,
    amount: 289.05,
    color: "#22C3C8",
  },
  {
    id: "others",
    name: "Others",
    percentage: 10,
    amount: 289.05,
    color: "#9B8AFB",
  },
];

export const SAMPLE_TRANSACTIONS: TransactionItem[] = [
  {
    id: "tx-1",
    title: "Grocery Store",
    category: "Groceries",
    amount: "-$68.50",
    type: "expense",
    group: "Today",
    time: "10:24 AM",
    icon: "shopping-basket",
    tone: "mint",
  },
  {
    id: "tx-2",
    title: "Cashback Received",
    category: "Income",
    amount: "+$25.00",
    type: "income",
    group: "Today",
    time: "08:15 AM",
    icon: "arrow-down-circle",
    tone: "blue",
  },
  {
    id: "tx-3",
    title: "Online Shopping",
    category: "Shopping",
    amount: "-$120.00",
    type: "expense",
    group: "Yesterday",
    time: "06:40 PM",
    icon: "shopping-bag",
    tone: "purple",
  },
  {
    id: "tx-4",
    title: "Salary",
    category: "Income",
    amount: "+$2,500.00",
    type: "income",
    group: "Yesterday",
    time: "09:00 AM",
    icon: "wallet-cards",
    tone: "teal",
  },
  {
    id: "tx-5",
    title: "Electricity Bill",
    category: "Bills",
    amount: "-$75.50",
    type: "expense",
    group: "22 May 2024",
    time: "03:12 PM",
    icon: "zap",
    tone: "orange",
  },
  {
    id: "tx-6",
    title: "Taxi Ride",
    category: "Transport",
    amount: "-$18.40",
    type: "expense",
    group: "22 May 2024",
    time: "11:45 AM",
    icon: "car",
    tone: "amber",
  },
];

export const SAMPLE_BUDGET_OVERVIEW = {
  monthlyLimit: "$3,200.00",
  totalSpent: "$2,890.50",
  usedPercent: 75,
};

export const SAMPLE_BUDGET_CATEGORIES: BudgetCategoryItem[] = [
  {
    id: "b-shopping",
    name: "Shopping",
    spent: "$1,120.00",
    limit: "$1,500.00",
    percent: 75,
    icon: "shopping-bag",
    tone: "purple",
    barTone: "purple",
  },
  {
    id: "b-food",
    name: "Food & Dining",
    spent: "$640.00",
    limit: "$800.00",
    percent: 80,
    icon: "utensils",
    tone: "orange",
    barTone: "purple",
  },
  {
    id: "b-transport",
    name: "Transport",
    spent: "$320.00",
    limit: "$500.00",
    percent: 64,
    icon: "car",
    tone: "blue",
    barTone: "blue",
  },
  {
    id: "b-bills",
    name: "Bills",
    spent: "$250.00",
    limit: "$400.00",
    percent: 62,
    icon: "receipt",
    tone: "amber",
    barTone: "blue",
  },
  {
    id: "b-entertainment",
    name: "Entertainment",
    spent: "$150.00",
    limit: "$300.00",
    percent: 50,
    icon: "clapperboard",
    tone: "green",
    barTone: "blue",
  },
];
