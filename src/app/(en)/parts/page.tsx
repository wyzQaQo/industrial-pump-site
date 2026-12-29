import type { Metadata } from "next";
import { PartsView } from "@/components/pages/PartsView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/parts/", dict.meta.partsTitle, dict.meta.partsDesc);

export default function PartsPage() {
  return <PartsView locale="en" />;
}
