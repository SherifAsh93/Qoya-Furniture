import type { Metadata } from "next";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "QOYA Furniture privacy policy — how we collect and use your information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 pb-20">
      <div className="max-w-[800px] mx-auto px-6 sm:px-10">
        <p className="text-[9px] tracking-[4px] uppercase text-[#B8935A] mb-3">Legal</p>
        <h1 className="font-display font-light text-[#1C1510] text-5xl sm:text-6xl mb-8">Privacy Policy</h1>
        <div className="w-10 h-px bg-[#B8935A] mb-8" />
        <p className="text-[11px] text-[#7A6A59] mb-10">Last updated: July 2025</p>

        <div className="space-y-10 text-[13px] text-[#7A6A59] leading-relaxed">

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">1. Introduction</h2>
            <p>QOYA Furniture (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or contact us.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>Name and contact details (phone number, email address)</li>
              <li>Product interest and inquiry details</li>
              <li>Communication records via our contact form or WhatsApp</li>
            </ul>
            <p className="mt-3">We may also collect non-personal browsing data (page views, device type) via analytics tools.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-1.5 ml-2">
              <li>To respond to your inquiries and provide customer service</li>
              <li>To follow up on product interest and purchase intent</li>
              <li>To improve our website and services</li>
              <li>To send relevant updates (only with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">4. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal data to third parties. We may share data with trusted service providers (e.g., hosting, email) solely to operate our business, who are bound by confidentiality agreements.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">5. Data Security</h2>
            <p>We implement industry-standard measures to protect your information. Inquiry data submitted through our contact form is stored securely in our private database and is accessible only to authorised QOYA team members.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">6. Cookies</h2>
            <p>Our website may use essential cookies to ensure proper functionality. We do not use advertising or tracking cookies without your explicit consent.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">7. Your Rights</h2>
            <p>You have the right to access, correct, or request deletion of your personal data at any time. To exercise these rights, please contact us at <a href={`mailto:${SITE.email}`} className="text-[#B8935A] hover:underline">{SITE.email}</a>.</p>
          </section>

          <section>
            <h2 className="font-display text-[#1C1510] text-2xl font-light mb-3">8. Contact</h2>
            <p>For any questions about this Privacy Policy, please contact us:</p>
            <div className="mt-3 space-y-1">
              <p><strong className="text-[#1C1510]">Email:</strong> <a href={`mailto:${SITE.email}`} className="text-[#B8935A] hover:underline">{SITE.email}</a></p>
              <p><strong className="text-[#1C1510]">Phone:</strong> {SITE.phone}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
