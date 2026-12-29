import type { Metadata } from "next";
import type { PumpModel } from "@/data/pumps";
import { LOCALE_LABELS, SUPPORTED_LOCALES, localePath, type Locale } from "@/lib/i18n";

export const SITE_URL = "https://100pumps.com";
export const BRAND_NAME = "100Pumps";
export const CONTACT_EMAIL = "sales@100pumps.com";
export const WHATSAPP_DISPLAY = "+1 (786) 408-2951";
export const WHATSAPP_DIGITS = "17864082951";
export const OG_IMAGE_PATH = "/images/og-cover.jpg";

export function getWhatsappUrl(prefillMessage?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!prefillMessage) return base;
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

export function buildAbsoluteUrl(locale: Locale, path: string): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/**
 * Builds fully symmetric, absolute HTTPS canonical and bidirectional hreflang alternates
 * with x-default pointing to the English root URL.
 */
export function buildAlternates(locale: Locale, path: string) {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = buildAbsoluteUrl(loc, path);
  }
  languages["x-default"] = buildAbsoluteUrl("en", path);

  return {
    canonical: buildAbsoluteUrl(locale, path),
    languages,
  };
}

interface PageMetaOptions {
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
}

export function buildPageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  options: PageMetaOptions = {}
): Metadata {
  const canonicalUrl = buildAbsoluteUrl(locale, path);
  const imageUrl = `${SITE_URL}${options.ogImage || OG_IMAGE_PATH}`;

  return {
    title,
    description,
    keywords: options.keywords,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type: "website",
      locale: LOCALE_LABELS[locale].ogLocale,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: options.noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

/**
 * Generates market-compliant title & description lengths for individual pump datasheets
 * across en (<=60/155), de (<=65/150), es (<=60/155), and pt (<=60/155).
 */
export function buildPumpDetailMetadata(locale: Locale, model: PumpModel): Metadata {
  const titleMax = locale === "de" ? 65 : 60;
  const descMax = locale === "de" ? 150 : 155;

  const rawTitle = `${model.displayName[locale]} | ${BRAND_NAME}`;
  const title =
    rawTitle.length <= titleMax
      ? rawTitle
      : `${model.modelCode} ${model.series} Pump | ${BRAND_NAME}`;

  const suffixByLocale: Record<Locale, string> = {
    en: ` Max ${model.maxFlowM3H} m³/h, ${model.maxHeadM} m head, ${model.phRange}.`,
    de: ` Max. ${model.maxFlowM3H} m³/h, ${model.maxHeadM} m, ${model.phRange}.`,
    es: ` Máx. ${model.maxFlowM3H} m³/h, ${model.maxHeadM} m, ${model.phRange}.`,
    pt: ` Máx. ${model.maxFlowM3H} m³/h, ${model.maxHeadM} m, ${model.phRange}.`,
  };

  const fullDesc = `${model.description[locale]}${suffixByLocale[locale]}`;
  const description =
    fullDesc.length <= descMax ? fullDesc : `${fullDesc.slice(0, descMax - 1).trimEnd()}…`;

  return buildPageMetadata(locale, `/pumps/${model.slug}/`, title, description, {
    ogImage: model.image,
    keywords: [model.modelCode, model.warmanEquivalent, ...model.applications[locale]],
  });
}
