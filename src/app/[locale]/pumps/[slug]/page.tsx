import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PumpDetailView } from "@/components/pages/PumpDetailView";
import { pumpModels } from "@/data/pumps";
import { NON_DEFAULT_LOCALES, isNonDefaultLocale } from "@/lib/i18n";
import { buildPumpDetailMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    pumpModels.map((model) => ({ locale, slug: model.slug }))
  );
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const model = pumpModels.find((m) => m.slug === slug);
  if (!model) return { title: "Model Not Found | 100Pumps" };
  return buildPumpDetailMetadata(locale, model);
}

export default async function LocalizedPumpDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  const model = pumpModels.find((m) => m.slug === slug);
  if (!model) notFound();
  return <PumpDetailView locale={locale} model={model} />;
}
