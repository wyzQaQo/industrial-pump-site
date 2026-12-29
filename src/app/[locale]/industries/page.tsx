import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustriesView } from "@/components/pages/IndustriesView";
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
  return buildPageMetadata(locale, "/industries/", dict.meta.industriesTitle, dict.meta.industriesDesc);
}

export default async function LocalizedIndustriesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <IndustriesView locale={locale} />;
}
