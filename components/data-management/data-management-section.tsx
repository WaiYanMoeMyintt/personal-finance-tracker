"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  Download,
  HardDrive,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { ClearDataDialog } from "@/components/data-management/clear-data-dialog";
import { ImportConfirmDialog } from "@/components/data-management/import-confirm-dialog";
import { useAppSettings } from "@/hooks/use-app-settings";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { recordLastBackupTimestamp } from "@/lib/app-settings-storage";
import {
  createBackupFilename,
  createBackupPayload,
  estimateStorageBytes,
  parseAndValidateBackupJson,
  triggerJsonDownload,
} from "@/lib/data-backup";
import type { ParsedBackupPreview } from "@/types/data-management";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

interface FeedbackState {
  tone: "success" | "error";
  message: string;
}

function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function DataManagementSection() {
  const { transactions, importBackupData, clearAllData } = useTransactions();
  const settings = useAppSettings();
  const { t } = useLanguage();

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = React.useState<FeedbackState | null>(null);
  const [pendingImport, setPendingImport] =
    React.useState<ParsedBackupPreview | null>(null);
  const [clearDialogOpen, setClearDialogOpen] = React.useState(false);

  const storageBytes = React.useMemo(
    () => estimateStorageBytes(transactions, settings),
    [transactions, settings]
  );

  const lastBackupFormatted = React.useMemo(() => {
    if (!settings.lastBackupAt) return null;
    try {
      return format(parseISO(settings.lastBackupAt), "dd MMM yyyy, h:mm a");
    } catch {
      return null;
    }
  }, [settings.lastBackupAt]);

  const hasStoredData =
    transactions.length > 0 || settings.lastBackupAt !== null;

  const handleExport = () => {
    try {
      const now = new Date();
      const exportedAt = now.toISOString();
      const fileName = createBackupFilename(now);
      const payload = createBackupPayload(transactions, settings, exportedAt);

      triggerJsonDownload(payload, fileName);
      recordLastBackupTimestamp(exportedAt);

      setFeedback({
        tone: "success",
        message: `Exported ${transactions.length} ${transactions.length === 1 ? "transaction" : "transactions"} to ${fileName}.`,
      });
    } catch {
      setFeedback({
        tone: "error",
        message:
          "Failed to generate the backup file. Please check browser permissions and try again.",
      });
    }
  };

  const handleFileSelected = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    // Reset input immediately so choosing the same file again triggers onChange
    event.target.value = "";

    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setFeedback({
        tone: "error",
        message: "Backup file is too large (maximum supported size is 5 MB).",
      });
      return;
    }

    if (
      !file.name.toLowerCase().endsWith(".json") &&
      file.type &&
      file.type !== "application/json" &&
      file.type !== "text/plain"
    ) {
      setFeedback({
        tone: "error",
        message: "Unsupported file type. Please select a .json backup file.",
      });
      return;
    }

    try {
      const text = await file.text();
      const validation = parseAndValidateBackupJson(text, file.name);

      if (!validation.valid) {
        setFeedback({
          tone: "error",
          message: `Import rejected: ${validation.error}`,
        });
        return;
      }

      setFeedback(null);
      setPendingImport(validation.preview);
    } catch {
      setFeedback({
        tone: "error",
        message: "Could not read the selected file. Please try again.",
      });
    }
  };

  const handleConfirmImport = (preview: ParsedBackupPreview) => {
    const result = importBackupData(preview.transactions, preview.settings);
    setPendingImport(null);

    if (result.persisted) {
      setFeedback({
        tone: "success",
        message: `Successfully imported ${result.count} ${result.count === 1 ? "transaction" : "transactions"} from ${preview.fileName}.`,
      });
    } else {
      setFeedback({
        tone: "error",
        message:
          "Transactions were loaded into memory, but browser LocalStorage could not be updated.",
      });
    }
  };

  const handleConfirmClear = () => {
    const { cleared } = clearAllData();
    setClearDialogOpen(false);

    if (cleared) {
      setFeedback({
        tone: "success",
        message: "All local financial records and backup metadata were cleared.",
      });
    } else {
      setFeedback({
        tone: "error",
        message:
          "Could not fully clear browser LocalStorage. Check your browser privacy settings.",
      });
    }
  };

  return (
    <section
      id="data-management"
      aria-label={t.dataUi.sectionTitle}
      className="animate-fade-up delay-75 scroll-mt-24 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h3 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.dataUi.sectionTitle}
          </h3>
          <p className="text-xs text-muted-foreground">
            {t.dataUi.sectionSubtitle}
          </p>
        </div>

        <Badge variant="default">LocalStorage</Badge>
      </div>

      {/* Inline Feedback Banner */}
      {feedback && (
        <div
          role={feedback.tone === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-xs",
            feedback.tone === "success"
              ? "border-[#CBEFE0] bg-[#F1FBF6] text-[#127853]"
              : "border-[#FAD3D2] bg-[#FFF5F5] text-[#B83B38]"
          )}
        >
          <div className="flex items-start gap-2.5">
            {feedback.tone === "success" ? (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#18A572]" />
            ) : (
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#DF5B57]" />
            )}
            <span className="leading-relaxed font-medium">
              {feedback.message}
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setFeedback(null)}
            className="cursor-pointer rounded-full p-0.5 opacity-70 transition-opacity hover:opacity-100"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* Backup Information & Local Storage Warning Card */}
      <Card className="space-y-4 p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-[#FAF9FE] p-3.5">
            <IconBadge tone="purple" size="sm">
              <Database />
            </IconBadge>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t.dataUi.storedRecords}
              </p>
              <p className="tabular-nums truncate text-sm font-bold text-foreground">
                {transactions.length}{" "}
                {transactions.length === 1
                  ? t.common.transaction
                  : t.common.transactions}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-[#FAF9FE] p-3.5">
            <IconBadge tone={lastBackupFormatted ? "mint" : "amber"} size="sm">
              <Clock />
            </IconBadge>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t.dataUi.lastBackup}
              </p>
              <p className="truncate text-xs font-bold text-foreground">
                {lastBackupFormatted ?? t.dataUi.noBackupYet}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-[#FAF9FE] p-3.5">
            <IconBadge tone="blue" size="sm">
              <HardDrive />
            </IconBadge>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">
                {t.dataUi.localSize}
              </p>
              <p className="tabular-nums truncate text-sm font-bold text-foreground">
                {formatBytes(storageBytes)}
              </p>
            </div>
          </div>
        </div>

        {/* Local Storage Explanation & Data Loss Warning */}
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/90 bg-amber-50/80 p-3.5 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
          <div className="space-y-1 leading-relaxed">
            <p className="font-semibold">{t.dataUi.privacyWarningTitle}</p>
            <p className="text-amber-900/90">{t.dataUi.privacyWarningDesc}</p>
          </div>
        </div>
      </Card>

      {/* Export & Import Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Export JSON Backup */}
        <Card interactive className="flex flex-col justify-between gap-4 p-5">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <IconBadge tone="purple" size="md">
                <Download />
              </IconBadge>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {t.dataUi.exportTitle}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {t.dataUi.exportSubtitle}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {t.dataUi.exportDesc}
            </p>
          </div>

          <Button
            type="button"
            variant="gradient"
            size="lg"
            className="w-full rounded-2xl"
            onClick={handleExport}
          >
            <Download className="size-4" />
            <span>{t.dataUi.exportButton}</span>
          </Button>
        </Card>

        {/* Import JSON Backup */}
        <Card interactive className="flex flex-col justify-between gap-4 p-5">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <IconBadge tone="teal" size="md">
                <Upload />
              </IconBadge>
              <div>
                <h4 className="text-sm font-semibold text-foreground">
                  {t.dataUi.importTitle}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {t.dataUi.importSubtitle}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {t.dataUi.importDesc}
            </p>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileSelected}
              className="hidden"
              aria-label="Upload JSON backup file"
            />
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full rounded-2xl border-primary/25 bg-[#F6F4FF] text-primary hover:bg-[#ECE8FF]"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="size-4" />
              <span>{t.dataUi.importButton}</span>
            </Button>
          </div>
        </Card>
      </div>

      {/* Danger Zone: Clear Application Data */}
      <Card className="border-destructive/25 bg-[#FFF9F9] p-5">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FDECEC] text-[#DF5B57]">
              <ShieldAlert className="size-5" />
            </span>
            <div>
              <h4 className="text-sm font-semibold text-foreground">
                {t.dataUi.clearTitle}
              </h4>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {t.dataUi.clearDesc}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="destructive"
            size="lg"
            disabled={!hasStoredData}
            onClick={() => setClearDialogOpen(true)}
            className="w-full shrink-0 rounded-2xl sm:w-auto"
          >
            <Trash2 className="size-4" />
            <span>{t.dataUi.clearButton}</span>
          </Button>
        </div>
      </Card>

      {/* Confirmation Dialogs */}
      <ImportConfirmDialog
        preview={pendingImport}
        existingCount={transactions.length}
        onOpenChange={(open) => {
          if (!open) setPendingImport(null);
        }}
        onConfirm={handleConfirmImport}
      />

      <ClearDataDialog
        open={clearDialogOpen}
        existingCount={transactions.length}
        onOpenChange={setClearDialogOpen}
        onConfirm={handleConfirmClear}
      />
    </section>
  );
}
