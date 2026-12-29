"use client";

import { AlertTriangle } from "lucide-react";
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

interface ClearDataDialogProps {
  open: boolean;
  existingCount: number;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ClearDataDialog({
  open,
  existingCount,
  onOpenChange,
  onConfirm,
}: ClearDataDialogProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.dataUi.confirmClearTitle}</DialogTitle>
          <DialogDescription>{t.dataUi.confirmClearDesc}</DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-destructive/25 bg-[#FFF6F6] p-3.5 text-xs text-[#9E2F2C]">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#DF5B57]" />
          <p className="leading-relaxed">
            {existingCount > 0 ? (
              <>
                <span className="font-semibold">
                  {existingCount}{" "}
                  {existingCount === 1 ? "transaction" : "transactions"}
                </span>{" "}
                will be permanently removed. Export a JSON backup first if you
                want to restore your records later.
              </>
            ) : (
              <>
                All saved local settings and backup history will be reset. This
                action cannot be undone.
              </>
            )}
          </p>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t.common.cancel}
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm}>
            {t.dataUi.confirmClearButton}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
