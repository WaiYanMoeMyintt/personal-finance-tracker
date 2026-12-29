"use client";

import * as React from "react";
import {
  AlertTriangle,
  Pencil,
  Plus,
  Tags,
  Trash2,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IconBadge } from "@/components/ui/icon-badge";
import { Input, Label } from "@/components/ui/input";
import {
  CategoryGlyph,
  CategoryIconBadge,
} from "@/components/transactions/category-icon";
import { useCategories } from "@/hooks/use-categories";
import { useLanguage } from "@/hooks/use-language";
import { useTransactions } from "@/hooks/use-transactions";
import type { CategoryIconKey } from "@/lib/categories";
import {
  AVAILABLE_CATEGORY_ICONS,
  AVAILABLE_CATEGORY_TONES,
  addCustomCategory,
  deleteCustomCategory,
  updateCategoryItem,
} from "@/lib/category-storage";
import type { IconTone } from "@/lib/mock-data";
import { renameTransactionsCategory } from "@/lib/transaction-storage";
import type { CategoryItem } from "@/types/category";
import type { TransactionType } from "@/types/transaction";

const TONE_SWATCH_CLASS: Record<IconTone, string> = {
  purple: "bg-[#7B4EFF]",
  mint: "bg-[#1EA975]",
  blue: "bg-[#3B82F6]",
  orange: "bg-[#F57C2D]",
  amber: "bg-[#E5A910]",
  teal: "bg-[#14A8B0]",
  green: "bg-[#28B45E]",
};

export function CategoryManagementCard() {
  const { incomeCategories, expenseCategories, getByType } = useCategories();
  const { transactions } = useTransactions();
  const { t, getCategoryLabel } = useLanguage();

  const [activeTab, setActiveTab] = React.useState<TransactionType>("expense");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingCategory, setEditingCategory] =
    React.useState<CategoryItem | null>(null);
  const [formNonce, setFormNonce] = React.useState(0);
  const [deletingCategory, setDeletingCategory] =
    React.useState<CategoryItem | null>(null);

  const visibleCategories =
    activeTab === "income" ? incomeCategories : expenseCategories;

  const usageMap = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const tx of transactions) {
      const key = `${tx.type}:${tx.category.trim().toLowerCase()}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [transactions]);

  const getUsageCount = (cat: CategoryItem): number =>
    usageMap.get(`${cat.type}:${cat.name.trim().toLowerCase()}`) ?? 0;

  const openAdd = () => {
    setEditingCategory(null);
    setFormNonce((n) => n + 1);
    setFormOpen(true);
  };

  const openEdit = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setFormNonce((n) => n + 1);
    setFormOpen(true);
  };

  const deletingUsageCount = deletingCategory
    ? getUsageCount(deletingCategory)
    : 0;

  const replacementOptions = React.useMemo(() => {
    if (!deletingCategory) return [];
    return getByType(deletingCategory.type).filter(
      (c) => c.id !== deletingCategory.id
    );
  }, [deletingCategory, getByType]);

  return (
    <Card className="animate-fade-up delay-150 space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconBadge tone="blue" size="md">
            <Tags />
          </IconBadge>
          <div>
            <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
              {t.settingsUi.categoriesTitle}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t.settingsUi.categoriesSubtitle}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="gradient"
          size="sm"
          className="rounded-full px-3.5"
          onClick={openAdd}
        >
          <Plus className="size-3.5 stroke-[2.5]" />
          <span>{t.settingsUi.addCategory}</span>
        </Button>
      </div>

      {/* Expense / Income Tab Switcher */}
      <div
        role="tablist"
        aria-label={t.settingsUi.categoriesTitle}
        className="grid grid-cols-2 rounded-full border border-border/80 bg-[#F4F3FB] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "expense"}
          onClick={() => setActiveTab("expense")}
          className={cn(
            "flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-all duration-200",
            activeTab === "expense"
              ? "primary-pill-gradient text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span>{t.common.expense}</span>
          <span className="tabular-nums opacity-85">
            ({expenseCategories.length})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "income"}
          onClick={() => setActiveTab("income")}
          className={cn(
            "flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-all duration-200",
            activeTab === "income"
              ? "primary-pill-gradient text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span>{t.common.income}</span>
          <span className="tabular-nums opacity-85">
            ({incomeCategories.length})
          </span>
        </button>
      </div>

      {/* Category Rows */}
      <div className="divide-y divide-border/70 rounded-2xl border border-border/80 bg-[#FAF9FE]/70 p-1.5">
        {visibleCategories.map((cat) => {
          const usage = getUsageCount(cat);
          return (
            <div
              key={cat.id}
              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white"
            >
              <div className="flex min-w-0 items-center gap-3">
                <CategoryIconBadge
                  type={cat.type}
                  category={cat.name}
                  iconOverride={cat.icon}
                  toneOverride={cat.tone}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {getCategoryLabel(cat.name)}
                    </p>
                    <Badge variant={cat.isDefault ? "secondary" : "default"}>
                      {cat.isDefault
                        ? t.common.defaultBadge
                        : t.common.customBadge}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {usage > 0
                      ? `${t.settingsUi.inUseLabel} ${usage} ${usage === 1 ? t.common.transaction : t.common.transactions}`
                      : t.settingsUi.unusedLabel}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`${t.common.edit} ${cat.name}`}
                  title={t.settingsUi.editCategory}
                  onClick={() => openEdit(cat)}
                  className="text-muted-foreground hover:bg-[#EEECFF] hover:text-primary"
                >
                  <Pencil className="size-3.5" />
                </Button>

                {!cat.isDefault && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${t.common.delete} ${cat.name}`}
                    title={t.settingsUi.deleteCategory}
                    onClick={() => setDeletingCategory(cat)}
                    className="text-muted-foreground hover:bg-[#FDECEC] hover:text-[#DF5B57]"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Category Modal */}
      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingCategory(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingCategory
                ? t.settingsUi.editCategory
                : t.settingsUi.addCategory}
            </DialogTitle>
            <DialogDescription>
              {editingCategory
                ? t.settingsUi.categoriesSubtitle
                : t.settingsUi.categoriesSubtitle}
            </DialogDescription>
          </DialogHeader>

          {formOpen && (
            <CategoryFormBody
              key={`${editingCategory?.id ?? "new"}-${formNonce}`}
              initialType={editingCategory?.type ?? activeTab}
              editingCategory={editingCategory}
              onCancel={() => {
                setFormOpen(false);
                setEditingCategory(null);
              }}
              onSuccess={() => {
                setFormOpen(false);
                setEditingCategory(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Safe Delete Category Modal */}
      <Dialog
        open={deletingCategory !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingCategory(null);
        }}
      >
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{t.settingsUi.deleteCategory}</DialogTitle>
            <DialogDescription>
              {t.settingsUi.deleteCategoryDesc}
            </DialogDescription>
          </DialogHeader>

          {deletingCategory && (
            <DeleteCategoryBody
              key={deletingCategory.id}
              category={deletingCategory}
              usageCount={deletingUsageCount}
              replacementOptions={replacementOptions}
              onCancel={() => setDeletingCategory(null)}
              onDeleted={() => setDeletingCategory(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

interface CategoryFormBodyProps {
  initialType: TransactionType;
  editingCategory: CategoryItem | null;
  onCancel: () => void;
  onSuccess: () => void;
}

function CategoryFormBody({
  initialType,
  editingCategory,
  onCancel,
  onSuccess,
}: CategoryFormBodyProps) {
  const { t } = useLanguage();
  const [type, setType] = React.useState<TransactionType>(initialType);
  const [name, setName] = React.useState(editingCategory?.name ?? "");
  const [icon, setIcon] = React.useState<CategoryIconKey>(
    editingCategory?.icon ?? (initialType === "income" ? "sparkles" : "shapes")
  );
  const [tone, setTone] = React.useState<IconTone>(
    editingCategory?.tone ?? "purple"
  );
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (editingCategory) {
      const result = updateCategoryItem(editingCategory.id, {
        name,
        icon,
        tone,
      });
      if (!result.updated) {
        setError(result.error ?? "Unable to update category.");
        return;
      }

      // Safely cascade rename to existing transactions so no record is orphaned
      if (
        result.previousName &&
        result.previousName.toLowerCase() !== result.updated.name.toLowerCase()
      ) {
        renameTransactionsCategory(
          editingCategory.type,
          result.previousName,
          result.updated.name
        );
      }

      onSuccess();
      return;
    }

    const result = addCustomCategory({ name, type, icon, tone });
    if (!result.category) {
      setError(result.error ?? "Unable to add category.");
      return;
    }
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      {/* Live Preview */}
      <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-[#FAF9FE] p-3">
        <IconBadge tone={tone} size="md">
          <CategoryGlyph icon={icon} />
        </IconBadge>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {name.trim() || t.settingsUi.categoryName}
          </p>
          <p className="text-xs text-muted-foreground">
            {type === "income" ? t.common.income : t.common.expense}
          </p>
        </div>
      </div>

      {/* Type Selector (only when creating new category) */}
      {!editingCategory && (
        <div className="space-y-1.5">
          <Label>{t.transactionsUi.typeLabel}</Label>
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-border/80 bg-[#F3F2FA] p-1">
            <button
              type="button"
              onClick={() => setType("expense")}
              className={cn(
                "h-9 cursor-pointer rounded-xl text-xs font-semibold transition-all",
                type === "expense"
                  ? "bg-white text-[#DF5B57] shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.common.expense}
            </button>
            <button
              type="button"
              onClick={() => setType("income")}
              className={cn(
                "h-9 cursor-pointer rounded-xl text-xs font-semibold transition-all",
                type === "income"
                  ? "bg-white text-[#18A572] shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.common.income}
            </button>
          </div>
        </div>
      )}

      {/* Category Name */}
      <div className="space-y-1.5">
        <Label htmlFor="cat-name">{t.settingsUi.categoryName}</Label>
        <Input
          id="cat-name"
          value={name}
          maxLength={40}
          placeholder={t.settingsUi.categoryNamePlaceholder}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={Boolean(error)}
          autoFocus
        />
        {error && <p className="text-xs font-medium text-destructive">{error}</p>}
      </div>

      {/* Color Tone Picker */}
      <div className="space-y-1.5">
        <Label>{t.settingsUi.chooseColor}</Label>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_CATEGORY_TONES.map((optionTone) => (
            <button
              key={optionTone}
              type="button"
              aria-label={`Select ${optionTone} color`}
              onClick={() => setTone(optionTone)}
              className={cn(
                "flex size-8 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-105",
                tone === optionTone
                  ? "border-primary ring-2 ring-primary/25"
                  : "border-transparent"
              )}
            >
              <span
                className={cn(
                  "size-5 rounded-full",
                  TONE_SWATCH_CLASS[optionTone]
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Icon Picker */}
      <div className="space-y-1.5">
        <Label>{t.settingsUi.chooseIcon}</Label>
        <div className="grid grid-cols-7 gap-1.5">
          {AVAILABLE_CATEGORY_ICONS.map((iconKey) => (
            <button
              key={iconKey}
              type="button"
              aria-label={`Select ${iconKey} icon`}
              onClick={() => setIcon(iconKey)}
              className={cn(
                "flex size-9 cursor-pointer items-center justify-center rounded-xl border transition-all [&_svg]:size-4",
                icon === iconKey
                  ? "border-primary bg-[#EFEDFF] text-primary"
                  : "border-border/80 bg-[#FAF9FE] text-muted-foreground hover:bg-white hover:text-foreground"
              )}
            >
              <CategoryGlyph icon={iconKey} />
            </button>
          ))}
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button type="submit" variant="gradient" size="lg">
          {editingCategory ? t.common.saveChanges : t.settingsUi.addCategory}
        </Button>
      </DialogFooter>
    </form>
  );
}

interface DeleteCategoryBodyProps {
  category: CategoryItem;
  usageCount: number;
  replacementOptions: CategoryItem[];
  onCancel: () => void;
  onDeleted: () => void;
}

function DeleteCategoryBody({
  category,
  usageCount,
  replacementOptions,
  onCancel,
  onDeleted,
}: DeleteCategoryBodyProps) {
  const { t, getCategoryLabel } = useLanguage();
  const defaultFallback =
    replacementOptions.find((c) => c.name === "Other")?.name ??
    replacementOptions[0]?.name ??
    "";

  const [replacementName, setReplacementName] =
    React.useState<string>(defaultFallback);
  const [error, setError] = React.useState<string | null>(null);

  const handleConfirm = () => {
    if (usageCount > 0) {
      if (!replacementName) {
        setError("Please select a replacement category first.");
        return;
      }
      renameTransactionsCategory(category.type, category.name, replacementName);
    }

    const res = deleteCustomCategory(category.id);
    if (!res.deleted) {
      setError(res.error ?? "Unable to delete category.");
      return;
    }
    onDeleted();
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-[#FAF9FE] p-3">
        <CategoryIconBadge
          type={category.type}
          category={category.name}
          iconOverride={category.icon}
          toneOverride={category.tone}
          size="sm"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {getCategoryLabel(category.name)}
          </p>
          <p className="text-xs text-muted-foreground">
            {category.type === "income" ? t.common.income : t.common.expense}
          </p>
        </div>
      </div>

      {usageCount > 0 && (
        <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-950">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">
                {t.settingsUi.reassignWarningTitle}
              </p>
              <p className="mt-0.5 text-amber-900/90">
                {t.settingsUi.inUseLabel} {usageCount}{" "}
                {usageCount === 1
                  ? t.common.transaction
                  : t.common.transactions}
                .
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reassign-category" className="text-amber-950">
              {t.settingsUi.reassignLabel}
            </Label>
            <select
              id="reassign-category"
              value={replacementName}
              onChange={(e) => setReplacementName(e.target.value)}
              className="h-10 w-full rounded-xl border border-amber-300 bg-white px-3 text-xs font-medium text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {replacementOptions.map((opt) => (
                <option key={opt.id} value={opt.name}>
                  {getCategoryLabel(opt.name)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {error && <p className="text-xs font-medium text-destructive">{error}</p>}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          {t.common.cancel}
        </Button>
        <Button
          type="button"
          variant="destructive"
          disabled={usageCount > 0 && !replacementName}
          onClick={handleConfirm}
        >
          {usageCount > 0
            ? t.settingsUi.reassignAndDelete
            : t.common.delete}
        </Button>
      </DialogFooter>
    </div>
  );
}
