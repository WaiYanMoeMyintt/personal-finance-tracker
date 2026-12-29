"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { cn } from "cn";
import { MOBILE_NAV_ITEMS } from "@/components/layout/nav-items";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";

export function BottomNav() {
  const pathname = usePathname();
  const { openAddModal } = useTransactions();
  const { t } = useLanguage();
  const leftItems = MOBILE_NAV_ITEMS.slice(0, 2);
  const rightItems = MOBILE_NAV_ITEMS.slice(2, 4);

  const renderLink = (item: (typeof MOBILE_NAV_ITEMS)[number]) => {
    const Icon = item.icon;
    const isActive =
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "group flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors duration-200",
          isActive
            ? "text-primary"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-xl transition-all duration-200",
            isActive && "bg-primary/10"
          )}
        >
          <Icon
            className={cn(
              "size-5 transition-transform duration-200 group-active:scale-95",
              isActive && "stroke-[2.25]"
            )}
          />
        </span>
        <span className="max-w-full truncate px-0.5 leading-none">
          {t.nav[item.labelKey]}
        </span>
      </Link>
    );
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-white/92 px-2 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-12px_rgba(65,58,160,0.14)] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between">
        {leftItems.map(renderLink)}

        {/* Center Elevated Floating Action Button */}
        <div className="flex flex-1 justify-center">
          <button
            type="button"
            aria-label={t.nav.addTransaction}
            onClick={() => openAddModal()}
            className="fab-glow -mt-6 flex size-13 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
          >
            <Plus className="size-6 stroke-[2.5]" />
          </button>
        </div>

        {rightItems.map(renderLink)}
      </div>
    </nav>
  );
}
