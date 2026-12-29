"use client";

import { useSyncExternalStore } from "react";
import {
  getSettingsServerSnapshot,
  getSettingsSnapshot,
  subscribeSettings,
} from "@/lib/app-settings-storage";
import type { AppSettings } from "@/types/data-management";

export function useAppSettings(): AppSettings {
  return useSyncExternalStore(
    subscribeSettings,
    getSettingsSnapshot,
    getSettingsServerSnapshot
  );
}
