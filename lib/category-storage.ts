import type { CategoryIconKey } from "@/lib/categories";
import type { IconTone } from "@/lib/mock-data";
import type { CategoryInput, CategoryItem } from "@/types/category";
import type { TransactionType } from "@/types/transaction";

export const CATEGORIES_STORAGE_KEY = "finflow.categories.v1";

export const AVAILABLE_CATEGORY_ICONS: readonly CategoryIconKey[] = [
  "briefcase",
  "laptop",
  "store",
  "gift",
  "sparkles",
  "utensils",
  "car",
  "home",
  "shopping-bag",
  "heart-pulse",
  "graduation-cap",
  "smartphone",
  "shapes",
] as const;

export const AVAILABLE_CATEGORY_TONES: readonly IconTone[] = [
  "purple",
  "mint",
  "blue",
  "orange",
  "amber",
  "teal",
  "green",
] as const;

export const DEFAULT_CATEGORIES: readonly CategoryItem[] = [
  // Default Income Categories
  {
    id: "inc-salary",
    name: "Salary",
    type: "income",
    icon: "briefcase",
    tone: "teal",
    isDefault: true,
  },
  {
    id: "inc-freelance",
    name: "Freelance",
    type: "income",
    icon: "laptop",
    tone: "blue",
    isDefault: true,
  },
  {
    id: "inc-business",
    name: "Business",
    type: "income",
    icon: "store",
    tone: "purple",
    isDefault: true,
  },
  {
    id: "inc-gift",
    name: "Gift",
    type: "income",
    icon: "gift",
    tone: "mint",
    isDefault: true,
  },
  {
    id: "inc-other",
    name: "Other",
    type: "income",
    icon: "sparkles",
    tone: "green",
    isDefault: true,
  },
  // Default Expense Categories
  {
    id: "exp-food",
    name: "Food",
    type: "expense",
    icon: "utensils",
    tone: "orange",
    isDefault: true,
  },
  {
    id: "exp-transport",
    name: "Transport",
    type: "expense",
    icon: "car",
    tone: "blue",
    isDefault: true,
  },
  {
    id: "exp-rent",
    name: "Rent",
    type: "expense",
    icon: "home",
    tone: "purple",
    isDefault: true,
  },
  {
    id: "exp-shopping",
    name: "Shopping",
    type: "expense",
    icon: "shopping-bag",
    tone: "purple",
    isDefault: true,
  },
  {
    id: "exp-health",
    name: "Health",
    type: "expense",
    icon: "heart-pulse",
    tone: "mint",
    isDefault: true,
  },
  {
    id: "exp-education",
    name: "Education",
    type: "expense",
    icon: "graduation-cap",
    tone: "teal",
    isDefault: true,
  },
  {
    id: "exp-phone-bill",
    name: "Phone Bill",
    type: "expense",
    icon: "smartphone",
    tone: "amber",
    isDefault: true,
  },
  {
    id: "exp-other",
    name: "Other",
    type: "expense",
    icon: "shapes",
    tone: "amber",
    isDefault: true,
  },
] as const;

const SERVER_CATEGORIES: CategoryItem[] = [...DEFAULT_CATEGORIES];

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedRaw: string | null | undefined = undefined;
let cachedCategories: CategoryItem[] = SERVER_CATEGORIES;
let storageListenerAttached = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidIcon(value: unknown): value is CategoryIconKey {
  return (
    typeof value === "string" &&
    (AVAILABLE_CATEGORY_ICONS as readonly string[]).includes(value)
  );
}

function isValidTone(value: unknown): value is IconTone {
  return (
    typeof value === "string" &&
    (AVAILABLE_CATEGORY_TONES as readonly string[]).includes(value)
  );
}

function sanitizeCategory(raw: unknown): CategoryItem | null {
  if (!isRecord(raw)) return null;
  const { id, name, type, icon, tone, isDefault } = raw;

  if (typeof id !== "string" || !id.trim()) return null;
  if (typeof name !== "string" || !name.trim() || name.trim().length > 40) {
    return null;
  }
  if (type !== "income" && type !== "expense") return null;

  return {
    id: id.trim(),
    name: name.trim(),
    type,
    icon: isValidIcon(icon) ? icon : type === "income" ? "sparkles" : "shapes",
    tone: isValidTone(tone) ? tone : "purple",
    isDefault: Boolean(isDefault),
  };
}

function readCategoriesFromStorage(): CategoryItem[] {
  if (typeof window === "undefined") {
    return SERVER_CATEGORIES;
  }

  try {
    const raw = window.localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedCategories;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedCategories = SERVER_CATEGORIES;
      return cachedCategories;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedCategories = SERVER_CATEGORIES;
      return cachedCategories;
    }

    const valid = parsed
      .map(sanitizeCategory)
      .filter((item): item is CategoryItem => item !== null);

    // Ensure at least one category exists for both types
    const hasIncome = valid.some((c) => c.type === "income");
    const hasExpense = valid.some((c) => c.type === "expense");
    if (!hasIncome || !hasExpense) {
      cachedCategories = SERVER_CATEGORIES;
      return cachedCategories;
    }

    cachedCategories = valid;
    return cachedCategories;
  } catch {
    cachedRaw = null;
    cachedCategories = SERVER_CATEGORIES;
    return cachedCategories;
  }
}

function writeCategoriesToStorage(next: CategoryItem[]): boolean {
  const serialized = JSON.stringify(next);
  cachedCategories = next;
  cachedRaw = serialized;

  let persisted = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CATEGORIES_STORAGE_KEY, serialized);
    } catch {
      persisted = false;
    }
  }

  emitChange();
  return persisted;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key === CATEGORIES_STORAGE_KEY || event.key === null) {
    cachedRaw = undefined;
    readCategoriesFromStorage();
    emitChange();
  }
}

function generateCategoryId(type: TransactionType): string {
  const prefix = type === "income" ? "inc" : "exp";
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function subscribeCategories(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !storageListenerAttached) {
    window.addEventListener("storage", handleStorageEvent);
    storageListenerAttached = true;
  }

  return () => {
    listeners.delete(listener);
    if (
      listeners.size === 0 &&
      typeof window !== "undefined" &&
      storageListenerAttached
    ) {
      window.removeEventListener("storage", handleStorageEvent);
      storageListenerAttached = false;
    }
  };
}

export function getCategoriesSnapshot(): CategoryItem[] {
  return readCategoriesFromStorage();
}

export function getCategoriesServerSnapshot(): CategoryItem[] {
  return SERVER_CATEGORIES;
}

export function addCustomCategory(input: CategoryInput): {
  category: CategoryItem | null;
  error?: string;
} {
  const trimmedName = input.name.trim();
  if (!trimmedName) {
    return { category: null, error: "Category name is required." };
  }
  if (trimmedName.length > 40) {
    return {
      category: null,
      error: "Category name must be 40 characters or fewer.",
    };
  }

  const current = readCategoriesFromStorage();
  const duplicate = current.some(
    (c) =>
      c.type === input.type &&
      c.name.toLowerCase() === trimmedName.toLowerCase()
  );
  if (duplicate) {
    return {
      category: null,
      error: `A ${input.type} category named "${trimmedName}" already exists.`,
    };
  }

  const created: CategoryItem = {
    id: generateCategoryId(input.type),
    name: trimmedName,
    type: input.type,
    icon: input.icon,
    tone: input.tone,
    isDefault: false,
  };

  writeCategoriesToStorage([...current, created]);
  return { category: created };
}

export function updateCategoryItem(
  id: string,
  updates: Omit<CategoryInput, "type">
): {
  updated: CategoryItem | null;
  previousName?: string;
  error?: string;
} {
  const trimmedName = updates.name.trim();
  if (!trimmedName) {
    return { updated: null, error: "Category name is required." };
  }
  if (trimmedName.length > 40) {
    return {
      updated: null,
      error: "Category name must be 40 characters or fewer.",
    };
  }

  const current = readCategoriesFromStorage();
  const existing = current.find((c) => c.id === id);
  if (!existing) {
    return { updated: null, error: "Category not found." };
  }

  const duplicate = current.some(
    (c) =>
      c.id !== id &&
      c.type === existing.type &&
      c.name.toLowerCase() === trimmedName.toLowerCase()
  );
  if (duplicate) {
    return {
      updated: null,
      error: `Another ${existing.type} category named "${trimmedName}" already exists.`,
    };
  }

  const updated: CategoryItem = {
    ...existing,
    name: trimmedName,
    icon: updates.icon,
    tone: updates.tone,
  };

  const next = current.map((c) => (c.id === id ? updated : c));
  writeCategoriesToStorage(next);
  return { updated, previousName: existing.name };
}

export function deleteCustomCategory(id: string): {
  deleted: CategoryItem | null;
  error?: string;
} {
  const current = readCategoriesFromStorage();
  const existing = current.find((c) => c.id === id);
  if (!existing) {
    return { deleted: null, error: "Category not found." };
  }
  if (existing.isDefault) {
    return {
      deleted: null,
      error: "Built-in default categories cannot be deleted.",
    };
  }

  const sameTypeCount = current.filter((c) => c.type === existing.type).length;
  if (sameTypeCount <= 1) {
    return {
      deleted: null,
      error: "At least one category must remain.",
    };
  }

  const next = current.filter((c) => c.id !== id);
  writeCategoriesToStorage(next);
  return { deleted: existing };
}

/**
 * Ensures any custom category names referenced in imported backup files exist in storage.
 */
export function ensureCategoriesExist(
  namesByType: { income: readonly string[]; expense: readonly string[] }
): void {
  const current = readCategoriesFromStorage();
  const next = [...current];
  let changed = false;

  const ensureList = (type: TransactionType, names: readonly string[]) => {
    for (const rawName of names) {
      const name = rawName.trim();
      if (!name || name.length > 40) continue;
      const exists = next.some(
        (c) => c.type === type && c.name.toLowerCase() === name.toLowerCase()
      );
      if (!exists) {
        next.push({
          id: generateCategoryId(type),
          name,
          type,
          icon: type === "income" ? "sparkles" : "shapes",
          tone: type === "income" ? "mint" : "purple",
          isDefault: false,
        });
        changed = true;
      }
    }
  };

  ensureList("income", namesByType.income);
  ensureList("expense", namesByType.expense);

  if (changed) {
    writeCategoriesToStorage(next);
  }
}

export function resetCategoriesToDefault(): boolean {
  cachedCategories = SERVER_CATEGORIES;
  cachedRaw = null;

  let cleared = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(CATEGORIES_STORAGE_KEY);
    } catch {
      cleared = false;
    }
  }

  emitChange();
  return cleared;
}
