import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/about/", dict.meta.aboutTitle, dict.meta.aboutDesc);

export default function AboutPage() {
  return <AboutView locale="en" />;
}
