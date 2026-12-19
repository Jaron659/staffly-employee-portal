/**
 * Split-screen authentication layout:
 * - Desktop: 42% navy brand panel / 58% cream form panel
 * - Tablet & mobile: compact navy header band above the cream form panel
 */
const AuthSplitLayout = ({ children }) => {
  return (
    <div className="split-page">
      <aside className="split-brand-panel" aria-label="Staffly brand introduction">
        <div className="split-brand-content">
          <div className="split-brand-header">
            <span className="split-logo-mark" aria-hidden="true">
              S
            </span>
            <span className="split-brand-name">Staffly</span>
          </div>

          <div className="split-amber-rule" aria-hidden="true" />
          <p className="split-tagline">Your workspace, simply organized.</p>
        </div>

        <p className="split-brand-note">Employee Registration &amp; Profile Portal</p>

        {/* Faint geometric outline decoration */}
        <svg
          className="split-decor-svg"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="190" cy="190" r="118" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="150" r="76" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M40 245C85 185 160 175 245 120"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </aside>

      <main className="split-form-panel">
        <div className="split-form-container">{children}</div>
      </main>
    </div>
  );
};

export default AuthSplitLayout;
