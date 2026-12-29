import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { getDictionary } from "@/lib/i18n";
import { BRAND_NAME, OG_IMAGE_PATH, SITE_URL } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: dict.meta.homeTitle,
    template: "%s",
  },
  description: dict.meta.homeDesc,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: BRAND_NAME,
    title: dict.meta.homeTitle,
    description: dict.meta.homeDesc,
    images: [{ url: `${SITE_URL}${OG_IMAGE_PATH}`, width: 1200, height: 630, alt: dict.meta.homeTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta.homeTitle,
    description: dict.meta.homeDesc,
    images: [`${SITE_URL}${OG_IMAGE_PATH}`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
