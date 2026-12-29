import type { Metadata } from "next";
import { ResourcesView } from "@/components/pages/ResourcesView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/resources/", dict.meta.resourcesTitle, dict.meta.resourcesDesc);

export default function ResourcesPage() {
  return <ResourcesView locale="en" />;
}
