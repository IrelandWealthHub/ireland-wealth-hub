import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Ireland Wealth Hub",
  description:
    "Privacy Policy for Ireland Wealth Hub — learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  const lastUpdated = "1 September 2026";

  return (
    <article className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 border-b border-gold/20 pb-8">
          <h1 className="font-display text-3xl font-bold text-gold sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-cream/60">Last updated: {lastUpdated}</p>
        </header>

        <div className="space-y-8 text-base leading-relaxed text-cream/90">
          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              1. Introduction
            </h2>
            <p>
              Ireland Wealth Hub (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) respects your privacy. This Privacy Policy
              explains how we collect, use, and protect personal information when
              you visit{" "}
              <span className="text-cream">irelandwealthhub.com</span> (the
              &ldquo;Site&rdquo;).
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              2. Information We Collect
            </h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc space-y-2 pl-6 text-cream/80">
              <li>
                <strong className="text-cream">Usage data:</strong> pages visited,
                time spent on the Site, browser type, device type, and referring
                URLs
              </li>
              <li>
                <strong className="text-cream">Technical data:</strong> IP address,
                cookies, and similar identifiers used for site functionality and
                analytics
              </li>
              <li>
                <strong className="text-cream">Contact information:</strong> name
                and email address if you choose to contact us
              </li>
            </ul>
            <p className="mt-3">
              We do not require you to create an account to browse the Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              3. How We Use Your Information
            </h2>
            <p className="mb-3">We use collected information to:</p>
            <ul className="list-disc space-y-2 pl-6 text-cream/80">
              <li>Operate, maintain, and improve the Site</li>
              <li>Understand how visitors use our content</li>
              <li>Respond to enquiries and communications</li>
              <li>Protect the Site against misuse or security threats</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              4. Cookies
            </h2>
            <p>
              The Site may use cookies and similar technologies to remember your
              preferences and analyse traffic. You can control cookies through your
              browser settings. Disabling cookies may affect certain features of
              the Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              5. Third-Party Services
            </h2>
            <p>
              We may use third-party services for hosting, analytics, or social
              media integration. These providers process data according to their
              own privacy policies. We encourage you to review the policies of any
              third-party services you interact with through the Site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              6. Data Retention
            </h2>
            <p>
              We retain personal information only for as long as necessary to
              fulfil the purposes described in this policy, unless a longer
              retention period is required by law.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              7. Your Rights
            </h2>
            <p className="mb-3">
              If you are located in the European Economic Area or the United
              Kingdom, you have certain rights under applicable data protection
              law, including the right to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-cream/80">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict certain processing</li>
              <li>Request a copy of your data in a portable format</li>
              <li>Lodge a complaint with your local data protection authority</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us using the details
              below.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              8. Children&apos;s Privacy
            </h2>
            <p>
              The Site is not directed at children under 16. We do not knowingly
              collect personal information from children. If you believe a child
              has provided us with personal data, please contact us and we will
              take steps to delete it.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              9. Data Security
            </h2>
            <p>
              We take reasonable measures to protect personal information from
              unauthorised access, loss, or misuse. However, no method of
              transmission over the internet is completely secure, and we cannot
              guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              10. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be
              posted on this page with a revised &ldquo;Last updated&rdquo; date.
              We encourage you to review this page periodically.
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-gold">
              11. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy or wish to exercise
              your data protection rights, please contact us at{" "}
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
