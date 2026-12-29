import type { AppSettings } from "@/types/data-management";

export const SETTINGS_STORAGE_KEY = "finflow.settings.v1";

const DEFAULT_SETTINGS: AppSettings = {
  currency: "MMK",
  language: "en",
  lastBackupAt: null,
};

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedRaw: string | null | undefined = undefined;
let cachedSettings: AppSettings = DEFAULT_SETTINGS;
let storageListenerAttached = false;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  return !Number.isNaN(Date.parse(value));
}

export function sanitizeSettings(raw: unknown): AppSettings {
  if (!isRecord(raw)) return DEFAULT_SETTINGS;

  const language = raw.language === "my" ? "my" : "en";
  const currency = "MMK" as const;
  const lastBackupAt = isValidIsoTimestamp(raw.lastBackupAt)
    ? raw.lastBackupAt
    : null;

  return {
    currency,
    language,
    lastBackupAt,
  };
}

function readSettingsFromStorage(): AppSettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSettings;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedSettings = DEFAULT_SETTINGS;
      return cachedSettings;
    }

    const parsed: unknown = JSON.parse(raw);
    cachedSettings = sanitizeSettings(parsed);
    return cachedSettings;
  } catch {
    cachedRaw = null;
    cachedSettings = DEFAULT_SETTINGS;
    return cachedSettings;
  }
}

function writeSettingsToStorage(next: AppSettings): boolean {
  const sanitized = sanitizeSettings(next);
  const serialized = JSON.stringify(sanitized);

  cachedSettings = sanitized;
  cachedRaw = serialized;

  let persisted = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, serialized);
    } catch {
      persisted = false;
    }
  }

  emitChange();
  return persisted;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key === SETTINGS_STORAGE_KEY || event.key === null) {
    cachedRaw = undefined;
    readSettingsFromStorage();
    emitChange();
  }
}

export function subscribeSettings(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !storageListenerAttached) {
    window.addEventListener("storage", handleStorageEvent);
    storageListenerAttached = true;
  }

  return () => {
    listeners.delete(listener);
    if (
      listeners.size === 0 &&
      typeof window !== "undefined" &&
      storageListenerAttached
    ) {
      window.removeEventListener("storage", handleStorageEvent);
      storageListenerAttached = false;
    }
  };
}

export function getSettingsSnapshot(): AppSettings {
  return readSettingsFromStorage();
}

export function getSettingsServerSnapshot(): AppSettings {
  return DEFAULT_SETTINGS;
}

export function recordLastBackupTimestamp(isoTimestamp: string): boolean {
  const current = readSettingsFromStorage();
  return writeSettingsToStorage({
    ...current,
    lastBackupAt: isoTimestamp,
  });
}

export function replaceAppSettings(partial: Partial<AppSettings>): boolean {
  const current = readSettingsFromStorage();
  return writeSettingsToStorage({
    ...current,
    ...partial,
    currency: "MMK",
  });
}

export function clearAppSettings(): boolean {
  cachedSettings = DEFAULT_SETTINGS;
  cachedRaw = null;

  let cleared = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch {
      cleared = false;
    }
  }

  emitChange();
  return cleared;
}
