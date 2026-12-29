"use client";

import { useLanguage } from "@/hooks/use-language";
import { SAMPLE_USER } from "@/lib/mock-data";

export function MobileGreeting() {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-up px-1 md:hidden">
      <p className="text-sm font-medium text-muted-foreground">{t.greeting}</p>
      <h1 className="mt-0.5 text-[24px] font-bold tracking-tight text-foreground">
        {SAMPLE_USER.name}{" "}
        <span aria-hidden="true" className="inline-block">
          👋
        </span>
      </h1>
    </div>
  );
}
