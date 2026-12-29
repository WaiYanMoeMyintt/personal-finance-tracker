"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { format } from "date-fns";
import { DeleteTransactionDialog } from "@/components/transactions/delete-transaction-dialog";
import { TransactionFormDialog } from "@/components/transactions/transaction-form-dialog";
import {
  replaceAppSettings,
} from "@/lib/app-settings-storage";
import { ensureCategoriesExist } from "@/lib/category-storage";
import {
  calculateFinancialSummary,
  getCurrentMonthServerSnapshot,
  getCurrentMonthSnapshot,
} from "@/lib/financial-summary";
import {
  clearAllTransactions,
  createTransaction,
  editTransaction,
  getTransactionsServerSnapshot,
  getTransactionsSnapshot,
  removeTransaction,
  replaceAllTransactions,
  subscribeTransactions,
} from "@/lib/transaction-storage";
import type { AppSettings } from "@/types/data-management";
import type {
  FinancialOverviewSummary,
  Transaction,
  TransactionInput,
  TransactionTotals,
  TransactionType,
} from "@/types/transaction";

const emptyMonthSubscribe = () => () => {};

interface TransactionsContextValue {
  transactions: Transaction[];
  totals: TransactionTotals;
  summary: FinancialOverviewSummary;
  storageWarning: string | null;
  addTransaction: (input: TransactionInput) => Transaction;
  updateTransaction: (id: string, input: TransactionInput) => Transaction | null;
  deleteTransaction: (id: string) => boolean;
  importBackupData: (
    transactions: readonly Transaction[],
    settings?: Partial<AppSettings> | null
  ) => { count: number; persisted: boolean };
  clearAllData: () => { cleared: boolean };
  openAddModal: (defaultType?: TransactionType) => void;
  openEditModal: (transaction: Transaction) => void;
  requestDelete: (transaction: Transaction) => void;
}

const TransactionsContext = React.createContext<TransactionsContextValue | null>(
  null
);

export function TransactionsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const transactions = useSyncExternalStore(
    subscribeTransactions,
    getTransactionsSnapshot,
    getTransactionsServerSnapshot
  );

  const currentMonth = useSyncExternalStore(
    emptyMonthSubscribe,
    getCurrentMonthSnapshot,
    getCurrentMonthServerSnapshot
  );

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingTransaction, setEditingTransaction] =
    React.useState<Transaction | null>(null);
  const [defaultType, setDefaultType] =
    React.useState<TransactionType>("expense");
  const [defaultDate, setDefaultDate] = React.useState<string>("");
  const [formNonce, setFormNonce] = React.useState(0);
  const [deletingTransaction, setDeletingTransaction] =
    React.useState<Transaction | null>(null);
  const [storageWarning, setStorageWarning] = React.useState<string | null>(
    null
  );

  const summary = React.useMemo<FinancialOverviewSummary>(
    () => calculateFinancialSummary(transactions, currentMonth),
    [transactions, currentMonth]
  );

  const totals = React.useMemo<TransactionTotals>(
    () => ({
      balance: summary.totalBalance,
      income: summary.totalIncome,
      expense: summary.totalExpense,
      count: summary.totalCount,
    }),
    [summary]
  );

  const addTransaction = React.useCallback((input: TransactionInput) => {
    const { transaction, persisted } = createTransaction(input);
    setStorageWarning(
      persisted
        ? null
        : "Unable to persist to browser LocalStorage. Changes are stored for this session only."
    );
    return transaction;
  }, []);

  const updateTransaction = React.useCallback(
    (id: string, input: TransactionInput) => {
      const { transaction, persisted } = editTransaction(id, input);
      setStorageWarning(
        persisted
          ? null
          : "Unable to persist to browser LocalStorage. Changes are stored for this session only."
      );
      return transaction;
    },
    []
  );

  const deleteTransaction = React.useCallback((id: string) => {
    const { removed, persisted } = removeTransaction(id);
    setStorageWarning(
      persisted
        ? null
        : "Unable to update browser LocalStorage. Please check browser storage settings."
    );
    return removed;
  }, []);

  const importBackupData = React.useCallback(
    (
      nextTransactions: readonly Transaction[],
      nextSettings?: Partial<AppSettings> | null
    ) => {
      const incomeNames = nextTransactions
        .filter((tx) => tx.type === "income")
        .map((tx) => tx.category);
      const expenseNames = nextTransactions
        .filter((tx) => tx.type === "expense")
        .map((tx) => tx.category);
      ensureCategoriesExist({ income: incomeNames, expense: expenseNames });

      const result = replaceAllTransactions(nextTransactions);
      if (nextSettings) {
        replaceAppSettings(nextSettings);
      }
      setStorageWarning(
        result.persisted
          ? null
          : "Imported into this session, but browser LocalStorage could not be written."
      );
      return result;
    },
    []
  );

  const clearAllData = React.useCallback(() => {
    const txResult = clearAllTransactions();
    const settingsUpdated = replaceAppSettings({ lastBackupAt: null });
    const cleared = txResult.cleared && settingsUpdated;
    setStorageWarning(
      cleared
        ? null
        : "Data was cleared from this view, but browser LocalStorage could not be fully cleared."
    );
    return { cleared };
  }, []);

  const openAddModal = React.useCallback((type: TransactionType = "expense") => {
    setEditingTransaction(null);
    setDefaultType(type);
    setDefaultDate(format(new Date(), "yyyy-MM-dd"));
    setFormNonce((n) => n + 1);
    setFormOpen(true);
  }, []);

  const openEditModal = React.useCallback((transaction: Transaction) => {
    setEditingTransaction(transaction);
    setDefaultType(transaction.type);
    setDefaultDate(transaction.date);
    setFormNonce((n) => n + 1);
    setFormOpen(true);
  }, []);

  const requestDelete = React.useCallback((transaction: Transaction) => {
    setDeletingTransaction(transaction);
  }, []);

  const handleFormSubmit = React.useCallback(
    (input: TransactionInput, editingId?: string) => {
      if (editingId) {
        updateTransaction(editingId, input);
      } else {
        addTransaction(input);
      }
      setFormOpen(false);
      setEditingTransaction(null);
    },
    [addTransaction, updateTransaction]
  );

  const handleConfirmDelete = React.useCallback(
    (id: string) => {
      deleteTransaction(id);
      setDeletingTransaction(null);
    },
    [deleteTransaction]
  );

  const contextValue = React.useMemo<TransactionsContextValue>(
    () => ({
      transactions,
      totals,
      summary,
      storageWarning,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      importBackupData,
      clearAllData,
      openAddModal,
      openEditModal,
      requestDelete,
    }),
    [
      transactions,
      totals,
      summary,
      storageWarning,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      importBackupData,
      clearAllData,
      openAddModal,
      openEditModal,
      requestDelete,
    ]
  );

  return (
    <TransactionsContext.Provider value={contextValue}>
      {children}

      <TransactionFormDialog
        open={formOpen}
        onOpenChange={(nextOpen) => {
          setFormOpen(nextOpen);
          if (!nextOpen) {
            setEditingTransaction(null);
          }
        }}
        editingTransaction={editingTransaction}
        defaultType={defaultType}
        defaultDate={defaultDate}
        formInstanceKey={`${editingTransaction?.id ?? "new"}-${formNonce}`}
        onSubmit={handleFormSubmit}
      />

      <DeleteTransactionDialog
        transaction={deletingTransaction}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            setDeletingTransaction(null);
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </TransactionsContext.Provider>
  );
}

export function useTransactions(): TransactionsContextValue {
  const ctx = React.useContext(TransactionsContext);
  if (!ctx) {
    throw new Error(
      "useTransactions must be used within a TransactionsProvider"
    );
  }
  return ctx;
}
