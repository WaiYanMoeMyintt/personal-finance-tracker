import { getCategoriesSnapshot } from "@/lib/category-storage";
import type { IconTone } from "@/lib/mock-data";
import type {
  ExpenseCategory,
  IncomeCategory,
  TransactionCategory,
  TransactionType,
} from "@/types/transaction";

export type CategoryIconKey =
  | "briefcase"
  | "laptop"
  | "store"
  | "gift"
  | "sparkles"
  | "utensils"
  | "car"
  | "home"
  | "shopping-bag"
  | "heart-pulse"
  | "graduation-cap"
  | "smartphone"
  | "shapes";

export interface CategoryMeta {
  name: TransactionCategory;
  tone: IconTone;
  icon: CategoryIconKey;
}

export const INCOME_CATEGORIES: readonly IncomeCategory[] = [
  "Salary",
  "Freelance",
  "Business",
  "Gift",
  "Other",
] as const;

export const EXPENSE_CATEGORIES: readonly ExpenseCategory[] = [
  "Food",
  "Transport",
  "Rent",
  "Shopping",
  "Health",
  "Education",
  "Phone Bill",
  "Other",
] as const;

const DEFAULT_FALLBACK_INCOME_META: CategoryMeta = {
  name: "Other",
  tone: "green",
  icon: "sparkles",
};

const DEFAULT_FALLBACK_EXPENSE_META: CategoryMeta = {
  name: "Other",
  tone: "amber",
  icon: "shapes",
};

export function getCategoriesForType(
  type: TransactionType
): readonly TransactionCategory[] {
  return getCategoriesSnapshot()
    .filter((c) => c.type === type)
    .map((c) => c.name);
}

export function getDefaultCategoryForType(
  type: TransactionType
): TransactionCategory {
  const list = getCategoriesForType(type);
  if (list.length > 0) return list[0];
  return type === "income" ? "Salary" : "Food";
}

export function isValidCategoryForType(
  type: TransactionType,
  category: string
): category is TransactionCategory {
  const trimmed = category.trim();
  if (!trimmed || trimmed.length > 40) return false;
  return getCategoriesSnapshot().some(
    (c) => c.type === type && c.name.toLowerCase() === trimmed.toLowerCase()
  );
}

export function getCategoryMeta(
  type: TransactionType,
  category: TransactionCategory
): CategoryMeta {
  const match = getCategoriesSnapshot().find(
    (c) =>
      c.type === type && c.name.toLowerCase() === category.trim().toLowerCase()
  );

  if (match) {
    return {
      name: match.name,
      tone: match.tone,
      icon: match.icon,
    };
  }

  return type === "income"
    ? { ...DEFAULT_FALLBACK_INCOME_META, name: category }
    : { ...DEFAULT_FALLBACK_EXPENSE_META, name: category };
}

const integerMmkFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const decimalMmkFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatMMK(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const normalized = Object.is(safeAmount, -0) ? 0 : safeAmount;
  const isWhole = Math.abs(normalized - Math.trunc(normalized)) < 1e-9;
  const formattedNumber = isWhole
    ? integerMmkFormatter.format(normalized)
    : decimalMmkFormatter.format(normalized);

  return `${formattedNumber} MMK`;
}

export function formatCurrency(amount: number): string {
  return formatMMK(amount);
}

export function formatSignedCurrency(
  amount: number,
  type: TransactionType
): string {
  const formatted = formatMMK(Math.abs(amount));
  return type === "income" ? `+${formatted}` : `-${formatted}`;
}

export function formatSignedNetCurrency(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  if (safeAmount > 0) return `+${formatMMK(safeAmount)}`;
  if (safeAmount < 0) return `-${formatMMK(Math.abs(safeAmount))}`;
  return formatMMK(0);
}
