import { AppPreferencesCard } from "@/components/settings/app-preferences-card";
import { CategoryManagementCard } from "@/components/settings/category-management-card";
import { CurrencySettingsCard } from "@/components/settings/currency-settings-card";
import { LanguageSettingsCard } from "@/components/settings/language-settings-card";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <LanguageSettingsCard />
      <CurrencySettingsCard />
      <CategoryManagementCard />
      <AppPreferencesCard />
    </div>
  );
}
