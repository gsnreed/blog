/**
 * Languages the site is published in.
 *
 * Adding a German version of a post: copy it to `src/content/posts/_de/` with the
 * same file name (and sub-folders), set `lang: de`, and drop any `slug:` line.
 * Fix relative image paths, which are now one folder deeper. Posts without a
 * German version appear on the German site in English, with a note.
 * A German About page goes in `src/content/pages/de/about.md`.
 * The first entry is the default and is
 * served without a URL prefix (`/posts/...`); the others get one (`/de/posts/...`).
 * Keep this in sync with `i18n.locales` in `astro.config.ts`.
 */
export const LOCALES = ["en", "de"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = LOCALES[0];

/** Short label shown on the language toggle, and the full language name. */
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  de: { short: "DE", name: "Deutsch" },
};

export function isLocale(value: string | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}
