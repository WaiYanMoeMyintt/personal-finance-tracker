"use client";

import { Check, Globe } from "lucide-react";
import { cn } from "cn";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { useLanguage } from "@/hooks/use-language";
import type { AppLanguage } from "@/types/data-management";

export function LanguageSettingsCard() {
  const { language, setLanguage, t } = useLanguage();

  const options: Array<{
    code: AppLanguage;
    title: string;
    subtitle: string;
    badge: string;
  }> = [
    {
      code: "en",
      title: t.settingsUi.englishLabel,
      subtitle: t.settingsUi.englishDesc,
      badge: "EN",
    },
    {
      code: "my",
      title: t.settingsUi.myanmarLabel,
      subtitle: t.settingsUi.myanmarDesc,
      badge: "မြန်မာ",
    },
  ];

  return (
    <Card className="animate-fade-up space-y-4 p-5">
      <div className="flex items-center gap-3">
        <IconBadge tone="purple" size="md">
          <Globe />
        </IconBadge>
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
            {t.settingsUi.languageTitle}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t.settingsUi.languageSubtitle}
          </p>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label={t.settingsUi.languageTitle}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {options.map((opt) => {
          const isSelected = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setLanguage(opt.code)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200",
                isSelected
                  ? "border-primary bg-[#F4F2FF] shadow-[0_6px_18px_-8px_rgba(94,92,230,0.4)]"
                  : "border-border/80 bg-[#FAF9FE] hover:border-primary/30 hover:bg-white"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-primary shadow-2xs">
                    {opt.badge}
                  </span>
                  <span className="truncate text-sm font-semibold text-foreground">
                    {opt.title}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {opt.subtitle}
                </p>
              </div>

              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isSelected
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-transparent"
                )}
              >
                <Check className="size-3.5 stroke-[2.5]" />
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
