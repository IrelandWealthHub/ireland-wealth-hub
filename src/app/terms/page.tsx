import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Ireland Wealth Hub",
  description:
    "Terms of Service for Ireland Wealth Hub — read the conditions for using our website and educational content.",
};

export default function TermsPage() {
  const lastUpdated = "1 September 2026";

  return (
    <article className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 border-b border-gold/20 pb-8">
          <h1 className="font-display text-3xl font-bold text-gold sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-cream/60">Last updated: {lastUpdated}</p>
        </header>

        <div className="space-y-8 text-base leading-relaxed text-cream/90">
          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Ireland Wealth Hub website at{" "}
              <span className="text-cream">irelandwealthhub.com</span> (the
              &ldquo;Site&rdquo;), you agree to be bound by these Terms of
              Service. If you do not agree, please do not use the Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              2. About Our Service
            </h2>
            <p>
              Ireland Wealth Hub provides general educational content related to
              Irish culture, personal finance, health and wellness, and travel
              within Ireland. The Site is intended for informational and
              entertainment purposes only.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              3. Not Professional Advice
            </h2>
            <p>
              Content on the Site does not constitute financial, investment, tax,
              legal, or medical advice. Nothing published here should be treated
              as a recommendation to buy, sell, or hold any investment, or as
              guidance for medical or health decisions. You should consult a
              qualified professional before acting on any information you read on
              the Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              4. Intellectual Property
            </h2>
            <p>
              All text, graphics, logos, images, and other materials on the Site
              are owned by or licensed to Ireland Wealth Hub and are protected by
              applicable copyright and intellectual property laws. You may view
              and share links to our content for personal, non-commercial use.
              You may not copy, reproduce, distribute, or create derivative works
              from our content without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              5. Acceptable Use
            </h2>
            <p className="mb-3">When using the Site, you agree not to:</p>
            <ul className="list-disc space-y-2 pl-6 text-cream/80">
              <li>Use the Site for any unlawful purpose</li>
              <li>
                Attempt to gain unauthorised access to our systems or data
              </li>
              <li>
                Interfere with or disrupt the Site&apos;s operation or security
              </li>
              <li>
                Scrape, harvest, or collect data from the Site without permission
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              6. Third-Party Links and Services
            </h2>
            <p>
              The Site may contain links to third-party websites or services. We
              do not control and are not responsible for the content, policies, or
              practices of any third party. Your use of third-party sites is at
              your own risk and subject to their terms and privacy policies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              7. Disclaimer of Warranties
            </h2>
            <p>
              The Site and its content are provided on an &ldquo;as is&rdquo; and
              &ldquo;as available&rdquo; basis. We make no warranties, express or
              implied, regarding the accuracy, completeness, reliability, or
              suitability of any content. Your use of the Site is at your sole
              risk.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              8. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, Ireland Wealth Hub and its
              operators shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages arising from your use of the
              Site or reliance on its content, including any financial or health
              decisions made based on information found here.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              9. Changes to These Terms
            </h2>
            <p>
              We may update these Terms of Service from time to time. Changes will
              be posted on this page with a revised &ldquo;Last updated&rdquo;
              date. Continued use of the Site after changes are posted constitutes
              your acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              10. Governing Law
            </h2>
            <p>
              These terms are governed by the laws of Ireland. Any disputes
              arising from your use of the Site shall be subject to the exclusive
              jurisdiction of the courts of Ireland.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              11. Contact
            </h2>
            <p>
              If you have questions about these Terms of Service, please contact
              us at{" "}
              <a
                href="mailto:info@irelandwealthhub.com"
                className="text-gold underline decoration-gold/40 underline-offset-2 transition-colors hover:text-amber"
              >
                info@irelandwealthhub.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
