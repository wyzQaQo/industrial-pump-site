import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | SinoWear Pump",
  description: "SinoWear Pump Technology terms of service — conditions governing the use of our website and services.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <div className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <span className="text-text-secondary">Terms of Service</span>
        </nav>

        <h1 className="text-3xl font-black text-text-primary tracking-tight mb-8">Terms of Service</h1>
        <p className="text-xs text-text-muted mb-8">Last updated: January 2026</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-text-secondary">
          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">1. Acceptance of Terms</h2>
            <p className="text-sm leading-relaxed">
              By accessing sinowearpump.com (&quot;the Website&quot;), you agree to be bound
              by these Terms of Service. If you do not agree, please do not use the Website.
              SinoWear Pump Technology Co., Ltd. (&quot;SinoWear&quot;, &quot;we&quot;, &quot;us&quot;) reserves the right
              to update these terms at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">2. Website Content</h2>
            <p className="text-sm leading-relaxed">
              All content on this Website — including product specifications, performance
              data, technical drawings, images, and text — is provided for informational
              purposes. While we strive for accuracy, specifications may change without
              notice. Always confirm critical parameters with our engineering team before
              making procurement decisions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">3. Intellectual Property</h2>
            <p className="text-sm leading-relaxed">
              All trademarks, logos, product names, and content on this Website are the
              property of SinoWear Pump Technology Co., Ltd. Warman is a registered trademark
              of Weir Minerals. References to Warman model numbers are for compatibility
              identification purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">4. Product Orders &amp; Quotes</h2>
            <p className="text-sm leading-relaxed">
              Submitting an RFQ form does not constitute a binding order. All quotations
              are valid for 30 days unless otherwise stated. Orders are confirmed only
              upon receipt of a signed Proforma Invoice (PI) and agreed payment terms.
              SinoWear reserves the right to refuse service to anyone for any reason.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">5. Warranty</h2>
            <p className="text-sm leading-relaxed">
              SinoWear warrants that all products are free from defects in materials
              and workmanship under normal use for 12 months from shipment or 2,000
              operating hours, whichever occurs first. This warranty covers manufacturing
              defects only and excludes normal wear, improper installation, or operation
              outside specified conditions.
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Wear parts (impellers, liners, throatbushes) are consumables and are not
              covered under warranty except for material composition defects verified
              by spectrometer analysis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">6. Limitation of Liability</h2>
            <p className="text-sm leading-relaxed">
              In no event shall SinoWear be liable for indirect, incidental, special,
              or consequential damages arising from the use of or inability to use our
              products or Website. Our total liability for any claim shall not exceed
              the purchase price of the specific product giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">7. Governing Law</h2>
            <p className="text-sm leading-relaxed">
              These terms are governed by the laws of the People&apos;s Republic of China.
              Any disputes shall be resolved through negotiation, mediation, or
              arbitration in Shijiazhuang, Hebei, PRC.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">8. Contact</h2>
            <p className="text-sm leading-relaxed">
              For questions about these terms, contact:
            </p>
            <p className="text-sm leading-relaxed mt-2">
              SinoWear Pump Technology Co., Ltd.
              <br />
              Email: <span className="text-brand-blue">legal@sinowearpump.com</span>
              <br />
              Address: Shijiazhuang, Hebei, China
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
