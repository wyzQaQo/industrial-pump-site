import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | SinoWear Pump",
  description: "SinoWear Pump Technology privacy policy — how we collect, use, and protect your personal data.",
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <span className="text-text-secondary">Privacy Policy</span>
        </nav>

        <h1 className="text-3xl font-black text-text-primary tracking-tight mb-8">Privacy Policy</h1>
        <p className="text-xs text-text-muted mb-8">Last updated: January 2026</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-text-secondary">
          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">1. Information We Collect</h2>
            <p className="text-sm leading-relaxed">
              When you submit a Request for Quote (RFQ) or contact form on sinowearpump.com,
              we collect the following information: your name, company name, email address,
              phone number (optional), country, and the technical details of your pump inquiry
              (flow rate, head, slurry type, etc.).
            </p>
            <p className="text-sm leading-relaxed mt-2">
              We also collect anonymous usage data through standard web analytics
              (page views, session duration, geographic region) to improve our website experience.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">2. How We Use Your Information</h2>
            <p className="text-sm leading-relaxed">Your information is used exclusively for:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
              <li>Responding to your pump inquiry and providing technical proposals</li>
              <li>Communicating order status, shipping updates, and after-sales support</li>
              <li>Internal business analytics to improve our products and services</li>
              <li>Legal compliance and fraud prevention</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">3. Data Sharing</h2>
            <p className="text-sm leading-relaxed">
              We do <strong className="text-text-primary">not</strong> sell, rent, or trade your
              personal information to third parties. We may share necessary information with:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm mt-2">
              <li>Shipping carriers and logistics partners for order fulfillment</li>
              <li>Payment processors for invoice settlement (banking partners only)</li>
              <li>Legal authorities when required by applicable law</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">4. Data Security</h2>
            <p className="text-sm leading-relaxed">
              We implement industry-standard security measures including SSL/TLS
              encryption, access controls, and regular security audits. Your data
              is stored on secured servers with restricted access.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">5. Cookies</h2>
            <p className="text-sm leading-relaxed">
              Our website uses essential cookies for session management and
              analytics cookies (Google Analytics) to understand site usage.
              You may disable cookies in your browser settings; this will not
              affect your ability to submit RFQ forms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">6. Your Rights</h2>
            <p className="text-sm leading-relaxed">
              You have the right to access, correct, or delete your personal
              data at any time. To exercise these rights, contact us at:
            </p>
            <p className="text-sm leading-relaxed mt-2">
              Email: <span className="text-brand-blue">privacy@sinowearpump.com</span>
              <br />
              Address: SinoWear Pump Technology Co., Ltd., Shijiazhuang, Hebei, China
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-3">7. Changes to This Policy</h2>
            <p className="text-sm leading-relaxed">
              We may update this privacy policy periodically. Material changes
              will be communicated via our website. Continued use of our services
              constitutes acceptance of the updated policy.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
