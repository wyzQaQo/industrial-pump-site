import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  LOCALE_LABELS,
  NON_DEFAULT_LOCALES,
  getDictionary,
  isNonDefaultLocale,
} from "@/lib/i18n";
import { BRAND_NAME, OG_IMAGE_PATH, SITE_URL, buildAbsoluteUrl } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.homeTitle,
      template: "%s",
    },
    description: dict.meta.homeDesc,
    openGraph: {
      type: "website",
      locale: LOCALE_LABELS[locale].ogLocale,
      url: buildAbsoluteUrl(locale, "/"),
      siteName: BRAND_NAME,
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      images: [{ url: `${SITE_URL}${OG_IMAGE_PATH}`, width: 1200, height: 630, alt: dict.meta.homeTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDesc,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function LocalizedRootLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
