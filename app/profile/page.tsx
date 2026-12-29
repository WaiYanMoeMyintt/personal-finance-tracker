"use client";

import Link from "next/link";
import { ArrowRight, Settings } from "lucide-react";
import { DataManagementSection } from "@/components/data-management/data-management-section";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { useLanguage } from "@/hooks/use-language";
import { SAMPLE_USER } from "@/lib/mock-data";

export default function ProfilePage() {
  const { language, t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* User Summary Card */}
      <Card className="animate-fade-up flex items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-4">
          <div className="primary-pill-gradient flex size-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white">
            {SAMPLE_USER.initials}
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              {SAMPLE_USER.name}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t.appTagline} · MMK · {language === "en" ? "English" : "မြန်မာ"}
            </p>
          </div>
        </div>

        <Badge variant="default">Local-First</Badge>
      </Card>

      {/* Data Management & Backup Section */}
      <DataManagementSection />

      {/* Direct Link to Settings */}
      <Link
        href="/settings"
        className="group block rounded-[22px] border border-border/80 bg-white/95 p-4 fintech-card-shadow transition-colors hover:border-primary/30 hover:bg-[#F7F5FF]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <IconBadge tone="purple" size="md">
              <Settings />
            </IconBadge>
            <div>
              <p className="text-sm font-semibold text-foreground group-hover:text-primary">
                {t.nav.settings}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.header.settingsSubtitle}
              </p>
            </div>
          </div>
          <ArrowRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
      </Link>
    </div>
  );
}
