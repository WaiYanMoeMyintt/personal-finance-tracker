import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { TransactionsProvider } from "@/components/transactions/transactions-provider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <TransactionsProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-1 pb-28 sm:px-6 md:px-8 md:pt-2 md:pb-10">
            {children}
          </main>
        </div>

        <BottomNav />
      </div>
    </TransactionsProvider>
  );
}
