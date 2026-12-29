import en from "@/messages/en.json";
import de from "@/messages/de.json";
import es from "@/messages/es.json";
import pt from "@/messages/pt.json";

export const SUPPORTED_LOCALES = ["en", "de", "es", "pt"] as const;
export const NON_DEFAULT_LOCALES = ["de", "es", "pt"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];
export type SiteDictionary = typeof en;

export const LOCALE_LABELS: Record<Locale, { code: string; nativeName: string; ogLocale: string }> = {
  en: { code: "EN", nativeName: "English", ogLocale: "en_US" },
  de: { code: "DE", nativeName: "Deutsch", ogLocale: "de_DE" },
  es: { code: "ES", nativeName: "Español", ogLocale: "es_ES" },
  pt: { code: "PT", nativeName: "Português (BR)", ogLocale: "pt_BR" },
};

const dictionaries: Record<Locale, SiteDictionary> = {
  en,
  de,
  es,
  pt,
};

export function isValidLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

/**
 * Normalizes a route path so trailing slashes remain consistent across English root
 * and localized prefixes (/de/, /es/, /pt/), while preserving hash fragments.
 */
export function localePath(locale: Locale, rawPath: string): string {
  const [pathOnly, hash] = rawPath.split("#");
  let normalized = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  if (normalized !== "/" && !normalized.endsWith("/")) {
    normalized = `${normalized}/`;
  }
  const prefixed =
    locale === "en"
      ? normalized
      : normalized === "/"
        ? `/${locale}/`
        : `/${locale}${normalized}`;
  return hash ? `${prefixed}#${hash}` : prefixed;
}

/**
 * Strips any leading locale prefix (/de, /es, /pt) from a pathname so the language
 * switcher can preserve the user's current route across languages.
 */
export function stripLocalePrefix(pathname: string): string {
  const cleaned = pathname.startsWith("/") ? pathname : `/${pathname}`;
  for (const loc of NON_DEFAULT_LOCALES) {
    if (cleaned === `/${loc}` || cleaned === `/${loc}/`) {
      return "/";
    }
    if (cleaned.startsWith(`/${loc}/`)) {
      return cleaned.slice(loc.length + 1);
    }
  }
  return cleaned || "/";
}
