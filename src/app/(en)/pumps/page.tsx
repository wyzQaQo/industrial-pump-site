import type { Metadata } from "next";
import { PumpsView } from "@/components/pages/PumpsView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/pumps/", dict.meta.pumpsTitle, dict.meta.pumpsDesc);

export default function PumpsPage() {
  return <PumpsView locale="en" />;
}
