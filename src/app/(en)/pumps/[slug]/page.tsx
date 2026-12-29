import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PumpDetailView } from "@/components/pages/PumpDetailView";
import { pumpModels } from "@/data/pumps";
import { buildPumpDetailMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return pumpModels.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = pumpModels.find((m) => m.slug === slug);
  if (!model) return { title: "Model Not Found | 100Pumps" };
  return buildPumpDetailMetadata("en", model);
}

export default async function PumpDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = pumpModels.find((m) => m.slug === slug);
  if (!model) notFound();
  return <PumpDetailView locale="en" model={model} />;
}
