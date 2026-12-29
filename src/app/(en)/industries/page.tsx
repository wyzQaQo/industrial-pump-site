import type { Metadata } from "next";
import { IndustriesView } from "@/components/pages/IndustriesView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/industries/", dict.meta.industriesTitle, dict.meta.industriesDesc);

export default function IndustriesPage() {
  return <IndustriesView locale="en" />;
}
