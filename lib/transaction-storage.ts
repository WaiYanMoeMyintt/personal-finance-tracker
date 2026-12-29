import { isValidIsoDate } from "@/lib/transaction-validation";
import type {
  Transaction,
  TransactionInput,
  TransactionType,
} from "@/types/transaction";

const STORAGE_KEY = "finflow.transactions.v1";
const EMPTY_TRANSACTIONS: Transaction[] = [];

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedRaw: string | null | undefined = undefined;
let cachedTransactions: Transaction[] = EMPTY_TRANSACTIONS;
let storageListenerAttached = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sanitizeTransaction(raw: unknown): Transaction | null {
  if (!isRecord(raw)) return null;

  const { id, type, amount, category, date, note, createdAt, updatedAt } = raw;

  if (typeof id !== "string" || !id.trim()) return null;
  if (type !== "income" && type !== "expense") return null;
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
    return null;
  }
  if (
    typeof category !== "string" ||
    !category.trim() ||
    category.trim().length > 40
  ) {
    return null;
  }
  if (typeof date !== "string" || !isValidIsoDate(date)) return null;

  const cleanNote =
    typeof note === "string" && note.trim() ? note.trim().slice(0, 200) : undefined;
  const fallbackIso = `${date}T00:00:00.000Z`;

  return {
    id,
    type,
    amount: Math.round(amount * 100) / 100,
    category: category.trim(),
    date,
    note: cleanNote,
    createdAt: typeof createdAt === "string" ? createdAt : fallbackIso,
    updatedAt: typeof updatedAt === "string" ? updatedAt : fallbackIso,
  };
}

function sortTransactions(list: Transaction[]): Transaction[] {
  return [...list].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

function readFromStorage(): Transaction[] {
  if (typeof window === "undefined") {
    return EMPTY_TRANSACTIONS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedTransactions;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedTransactions = EMPTY_TRANSACTIONS;
      return cachedTransactions;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedTransactions = EMPTY_TRANSACTIONS;
      return cachedTransactions;
    }

    const validItems = parsed
      .map(sanitizeTransaction)
      .filter((item): item is Transaction => item !== null);

    cachedTransactions = sortTransactions(validItems);
    return cachedTransactions;
  } catch {
    cachedRaw = null;
    cachedTransactions = EMPTY_TRANSACTIONS;
    return cachedTransactions;
  }
}

function writeToStorage(next: Transaction[]): boolean {
  const sorted = sortTransactions(next);
  const serialized = JSON.stringify(sorted);

  cachedTransactions = sorted;
  cachedRaw = serialized;

  let persisted = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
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
  if (event.key === STORAGE_KEY || event.key === null) {
    cachedRaw = undefined;
    readFromStorage();
    emitChange();
  }
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function subscribeTransactions(listener: Listener): () => void {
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

export function getTransactionsSnapshot(): Transaction[] {
  return readFromStorage();
}

export function getTransactionsServerSnapshot(): Transaction[] {
  return EMPTY_TRANSACTIONS;
}

export function createTransaction(input: TransactionInput): {
  transaction: Transaction;
  persisted: boolean;
} {
  const now = new Date().toISOString();
  const transaction: Transaction = {
    id: generateId(),
    type: input.type,
    amount: Math.round(input.amount * 100) / 100,
    category: input.category,
    date: input.date,
    note: input.note?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  };

  const current = readFromStorage();
  const persisted = writeToStorage([transaction, ...current]);
  return { transaction, persisted };
}

export function editTransaction(
  id: string,
  input: TransactionInput
): { transaction: Transaction | null; persisted: boolean } {
  const current = readFromStorage();
  const existing = current.find((item) => item.id === id);
  if (!existing) {
    return { transaction: null, persisted: false };
  }

  const updated: Transaction = {
    ...existing,
    type: input.type,
    amount: Math.round(input.amount * 100) / 100,
    category: input.category,
    date: input.date,
    note: input.note?.trim() || undefined,
    updatedAt: new Date().toISOString(),
  };

  const next = current.map((item) => (item.id === id ? updated : item));
  const persisted = writeToStorage(next);
  return { transaction: updated, persisted };
}

export function removeTransaction(id: string): {
  removed: boolean;
  persisted: boolean;
} {
  const current = readFromStorage();
  const next = current.filter((item) => item.id !== id);
  if (next.length === current.length) {
    return { removed: false, persisted: true };
  }
  const persisted = writeToStorage(next);
  return { removed: true, persisted };
}

export function replaceAllTransactions(transactions: readonly Transaction[]): {
  count: number;
  persisted: boolean;
} {
  const sanitized = transactions
    .map(sanitizeTransaction)
    .filter((item): item is Transaction => item !== null);
  const persisted = writeToStorage(sanitized);
  return { count: sanitized.length, persisted };
}

export function renameTransactionsCategory(
  type: TransactionType,
  fromName: string,
  toName: string
): { updatedCount: number; persisted: boolean } {
  const fromLower = fromName.trim().toLowerCase();
  const cleanTo = toName.trim();
  if (!fromLower || !cleanTo || fromLower === cleanTo.toLowerCase()) {
    return { updatedCount: 0, persisted: true };
  }

  const current = readFromStorage();
  const now = new Date().toISOString();
  let updatedCount = 0;

  const next = current.map((tx) => {
    if (tx.type === type && tx.category.trim().toLowerCase() === fromLower) {
      updatedCount += 1;
      return {
        ...tx,
        category: cleanTo,
        updatedAt: now,
      };
    }
    return tx;
  });

  if (updatedCount === 0) {
    return { updatedCount: 0, persisted: true };
  }

  const persisted = writeToStorage(next);
  return { updatedCount, persisted };
}

export function clearAllTransactions(): { cleared: boolean } {
  cachedTransactions = EMPTY_TRANSACTIONS;
  cachedRaw = null;

  let cleared = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      cleared = false;
    }
  }

  emitChange();
  return { cleared };
}
