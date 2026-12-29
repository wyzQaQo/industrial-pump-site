import type { Metadata } from "next";
import { ContactView } from "@/components/pages/ContactView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/contact/", dict.meta.contactTitle, dict.meta.contactDesc);

export default function ContactPage() {
  return <ContactView locale="en" />;
}
