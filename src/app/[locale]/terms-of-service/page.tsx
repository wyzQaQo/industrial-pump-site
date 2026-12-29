import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalView } from "@/components/pages/LegalView";
import { NON_DEFAULT_LOCALES, getDictionary, isNonDefaultLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildPageMetadata(locale, "/terms-of-service/", dict.meta.termsTitle, dict.meta.termsDesc, {
    noIndex: true,
  });
}

export default async function LocalizedTermsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <LegalView locale={locale} kind="terms" />;
}
