import type { Metadata } from "next";
import { LegalView } from "@/components/pages/LegalView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/terms-of-service/", dict.meta.termsTitle, dict.meta.termsDesc, {
  noIndex: true,
});

export default function TermsPage() {
  return <LegalView locale="en" kind="terms" />;
}
