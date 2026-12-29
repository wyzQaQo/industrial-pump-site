import type { CSSProperties, ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingRFQ } from "@/components/layout/FloatingRFQ";
import type { Locale } from "@/lib/i18n";
import { BRAND_NAME, CONTACT_EMAIL, OG_IMAGE_PATH, SITE_URL, WHATSAPP_DISPLAY } from "@/lib/seo";

interface SiteShellProps {
  locale: Locale;
  children: ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${OG_IMAGE_PATH}`,
    email: CONTACT_EMAIL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: WHATSAPP_DISPLAY,
        availableLanguage: ["English", "German", "Spanish", "Portuguese"],
      },
    ],
  };

  return (
    <html
      lang={locale}
      className="dark"
      style={
        {
          "--font-geist-sans": '"Inter", system-ui, -apple-system, sans-serif',
          "--font-geist-mono": '"JetBrains Mono", Consolas, monospace',
        } as CSSProperties
      }
      suppressHydrationWarning
    >
      <body
        className="bg-background text-foreground min-h-full flex flex-col antialiased"
        style={{ fontFamily: "var(--font-geist-sans)" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <FloatingRFQ locale={locale} />
      </body>
    </html>
  );
}
