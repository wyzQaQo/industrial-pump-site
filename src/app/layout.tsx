import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingRFQ } from "@/components/layout/FloatingRFQ";

export const metadata: Metadata = {
  title: {
    default: "SinoWear Pump | Heavy-Duty Slurry Pumps & Chrome Iron Parts — Direct Manufacturer",
    template: "%s | SinoWear Pump",
  },
  description:
    "Leading manufacturer of heavy-duty slurry pumps, gravel pumps, and high chrome iron wear parts. Warman AH/HH/G series equivalents. Direct factory pricing. ISO certified. 280+ models shipped to 63+ countries.",
  keywords: [
    "slurry pump",
    "Warman pump equivalent",
    "heavy duty slurry pump",
    "chrome iron impeller",
    "volute liner replacement",
    "mining pump supplier",
    "dredging sand pump",
    "centrifugal slurry pump parts",
    "AH slurry pump",
    "high chrome pump parts",
  ],
  metadataBase: new URL("https://sinowearpump.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sinowearpump.com",
    siteName: "SinoWear Pump",
    title: "Heavy-Duty Slurry Pumps & Chrome Iron Parts | Direct Manufacturer",
    description: "Warman-equivalent slurry pumps and wear parts. Direct factory with ISO certification.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SinoWear Pump | Heavy-Duty Slurry Pump Manufacturer",
    description: "Direct manufacturer of industrial slurry pumps and chrome iron wear parts.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      style={{ "--font-geist-sans": '"Inter", system-ui, -apple-system, sans-serif', "--font-geist-mono": '"JetBrains Mono", Consolas, monospace' } as React.CSSProperties}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground min-h-full flex flex-col antialiased" style={{ fontFamily: 'var(--font-geist-sans)' }}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingRFQ />
      </body>
    </html>
  );
}
