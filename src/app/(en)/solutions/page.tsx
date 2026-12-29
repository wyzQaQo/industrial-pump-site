import type { Metadata } from "next";
import { SolutionsView } from "@/components/pages/SolutionsView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/solutions/", dict.meta.solutionsTitle, dict.meta.solutionsDesc);

export default function SolutionsPage() {
  return <SolutionsView locale="en" />;
}
