type TranslateFn = ((key: string) => string) & { has?: (key: string) => boolean };

/** Prefer i18n value; fall back when the key is missing or echoes the key name. */
export function safeTranslate(t: TranslateFn, key: string, fallback: string): string {
  if (typeof t.has === "function" && !t.has(key)) return fallback;
  const value = t(key);
  if (!value || value === key) return fallback;
  return value;
}
