import type { Metadata } from "next";
import { LegalView } from "@/components/pages/LegalView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata("en", "/privacy-policy/", dict.meta.privacyTitle, dict.meta.privacyDesc, {
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return <LegalView locale="en" kind="privacy" />;
}
