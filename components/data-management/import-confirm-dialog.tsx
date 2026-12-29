"use client";

import { format, parseISO } from "date-fns";
import { AlertTriangle, FileJson } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/use-language";
import { formatMMK } from "@/lib/categories";
import type { ParsedBackupPreview } from "@/types/data-management";

interface ImportConfirmDialogProps {
  preview: ParsedBackupPreview | null;
  existingCount: number;
  onOpenChange: (open: boolean) => void;
  onConfirm: (preview: ParsedBackupPreview) => void;
}

export function ImportConfirmDialog({
  preview,
  existingCount,
  onOpenChange,
  onConfirm,
}: ImportConfirmDialogProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={preview !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t.dataUi.confirmImportTitle}</DialogTitle>
          <DialogDescription>{t.dataUi.confirmImportDesc}</DialogDescription>
        </DialogHeader>

        {preview && (
          <div className="mt-4 space-y-3.5">
            {/* File Metadata */}
            <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-[#FAF9FE] p-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAFE] text-primary">
                <FileJson className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {preview.fileName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {preview.exportedAt
                    ? `Exported ${format(parseISO(preview.exportedAt), "dd MMM yyyy, h:mm a")}`
                    : "Export date not included in file"}
                </p>
              </div>
            </div>

            {/* Incoming Summary */}
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border/80 bg-white p-3 text-center">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">
                  Records
                </p>
                <p className="tabular-nums mt-0.5 text-sm font-bold text-foreground">
                  {preview.transactions.length}
                </p>
              </div>
              <div className="border-x border-border/70 px-1">
                <p className="text-[11px] font-medium text-muted-foreground">
                  Income
                </p>
                <p className="tabular-nums mt-0.5 truncate text-xs font-bold text-[#18A572]">
                  +{formatMMK(preview.totalIncome)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted-foreground">
                  Expenses
                </p>
                <p className="tabular-nums mt-0.5 truncate text-xs font-bold text-[#DF5B57]">
                  -{formatMMK(preview.totalExpense)}
                </p>
              </div>
            </div>

            {/* Overwrite Warning */}
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 p-3 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
              <p className="leading-relaxed">
                {existingCount > 0 ? (
                  <>
                    Importing this backup will replace your current{" "}
                    <span className="font-semibold">
                      {existingCount}{" "}
                      {existingCount === 1 ? "transaction" : "transactions"}
                    </span>{" "}
                    with{" "}
                    <span className="font-semibold">
                      {preview.transactions.length}{" "}
                      {preview.transactions.length === 1
                        ? "transaction"
                        : "transactions"}
                    </span>
                    .
                  </>
                ) : (
                  <>
                    This will import{" "}
                    <span className="font-semibold">
                      {preview.transactions.length}{" "}
                      {preview.transactions.length === 1
                        ? "transaction"
                        : "transactions"}
                    </span>{" "}
                    into your browser LocalStorage.
                  </>
                )}
              </p>
            </div>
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
            variant="gradient"
            size="lg"
            onClick={() => {
              if (preview) {
                onConfirm(preview);
              }
            }}
          >
            {t.dataUi.confirmImportButton}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
