import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PumpsView } from "@/components/pages/PumpsView";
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
  return buildPageMetadata(locale, "/pumps/", dict.meta.pumpsTitle, dict.meta.pumpsDesc);
}

export default async function LocalizedPumpsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <PumpsView locale={locale} />;
}
