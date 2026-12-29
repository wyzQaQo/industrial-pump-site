import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactView } from "@/components/pages/ContactView";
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
  return buildPageMetadata(locale, "/contact/", dict.meta.contactTitle, dict.meta.contactDesc);
}

export default async function LocalizedContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ContactView locale={locale} />;
}
