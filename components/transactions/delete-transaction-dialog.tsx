"use client";

import { format, parseISO } from "date-fns";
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
import { CategoryIconBadge } from "@/components/transactions/category-icon";
import { useLanguage } from "@/hooks/use-language";
import { formatSignedCurrency } from "@/lib/categories";
import type { Transaction } from "@/types/transaction";

interface DeleteTransactionDialogProps {
  transaction: Transaction | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (id: string) => void;
}

export function DeleteTransactionDialog({
  transaction,
  onOpenChange,
  onConfirm,
}: DeleteTransactionDialogProps) {
  const { t, getCategoryLabel } = useLanguage();

  return (
    <Dialog open={transaction !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.transactionsUi.deleteTitle}</DialogTitle>
          <DialogDescription>{t.transactionsUi.deleteDesc}</DialogDescription>
        </DialogHeader>

        {transaction && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-[#FAF9FE] p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <CategoryIconBadge
                type={transaction.type}
                category={transaction.category}
                size="sm"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {transaction.note || getCategoryLabel(transaction.category)}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {getCategoryLabel(transaction.category)} ·{" "}
                  {format(parseISO(transaction.date), "dd MMM yyyy")}
                </p>
              </div>
            </div>
            <span
              className={cn(
                "tabular-nums shrink-0 text-sm font-semibold",
                transaction.type === "income"
                  ? "text-[#18A572]"
                  : "text-[#DF5B57]"
              )}
            >
              {formatSignedCurrency(transaction.amount, transaction.type)}
            </span>
          </div>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t.common.cancel}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              if (transaction) {
                onConfirm(transaction.id);
              }
            }}
          >
            {t.common.delete}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
