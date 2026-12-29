import type { Metadata } from "next";
import { FactoryView } from "@/components/pages/FactoryView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/factory/", dict.meta.factoryTitle, dict.meta.factoryDesc);

export default function FactoryPage() {
  return <FactoryView locale="en" />;
}
