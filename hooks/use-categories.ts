"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import {
  getCategoriesServerSnapshot,
  getCategoriesSnapshot,
  subscribeCategories,
} from "@/lib/category-storage";
import type { CategoryItem } from "@/types/category";
import type { TransactionType } from "@/types/transaction";

export function useCategories() {
  const categories = useSyncExternalStore(
    subscribeCategories,
    getCategoriesSnapshot,
    getCategoriesServerSnapshot
  );

  const incomeCategories = React.useMemo(
    () => categories.filter((c) => c.type === "income"),
    [categories]
  );

  const expenseCategories = React.useMemo(
    () => categories.filter((c) => c.type === "expense"),
    [categories]
  );

  const getByType = React.useCallback(
    (type: TransactionType): CategoryItem[] =>
      type === "income" ? incomeCategories : expenseCategories,
    [incomeCategories, expenseCategories]
  );

  const findCategory = React.useCallback(
    (type: TransactionType, name: string): CategoryItem | undefined =>
      categories.find(
        (c) =>
          c.type === type && c.name.toLowerCase() === name.trim().toLowerCase()
      ),
    [categories]
  );

  return {
    categories,
    incomeCategories,
    expenseCategories,
    getByType,
    findCategory,
  };
}
