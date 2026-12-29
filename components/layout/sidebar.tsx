"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Plus, Wallet } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import { SAMPLE_USER } from "@/lib/mock-data";

export function Sidebar() {
  const pathname = usePathname();
  const { openAddModal } = useTransactions();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <aside
      aria-label="Desktop navigation"
      className="sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col border-r border-sidebar-border/80 bg-white/85 px-4 py-5 backdrop-blur-xl md:flex lg:w-[272px]"
    >
      {/* Brand Mark */}
      <Link
        href="/"
        className="group flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-opacity hover:opacity-90"
      >
        <div className="primary-pill-gradient flex size-10 items-center justify-center rounded-2xl text-white transition-transform duration-200 group-hover:scale-105">
          <Wallet className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[16px] font-bold tracking-tight text-foreground">
            {t.appName}
          </p>
          <p className="truncate text-[11px] font-medium text-muted-foreground">
            {t.appTagline}
          </p>
        </div>
      </Link>

      {/* Primary Add Transaction Action */}
      <div className="mt-5">
        <Button
          type="button"
          variant="gradient"
          size="lg"
          className="w-full justify-center rounded-2xl"
          onClick={() => openAddModal()}
        >
          <Plus className="size-4 stroke-[2.5]" />
          <span>{t.nav.addTransaction}</span>
        </Button>
      </div>

      {/* Navigation Links */}
      <nav className="mt-5 flex-1 space-y-1 overflow-y-auto">
        <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground/80 uppercase">
          {t.nav.menu}
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-[#EEECFF] text-primary shadow-[inset_0_0_0_1px_rgba(94,92,230,0.12)]"
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {isActive && (
                <span className="absolute left-0 h-5 w-1 rounded-r-full bg-primary" />
              )}
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                  isActive
                    ? "bg-white text-primary shadow-xs"
                    : "bg-transparent text-muted-foreground group-hover:bg-white/80 group-hover:text-foreground"
                )}
              >
                <Icon className="size-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block truncate leading-tight">
                  {t.nav[item.labelKey]}
                </span>
                <span className="block truncate text-[11px] font-normal text-muted-foreground/80">
                  {t.nav[item.descKey]}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Quick Language Switcher & User Card */}
      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={toggleLanguage}
          className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-primary/12 bg-gradient-to-br from-[#F4F2FF] to-[#EEF4FF] px-3.5 py-2.5 text-left transition-colors hover:border-primary/30"
        >
          <span className="flex items-center gap-2 text-xs font-semibold text-primary">
            <Globe className="size-3.5" />
            <span>{language === "en" ? "English" : "မြန်မာ"}</span>
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-primary shadow-2xs">
            {language === "en" ? "မြန်မာ" : "EN"}
          </span>
        </button>

        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-2xl border border-border/80 bg-[#FAF9FE] p-2.5 transition-colors hover:border-primary/25 hover:bg-white"
        >
          <div className="primary-pill-gradient flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
            {SAMPLE_USER.initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-foreground">
              {SAMPLE_USER.name}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              MMK · {language === "en" ? "English" : "မြန်မာ"}
            </p>
          </div>
        </Link>
      </div>
    </aside>
  );
}
