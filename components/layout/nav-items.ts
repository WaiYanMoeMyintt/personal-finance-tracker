import {
  ArrowLeftRight,
  BarChart3,
  ClipboardCheck,
  Database,
  Home,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { TranslationDictionary } from "@/lib/i18n";

export interface NavItem {
  labelKey: keyof TranslationDictionary["nav"];
  descKey: keyof TranslationDictionary["nav"];
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    labelKey: "home",
    descKey: "homeDesc",
    href: "/",
    icon: Home,
  },
  {
    labelKey: "transactions",
    descKey: "transactionsDesc",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    labelKey: "insights",
    descKey: "insightsDesc",
    href: "/insights",
    icon: BarChart3,
  },
  {
    labelKey: "budget",
    descKey: "budgetDesc",
    href: "/budget",
    icon: ClipboardCheck,
  },
  {
    labelKey: "settings",
    descKey: "settingsDesc",
    href: "/settings",
    icon: Settings,
  },
  {
    labelKey: "profile",
    descKey: "profileDesc",
    href: "/profile",
    icon: Database,
  },
];

export const MOBILE_NAV_ITEMS: NavItem[] = [
  NAV_ITEMS[0], // Home
  NAV_ITEMS[1], // Transactions
  NAV_ITEMS[2], // Insights
  NAV_ITEMS[4], // Settings
];
