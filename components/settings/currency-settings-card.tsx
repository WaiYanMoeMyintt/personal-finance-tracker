"use client";

import { Coins } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { useLanguage } from "@/hooks/use-language";
import { formatMMK, formatSignedCurrency } from "@/lib/categories";

export function CurrencySettingsCard() {
  const { t } = useLanguage();

  return (
    <Card className="animate-fade-up delay-75 space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconBadge tone="mint" size="md">
            <Coins />
          </IconBadge>
          <div>
            <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
              {t.settingsUi.currencyTitle}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t.settingsUi.currencySubtitle}
            </p>
          </div>
        </div>

        <Badge variant="income">{t.common.active}</Badge>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border/80 bg-[#FAF9FE] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-foreground">
            {t.settingsUi.defaultCurrency}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.settingsUi.currencyNote}
          </p>
        </div>

        <div className="shrink-0 space-y-1 sm:text-right">
          <p className="text-[11px] font-medium text-muted-foreground">
            {t.settingsUi.currencyPreview}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
            <span className="tabular-nums rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-foreground shadow-2xs">
              {formatMMK(1250000)}
            </span>
            <span className="tabular-nums rounded-lg bg-[#E6F8F0] px-2.5 py-1 text-xs font-semibold text-[#18A572]">
              {formatSignedCurrency(500000, "income")}
            </span>
            <span className="tabular-nums rounded-lg bg-[#FDECEC] px-2.5 py-1 text-xs font-semibold text-[#DF5B57]">
              {formatSignedCurrency(12500, "expense")}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
