import type { Transaction } from "@/types/transaction";

export type AppLanguage = "en" | "my";
export type AppCurrency = "MMK";

export interface AppSettings {
  currency: AppCurrency;
  language: AppLanguage;
  /** ISO timestamp of the most recent JSON backup export, or null */
  lastBackupAt: string | null;
}

export interface BackupFileCategories {
  income: readonly string[];
  expense: readonly string[];
}

export interface FinanceBackupPayload {
  app: "FinFlow Personal Finance Tracker";
  version: 1;
  exportedAt: string;
  categories: BackupFileCategories;
  settings: AppSettings;
  transactions: Transaction[];
}

export interface ParsedBackupPreview {
  fileName: string;
  exportedAt: string | null;
  transactions: Transaction[];
  settings: Partial<AppSettings> | null;
  totalIncome: number;
  totalExpense: number;
}

export type BackupValidationResult =
  | { valid: true; preview: ParsedBackupPreview }
  | { valid: false; error: string };
