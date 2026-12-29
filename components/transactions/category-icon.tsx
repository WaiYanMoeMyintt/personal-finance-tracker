"use client";

import {
  Briefcase,
  Car,
  Gift,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Shapes,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Utensils,
} from "lucide-react";
import { IconBadge } from "@/components/ui/icon-badge";
import { useCategories } from "@/hooks/use-categories";
import type { CategoryIconKey } from "@/lib/categories";
import type { IconTone } from "@/lib/mock-data";
import type { TransactionCategory, TransactionType } from "@/types/transaction";

export function CategoryGlyph({ icon }: { icon: CategoryIconKey }) {
  switch (icon) {
    case "briefcase":
      return <Briefcase />;
    case "laptop":
      return <Laptop />;
    case "store":
      return <Store />;
    case "gift":
      return <Gift />;
    case "sparkles":
      return <Sparkles />;
    case "utensils":
      return <Utensils />;
    case "car":
      return <Car />;
    case "home":
      return <Home />;
    case "shopping-bag":
      return <ShoppingBag />;
    case "heart-pulse":
      return <HeartPulse />;
    case "graduation-cap":
      return <GraduationCap />;
    case "smartphone":
      return <Smartphone />;
    case "shapes":
      return <Shapes />;
  }
}

interface CategoryIconBadgeProps {
  type: TransactionType;
  category: TransactionCategory;
  iconOverride?: CategoryIconKey;
  toneOverride?: IconTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CategoryIconBadge({
  type,
  category,
  iconOverride,
  toneOverride,
  size = "md",
  className,
}: CategoryIconBadgeProps) {
  const { findCategory } = useCategories();
  const matched = findCategory(type, category);
  const icon =
    iconOverride ?? matched?.icon ?? (type === "income" ? "sparkles" : "shapes");
  const tone =
    toneOverride ?? matched?.tone ?? (type === "income" ? "green" : "amber");

  return (
    <IconBadge tone={tone} shape="circle" size={size} className={className}>
      <CategoryGlyph icon={icon} />
    </IconBadge>
  );
}

export function CategoryMiniIcon({
  type,
  category,
  className,
}: {
  type: TransactionType;
  category: TransactionCategory;
  className?: string;
}) {
  const { findCategory } = useCategories();
  const matched = findCategory(type, category);
  const icon = matched?.icon ?? (type === "income" ? "sparkles" : "shapes");

  return (
    <span className={className} aria-hidden="true">
      <CategoryGlyph icon={icon} />
    </span>
  );
}
