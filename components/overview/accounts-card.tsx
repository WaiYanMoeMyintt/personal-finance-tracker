import Link from "next/link";
import { ChevronRight, Landmark, TrendingUp, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { SAMPLE_ACCOUNTS, type AccountItem } from "@/lib/mock-data";

function AccountIcon({ icon }: { icon: AccountItem["icon"] }) {
  switch (icon) {
    case "wallet":
      return <Wallet />;
    case "landmark":
      return <Landmark />;
    case "trending-up":
      return <TrendingUp />;
  }
}

export function AccountsCard() {
  return (
    <section aria-label="Accounts" className="animate-fade-up delay-75 space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
          Accounts
        </h2>
        <Link
          href="/profile"
          className="text-xs font-semibold text-primary transition-colors hover:text-primary/80"
        >
          See All
        </Link>
      </div>

      <Card className="divide-y divide-border/70 overflow-hidden p-1.5">
        {SAMPLE_ACCOUNTS.map((account) => (
          <div
            key={account.id}
            className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-3 transition-colors duration-200 hover:bg-[#F7F6FD]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <IconBadge
                tone={account.tone}
                shape="circle"
                size="md"
                className="group-hover:scale-105"
              >
                <AccountIcon icon={account.icon} />
              </IconBadge>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {account.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {account.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span className="tabular-nums text-sm font-semibold text-foreground">
                {account.balance}
              </span>
              <ChevronRight className="size-4 text-muted-foreground/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
          </div>
        ))}
      </Card>
    </section>
  );
}
