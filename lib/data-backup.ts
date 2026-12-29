import { format } from "date-fns";
import { getCategoriesForType } from "@/lib/categories";
import { isValidIsoDate } from "@/lib/transaction-validation";
import type {
  AppSettings,
  BackupValidationResult,
  FinanceBackupPayload,
} from "@/types/data-management";
import type { Transaction } from "@/types/transaction";

const MAX_IMPORT_AMOUNT = 1_000_000_000_000;
const MAX_NOTE_LENGTH = 200;
const MAX_CATEGORY_LENGTH = 40;
const MAX_IMPORT_TRANSACTIONS = 50_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  return !Number.isNaN(Date.parse(value));
}

export function createBackupPayload(
  transactions: readonly Transaction[],
  settings: AppSettings,
  exportedAt: string
): FinanceBackupPayload {
  return {
    app: "FinFlow Personal Finance Tracker",
    version: 1,
    exportedAt,
    categories: {
      income: [...getCategoriesForType("income")],
      expense: [...getCategoriesForType("expense")],
    },
    settings: {
      ...settings,
      lastBackupAt: exportedAt,
    },
    transactions: [...transactions],
  };
}

export function createBackupFilename(date: Date): string {
  return `finflow-backup-${format(date, "yyyy-MM-dd")}.json`;
}

export function triggerJsonDownload(
  payload: FinanceBackupPayload,
  fileName: string
): void {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

function validateImportedTransaction(
  raw: unknown,
  index: number
): { valid: true; transaction: Transaction } | { valid: false; error: string } {
  const rowLabel = `Transaction #${index + 1}`;

  if (!isRecord(raw)) {
    return { valid: false, error: `${rowLabel} is not a valid object.` };
  }

  const { id, type, amount, category, date, note, createdAt, updatedAt } = raw;

  if (typeof id !== "string" || !id.trim()) {
    return { valid: false, error: `${rowLabel} is missing a valid "id".` };
  }

  if (type !== "income" && type !== "expense") {
    return {
      valid: false,
      error: `${rowLabel} has an invalid type (expected "income" or "expense").`,
    };
  }

  if (
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > MAX_IMPORT_AMOUNT
  ) {
    return {
      valid: false,
      error: `${rowLabel} has an invalid amount (must be a positive number).`,
    };
  }

  if (
    typeof category !== "string" ||
    !category.trim() ||
    category.trim().length > MAX_CATEGORY_LENGTH
  ) {
    return {
      valid: false,
      error: `${rowLabel} has an invalid category name.`,
    };
  }

  if (typeof date !== "string" || !isValidIsoDate(date)) {
    return {
      valid: false,
      error: `${rowLabel} has an invalid date (expected YYYY-MM-DD).`,
    };
  }

  if (note !== undefined && note !== null && typeof note !== "string") {
    return {
      valid: false,
      error: `${rowLabel} has an invalid note field.`,
    };
  }

  const trimmedNote =
    typeof note === "string" && note.trim() ? note.trim() : undefined;
  if (trimmedNote && trimmedNote.length > MAX_NOTE_LENGTH) {
    return {
      valid: false,
      error: `${rowLabel} note exceeds ${MAX_NOTE_LENGTH} characters.`,
    };
  }

  const fallbackIso = `${date}T00:00:00.000Z`;

  return {
    valid: true,
    transaction: {
      id: id.trim(),
      type,
      amount: Math.round(amount * 100) / 100,
      category: category.trim(),
      date,
      note: trimmedNote,
      createdAt: isValidIsoTimestamp(createdAt) ? createdAt : fallbackIso,
      updatedAt: isValidIsoTimestamp(updatedAt) ? updatedAt : fallbackIso,
    },
  };
}

export function parseAndValidateBackupJson(
  rawText: string,
  fileName: string
): BackupValidationResult {
  if (!rawText.trim()) {
    return { valid: false, error: "The selected file is empty." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      valid: false,
      error: "Invalid JSON syntax. Please upload a valid FinFlow backup file.",
    };
  }

  if (!isRecord(parsed)) {
    return {
      valid: false,
      error: "Invalid backup structure. Expected a JSON object.",
    };
  }

  if (parsed.version !== undefined && parsed.version !== 1) {
    return {
      valid: false,
      error: `Unsupported backup version (${String(parsed.version)}).`,
    };
  }

  if (!Array.isArray(parsed.transactions)) {
    return {
      valid: false,
      error: 'Missing or invalid "transactions" array in backup file.',
    };
  }

  if (parsed.transactions.length > MAX_IMPORT_TRANSACTIONS) {
    return {
      valid: false,
      error: `Backup contains too many transactions (limit: ${MAX_IMPORT_TRANSACTIONS.toLocaleString()}).`,
    };
  }

  const seenIds = new Set<string>();
  const validatedTransactions: Transaction[] = [];
  let totalIncome = 0;
  let totalExpense = 0;

  for (let i = 0; i < parsed.transactions.length; i += 1) {
    const check = validateImportedTransaction(parsed.transactions[i], i);
    if (!check.valid) {
      return { valid: false, error: check.error };
    }

    if (seenIds.has(check.transaction.id)) {
      return {
        valid: false,
        error: `Duplicate transaction ID found at item #${i + 1}.`,
      };
    }

    seenIds.add(check.transaction.id);
    validatedTransactions.push(check.transaction);

    if (check.transaction.type === "income") {
      totalIncome += check.transaction.amount;
    } else {
      totalExpense += check.transaction.amount;
    }
  }

  let parsedSettings: Partial<AppSettings> | null = null;
  if (parsed.settings !== undefined) {
    if (!isRecord(parsed.settings)) {
      return {
        valid: false,
        error: 'Invalid "settings" object in backup file.',
      };
    }

    parsedSettings = {
      currency: "MMK",
      language: parsed.settings.language === "my" ? "my" : "en",
      ...(isValidIsoTimestamp(parsed.settings.lastBackupAt)
        ? { lastBackupAt: parsed.settings.lastBackupAt }
        : {}),
    };
  }

  const exportedAt = isValidIsoTimestamp(parsed.exportedAt)
    ? parsed.exportedAt
    : null;

  return {
    valid: true,
    preview: {
      fileName,
      exportedAt,
      transactions: validatedTransactions,
      settings: parsedSettings,
      totalIncome: Math.round(totalIncome * 100) / 100,
      totalExpense: Math.round(totalExpense * 100) / 100,
    },
  };
}

export function estimateStorageBytes(
  transactions: readonly Transaction[],
  settings: AppSettings
): number {
  try {
    const txBytes = new Blob([JSON.stringify(transactions)]).size;
    const settingsBytes = new Blob([JSON.stringify(settings)]).size;
    return txBytes + settingsBytes;
  } catch {
    return 0;
  }
}
