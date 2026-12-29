"use client";

import Link from "next/link";
import { ArrowRight, Database, HardDrive, Info, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { useLanguage } from "@/hooks/use-language";

export function AppPreferencesCard() {
  const { t } = useLanguage();

  return (
    <Card className="animate-fade-up delay-225 space-y-4 p-5">
      <div className="flex items-center gap-3">
        <IconBadge tone="teal" size="md">
          <Info />
        </IconBadge>
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.settingsUi.appPreferencesTitle}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t.settingsUi.appPreferencesSubtitle}
          </p>
        </div>
      </div>

      {/* App Information & Storage Location */}
      <div className="divide-y divide-border/70 rounded-2xl border border-border/80 bg-[#FAF9FE]/80 px-4">
        <div className="flex items-center justify-between gap-3 py-3.5">
          <div className="flex items-center gap-3">
            <span className="primary-pill-gradient flex size-9 shrink-0 items-center justify-center rounded-xl text-white">
              <Wallet className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {t.appName} — {t.appTagline}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.settingsUi.appVersion}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3 py-3.5">
          <div className="flex items-start gap-3">
            <IconBadge tone="purple" size="sm">
              <HardDrive />
            </IconBadge>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {t.settingsUi.dataStorageLocation}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t.settingsUi.dataStorageValue}
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-muted-foreground/85">
                {t.settingsUi.storageKeysLabel}: finflow.transactions.v1 ·
                finflow.categories.v1 · finflow.settings.v1
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Link to Data Management Section */}
      <Link
        href="/profile#data-management"
        className="group flex items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-gradient-to-r from-[#F4F2FF] to-[#EEF4FF] p-4 transition-colors hover:border-primary/35 hover:from-[#ECE8FF] hover:to-[#E5EEFF]"
      >
        <div className="flex items-center gap-3">
          <IconBadge tone="purple" size="md">
            <Database />
          </IconBadge>
          <div>
            <p className="text-sm font-semibold text-primary">
              {t.settingsUi.openDataManagement}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.settingsUi.openDataManagementDesc}
            </p>
          </div>
        </div>

        <ArrowRight className="size-4 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </Card>
  );
}
