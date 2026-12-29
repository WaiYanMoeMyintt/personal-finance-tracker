"use client";

import * as React from "react";
import { ArrowDownLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Label, Textarea } from "@/components/ui/input";
import { CategoryMiniIcon } from "@/components/transactions/category-icon";
import { useCategories } from "@/hooks/use-categories";
import { useLanguage } from "@/hooks/use-language";
import {
  validateTransactionForm,
  type TransactionValidationErrors,
} from "@/lib/transaction-validation";
import type {
  Transaction,
  TransactionInput,
  TransactionType,
} from "@/types/transaction";

interface TransactionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingTransaction: Transaction | null;
  defaultType: TransactionType;
  defaultDate: string;
  formInstanceKey: string;
  onSubmit: (input: TransactionInput, editingId?: string) => void;
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  editingTransaction,
  defaultType,
  defaultDate,
  formInstanceKey,
  onSubmit,
}: TransactionFormDialogProps) {
  const { t } = useLanguage();
  const isEditing = editingTransaction !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? t.transactionsUi.editTitle : t.transactionsUi.addTitle}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? t.transactionsUi.editSubtitle
              : t.transactionsUi.addSubtitle}
          </DialogDescription>
        </DialogHeader>

        {open && (
          <TransactionFormBody
            key={formInstanceKey}
            editingTransaction={editingTransaction}
            defaultType={defaultType}
            defaultDate={defaultDate}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

interface TransactionFormBodyProps {
  editingTransaction: Transaction | null;
  defaultType: TransactionType;
  defaultDate: string;
  onCancel: () => void;
  onSubmit: (input: TransactionInput, editingId?: string) => void;
}

function TransactionFormBody({
  editingTransaction,
  defaultType,
  defaultDate,
  onCancel,
  onSubmit,
}: TransactionFormBodyProps) {
  const { getByType } = useCategories();
  const { t, getCategoryLabel } = useLanguage();

  const initialType = editingTransaction?.type ?? defaultType;
  const initialCategories = getByType(initialType);

  const [type, setType] = React.useState<TransactionType>(initialType);
  const [amount, setAmount] = React.useState<string>(
    editingTransaction ? String(editingTransaction.amount) : ""
  );
  const [category, setCategory] = React.useState<string>(
    editingTransaction?.category ?? initialCategories[0]?.name ?? "Food"
  );
  const [date, setDate] = React.useState<string>(
    editingTransaction?.date ?? defaultDate
  );
  const [note, setNote] = React.useState<string>(
    editingTransaction?.note ?? ""
  );
  const [errors, setErrors] = React.useState<TransactionValidationErrors>({});

  const categories = getByType(type);

  const handleTypeChange = (nextType: TransactionType) => {
    setType(nextType);
    const nextList = getByType(nextType);
    const existsInNext = nextList.some(
      (c) => c.name.toLowerCase() === category.toLowerCase()
    );
    if (!existsInNext) {
      setCategory(nextList[0]?.name ?? (nextType === "income" ? "Salary" : "Food"));
    }
    setErrors((prev) => ({ ...prev, type: undefined, category: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = validateTransactionForm({
      type,
      amount,
      category,
      date,
      note,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    onSubmit(result.data, editingTransaction?.id);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
      {/* Income / Expense Segmented Toggle */}
      <div className="space-y-1.5">
        <Label>{t.transactionsUi.typeLabel}</Label>
        <div
          role="radiogroup"
          aria-label={t.transactionsUi.typeLabel}
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-border/80 bg-[#F3F2FA] p-1"
        >
          <button
            type="button"
            role="radio"
            aria-checked={type === "expense"}
            onClick={() => handleTypeChange("expense")}
            className={cn(
              "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all duration-200",
              type === "expense"
                ? "bg-white text-[#DF5B57] shadow-xs ring-1 ring-[#DF5B57]/20"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowUpRight className="size-4" />
            <span>{t.common.expense}</span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={type === "income"}
            onClick={() => handleTypeChange("income")}
            className={cn(
              "flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all duration-200",
              type === "income"
                ? "bg-white text-[#18A572] shadow-xs ring-1 ring-[#18A572]/20"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowDownLeft className="size-4" />
            <span>{t.common.income}</span>
          </button>
        </div>
        {errors.type && (
          <p className="text-xs font-medium text-destructive">{errors.type}</p>
        )}
      </div>

      {/* Amount Field */}
      <div className="space-y-1.5">
        <Label htmlFor="tx-amount">{t.transactionsUi.amountLabel}</Label>
        <div className="relative">
          <Input
            id="tx-amount"
            name="amount"
            type="number"
            inputMode="decimal"
            step="any"
            min="0.01"
            placeholder="0"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (errors.amount) {
                setErrors((prev) => ({ ...prev, amount: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.amount)}
            className={cn(
              "tabular-nums pr-16 text-base font-semibold",
              type === "income"
                ? "focus:border-[#18A572] focus:ring-[#18A572]/15"
                : "focus:border-primary focus:ring-primary/15"
            )}
            autoFocus
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 rounded-lg px-2 py-0.5 text-xs font-bold",
              type === "income"
                ? "bg-[#E4F8EF] text-[#18A572]"
                : "bg-[#FDECEC] text-[#DF5B57]"
            )}
          >
            MMK
          </span>
        </div>
        {errors.amount && (
          <p className="text-xs font-medium text-destructive">
            {errors.amount}
          </p>
        )}
      </div>

      {/* Live Category Selector Grid (Default + Custom Categories) */}
      <div className="space-y-2">
        <Label>{t.transactionsUi.categoryLabel}</Label>
        <div
          role="radiogroup"
          aria-label={t.transactionsUi.categoryLabel}
          className="grid max-h-44 grid-cols-2 gap-2 overflow-y-auto pr-0.5 sm:grid-cols-3"
        >
          {categories.map((cat) => {
            const isSelected =
              category.toLowerCase() === cat.name.toLowerCase();
            return (
              <button
                key={cat.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setCategory(cat.name);
                  if (errors.category) {
                    setErrors((prev) => ({ ...prev, category: undefined }));
                  }
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all duration-150",
                  isSelected
                    ? "border-primary bg-[#EFEDFF] text-primary shadow-[0_4px_14px_-6px_rgba(94,92,230,0.45)]"
                    : "border-border/80 bg-[#FAF9FE] text-foreground/85 hover:border-primary/35 hover:bg-white"
                )}
              >
                <CategoryMiniIcon
                  type={type}
                  category={cat.name}
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center [&_svg]:size-3.5",
                    isSelected ? "text-primary" : "text-muted-foreground"
                  )}
                />
                <span className="truncate">{getCategoryLabel(cat.name)}</span>
              </button>
            );
          })}
        </div>
        {errors.category && (
          <p className="text-xs font-medium text-destructive">
            {errors.category}
          </p>
        )}
      </div>

      {/* Date Field */}
      <div className="space-y-1.5">
        <Label htmlFor="tx-date">{t.transactionsUi.dateLabel}</Label>
        <div className="relative">
          <CalendarDays
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="tx-date"
            name="date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) {
                setErrors((prev) => ({ ...prev, date: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.date)}
            className="pl-10"
          />
        </div>
        {errors.date && (
          <p className="text-xs font-medium text-destructive">{errors.date}</p>
        )}
      </div>

      {/* Optional Note Field */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="tx-note">
            {t.transactionsUi.noteLabel}{" "}
            <span className="font-normal text-muted-foreground">
              {t.transactionsUi.optional}
            </span>
          </Label>
          <span className="tabular-nums text-[11px] text-muted-foreground">
            {note.trim().length}/200
          </span>
        </div>
        <Textarea
          id="tx-note"
          name="note"
          maxLength={200}
          placeholder={t.transactionsUi.notePlaceholder}
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            if (errors.note) {
              setErrors((prev) => ({ ...prev, note: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.note)}
        />
        {errors.note && (
          <p className="text-xs font-medium text-destructive">{errors.note}</p>
        )}
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" variant="gradient" size="lg">
          {editingTransaction
            ? t.common.saveChanges
            : t.transactionsUi.addTitle}
        </Button>
      </DialogFooter>
    </form>
  );
}
