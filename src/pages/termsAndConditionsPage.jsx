import LegalLayout from '../components/legal/legalLayout'

export default function TermsAndConditionsPage({ activeRoute, onNavigate }) {
  return (
    <LegalLayout
      title="Terms & Conditions"
      lastUpdated="December 18, 2026"
      activeRoute={activeRoute}
      onNavigate={onNavigate}
    >
      <section className="legal-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using Blushby, you agree to be bound by these Terms &amp;
          Conditions and our Privacy Policy. If you do not agree, please do not use
          the service.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Eligibility &amp; Account Registration</h2>
        <ul>
          <li>
            You must be at least 18 years old (or the legal age of majority in your
            country) to create an account.
          </li>
          <li>
            You agree to provide accurate, current information (such as email,
            username, and profile details) and keep your login credentials secure.
          </li>
          <li>
            You are responsible for all activity that occurs under your account.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. Acceptable Use</h2>
        <p>When using Blushby, you agree not to:</p>
        <ul>
          <li>Harass, threaten, impersonate, or harm other users.</li>
          <li>
            Upload, share, or transmit unlawful, abusive, fraudulent, or infringing
            content.
          </li>
          <li>
            Attempt to bypass security controls, scrape data, or disrupt the platform
            with automated attacks or spam.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>4. Intellectual Property</h2>
        <p>
          All Blushby branding, logos, visual design, and software code belong to
          Blushby and its licensors. You retain ownership of any content you submit,
          while granting us a limited license to host and display it as needed to
          operate the service.
        </p>
      </section>

      <section className="legal-section">
        <h2>5. Suspension &amp; Termination</h2>
        <p>
          We may suspend or terminate your access to Blushby if you violate these
          Terms or if necessary to protect the safety and integrity of our community.
          You may stop using Blushby or request account deletion at any time.
        </p>
      </section>

      <section className="legal-section">
        <h2>6. Disclaimers &amp; Limitation of Liability</h2>
        <p>
          Blushby is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis without warranties of any kind. To the maximum extent permitted by
          law, Blushby shall not be liable for any indirect, incidental, or
          consequential damages arising from your use of the service.
        </p>
      </section>

      <section className="legal-section">
        <h2>7. Changes to These Terms</h2>
        <p>
          We may update these Terms &amp; Conditions from time to time. Continued use
          of Blushby after updates are posted constitutes your acceptance of the
          revised Terms. For questions, reach us at{' '}
          <strong>support@blushby.app</strong>.
        </p>
      </section>
    </LegalLayout>
  )
}
