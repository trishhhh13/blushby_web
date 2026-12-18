import '../../styles/legalPage.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function LegalLayout({
  title,
  lastUpdated,
  activeRoute,
  onNavigate,
  children,
}) {
  return (
    <main className="legal-page">
      <div className="login-orb login-orb--left" aria-hidden="true" />
      <div className="login-orb login-orb--right" aria-hidden="true" />

      <div className="legal-container">
        <header className="legal-topbar">
          <button
            type="button"
            className="legal-brand"
            onClick={() => onNavigate('/')}
          >
            <img src="/icon.png" alt="Blushby logo" className="legal-brand-icon" />
            <span>Blushby</span>
          </button>

          <nav className="legal-nav" aria-label="Legal navigation">
            <button
              type="button"
              className={`legal-nav-btn ${
                activeRoute === '/privacy-policy' ? 'legal-nav-btn--active' : ''
              }`}
              onClick={() => onNavigate('/privacy-policy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className={`legal-nav-btn ${
                activeRoute === '/terms-and-conditions'
                  ? 'legal-nav-btn--active'
                  : ''
              }`}
              onClick={() => onNavigate('/terms-and-conditions')}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              className="legal-nav-btn"
              onClick={() => onNavigate('/')}
            >
              Back to Sign in
            </button>
          </nav>
        </header>

        <article className="legal-card">
          <header className="legal-header">
            <span className="legal-badge">Blushby Legal</span>
            <h1 className="legal-title">{title}</h1>
            <p className="legal-meta">Last updated: {lastUpdated}</p>
          </header>

          <div className="legal-content">{children}</div>

          <footer className="legal-footer">
            <span>© {CURRENT_YEAR} Blushby. All rights reserved.</span>
            <span>Questions? Contact support@blushby.app</span>
          </footer>
        </article>
      </div>
    </main>
  )
}
