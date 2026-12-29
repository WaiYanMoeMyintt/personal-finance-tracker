import { isValid, parse } from "date-fns";
import { isValidCategoryForType } from "@/lib/categories";
import type { TransactionInput, TransactionType } from "@/types/transaction";

export interface TransactionFormValues {
  type: TransactionType;
  amount: string;
  category: string;
  date: string;
  note: string;
}

export interface TransactionValidationErrors {
  type?: string;
  amount?: string;
  category?: string;
  date?: string;
  note?: string;
}

export type ValidationResult =
  | { valid: true; data: TransactionInput }
  | { valid: false; errors: TransactionValidationErrors };

const MAX_AMOUNT = 1_000_000_000_000;
const MAX_NOTE_LENGTH = 200;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const parsed = parse(value, "yyyy-MM-dd", new Date(2000, 0, 1));
  if (!isValid(parsed)) return false;
  const [year, month, day] = value.split("-").map(Number);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() + 1 === month &&
    parsed.getDate() === day
  );
}

export function validateTransactionForm(
  values: TransactionFormValues
): ValidationResult {
  const errors: TransactionValidationErrors = {};

  if (values.type !== "income" && values.type !== "expense") {
    errors.type = "Please select Income or Expense.";
  }

  const normalizedAmount = values.amount.trim();
  const parsedAmount = Number(normalizedAmount);
  if (!normalizedAmount) {
    errors.amount = "Please enter an amount.";
  } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    errors.amount = "Amount must be greater than 0.";
  } else if (parsedAmount > MAX_AMOUNT) {
    errors.amount = "Amount is too large.";
  }

  if (!values.category || !isValidCategoryForType(values.type, values.category)) {
    errors.category = "Please choose a valid category.";
  }

  const trimmedDate = values.date.trim();
  if (!trimmedDate) {
    errors.date = "Please choose a date.";
  } else if (!isValidIsoDate(trimmedDate)) {
    errors.date = "Please enter a valid calendar date.";
  }

  const trimmedNote = values.note.trim();
  if (trimmedNote.length > MAX_NOTE_LENGTH) {
    errors.note = `Note must be ${MAX_NOTE_LENGTH} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const roundedAmount = Math.round(parsedAmount * 100) / 100;

  return {
    valid: true,
    data: {
      type: values.type,
      amount: roundedAmount,
      category: values.category as TransactionInput["category"],
      date: trimmedDate,
      note: trimmedNote ? trimmedNote : undefined,
    },
  };
}
