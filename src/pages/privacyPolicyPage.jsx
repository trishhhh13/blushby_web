import LegalLayout from '../components/legal/legalLayout'

export default function PrivacyPolicyPage({ activeRoute, onNavigate }) {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="December 18, 2026"
      activeRoute={activeRoute}
      onNavigate={onNavigate}
    >
      <section className="legal-section">
        <h2>1. Introduction</h2>
        <p>
          Welcome to Blushby (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;).
          Your privacy matters to us. This Privacy Policy explains how we collect,
          use, store, and protect your personal information when you use the Blushby
          web application and related services.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Information We Collect</h2>
        <p>We collect only the information needed to provide and improve Blushby:</p>
        <ul>
          <li>
            <strong>Account &amp; Profile Details:</strong> Email address, username,
            full name, gender, age, country, and encrypted authentication credentials
            when you register or sign in.
          </li>
          <li>
            <strong>Usage &amp; Technical Data:</strong> Device type, browser version,
            IP address, and basic session diagnostics used to keep the app secure and
            reliable.
          </li>
          <li>
            <strong>Local Storage &amp; Session Tokens:</strong> Authentication tokens
            stored in your browser when you choose &ldquo;Remember me&rdquo; so you stay
            signed in across visits.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>Create, authenticate, and manage your Blushby account.</li>
          <li>Personalize your workspace and profile experience.</li>
          <li>Protect against unauthorized access, fraud, spam, and abuse.</li>
          <li>Respond to support requests and communicate important service updates.</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>4. Data Sharing &amp; Third Parties</h2>
        <p>
          We do <strong>not</strong> sell your personal information. We only share
          data with trusted infrastructure and authentication providers (such as
          cloud hosting or OAuth providers you explicitly choose to sign in with)
          under strict confidentiality obligations, or when required by applicable law.
        </p>
      </section>

      <section className="legal-section">
        <h2>5. Data Security &amp; Retention</h2>
        <p>
          We use industry-standard encryption (HTTPS/TLS in transit and hashed
          passwords at rest) and access controls to safeguard your data. We retain
          your information only as long as your account is active or as needed to
          comply with legal obligations.
        </p>
      </section>

      <section className="legal-section">
        <h2>6. Age Requirement</h2>
        <p>
          Blushby is intended for users who are at least 18 years old (or the age of
          majority in your jurisdiction). We do not knowingly collect personal data
          from minors.
        </p>
      </section>

      <section className="legal-section">
        <h2>7. Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your personal data
          at any time by contacting us at <strong>support@blushby.app</strong>.
        </p>
      </section>
    </LegalLayout>
  )
}
