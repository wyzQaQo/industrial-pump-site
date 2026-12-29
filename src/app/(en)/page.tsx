import type { Metadata } from "next";
import { HomeView } from "@/components/pages/HomeView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/", dict.meta.homeTitle, dict.meta.homeDesc);

export default function HomePage() {
  return <HomeView locale="en" />;
}
