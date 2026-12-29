"use client";

import * as React from "react";
import { useAppSettings } from "@/hooks/use-app-settings";
import { replaceAppSettings } from "@/lib/app-settings-storage";
import { TRANSLATIONS, translateCategoryName } from "@/lib/i18n";
import type { AppLanguage } from "@/types/data-management";

export function useLanguage() {
  const settings = useAppSettings();
  const language = settings.language;

  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language === "my" ? "my" : "en";
    }
  }, [language]);

  const setLanguage = React.useCallback((next: AppLanguage) => {
    replaceAppSettings({ language: next });
  }, []);

  const toggleLanguage = React.useCallback(() => {
    replaceAppSettings({ language: language === "en" ? "my" : "en" });
  }, [language]);

  const t = TRANSLATIONS[language];

  const getCategoryLabel = React.useCallback(
    (name: string) => translateCategoryName(name, language),
    [language]
  );

  return {
    language,
    setLanguage,
    toggleLanguage,
    t,
    getCategoryLabel,
  };
}
