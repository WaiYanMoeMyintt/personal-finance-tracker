"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronLeft, Database, Globe, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { SAMPLE_USER } from "@/lib/mock-data";

export function Header() {
  const pathname = usePathname();
  const { language, toggleLanguage, t } = useLanguage();
  const isHome = pathname === "/";

  const meta = (() => {
    switch (pathname) {
      case "/transactions":
        return {
          title: t.header.transactionsTitle,
          subtitle: t.header.transactionsSubtitle,
        };
      case "/insights":
        return {
          title: t.header.insightsTitle,
          subtitle: t.header.insightsSubtitle,
        };
      case "/budget":
        return {
          title: t.header.budgetTitle,
          subtitle: t.header.budgetSubtitle,
        };
      case "/settings":
        return {
          title: t.header.settingsTitle,
          subtitle: t.header.settingsSubtitle,
        };
      case "/profile":
        return {
          title: t.header.profileTitle,
          subtitle: t.header.profileSubtitle,
        };
      default:
        return {
          title: t.header.overviewTitle,
          subtitle: t.header.overviewSubtitle,
        };
    }
  })();

  return (
    <header className="sticky top-0 z-30 w-full bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-4 pb-3 sm:px-6 md:px-8 md:pt-6 md:pb-4">
        {/* Mobile Header Layout */}
        <div className="flex w-full items-center justify-between md:hidden">
          {isHome ? (
            <Link
              href="/settings"
              aria-label={t.nav.settings}
              className="fintech-card-shadow inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-white text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
            >
              <Settings className="size-[18px]" />
            </Link>
          ) : (
            <Link
              href="/"
              aria-label={t.nav.home}
              className="fintech-card-shadow inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-white text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
            >
              <ChevronLeft className="size-5" />
            </Link>
          )}

          {!isHome ? (
            <h1 className="truncate px-2 text-[17px] font-semibold tracking-tight text-foreground">
              {meta.title}
            </h1>
          ) : (
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border/80 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-foreground shadow-2xs transition-colors hover:border-primary/30 hover:text-primary"
            >
              <Globe className="size-3.5 text-primary" />
              <span>{language === "en" ? "EN → မြန်မာ" : "မြန်မာ → EN"}</span>
            </button>
          )}

          <Link
            href="/profile"
            aria-label={t.nav.profile}
            className="fintech-card-shadow inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-white text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
          >
            <Database className="size-[18px]" />
          </Link>
        </div>

        {/* Desktop Header Layout */}
        <div className="hidden w-full items-center justify-between gap-4 md:flex">
          <div className="min-w-0">
            {isHome ? (
              <>
                <p className="text-sm font-medium text-muted-foreground">
                  {t.greeting}
                </p>
                <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-foreground">
                  {SAMPLE_USER.name}{" "}
                  <span aria-hidden="true" className="inline-block">
                    👋
                  </span>
                </h1>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  {meta.title}
                </h1>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {meta.subtitle}
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language between English and Myanmar"
              className="fintech-card-shadow inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border/80 bg-white/90 px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/30 hover:text-primary"
            >
              <Globe className="size-3.5 text-primary" />
              <span>{language === "en" ? "English" : "မြန်မာ"}</span>
              <span className="rounded-full bg-[#F0EEFF] px-2 py-0.5 text-[10px] font-bold text-primary">
                {language === "en" ? "မြန်မာ" : "EN"}
              </span>
            </button>

            <Button
              type="button"
              variant="soft"
              size="icon"
              aria-label="Notifications"
              className="relative"
            >
              <Bell className="size-[18px] text-foreground" />
              <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-primary ring-2 ring-white" />
            </Button>

            <Link
              href="/settings"
              className="fintech-card-shadow flex h-10 items-center gap-2.5 rounded-full border border-border/80 bg-white/90 pr-3.5 pl-1.5 transition-colors hover:border-primary/25"
            >
              <span className="primary-pill-gradient flex size-7 items-center justify-center rounded-full text-[11px] font-bold text-white">
                {SAMPLE_USER.initials}
              </span>
              <span className="text-xs font-semibold text-foreground">
                {SAMPLE_USER.name}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
