import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner section-shell">
        <Link className="brand" href="/" aria-label="Everyday Money home">
          <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-name">Everyday<span>Money</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/grocery-budget-calculator">Calculator</Link>
          <Link href="/guides/how-to-set-grocery-budget-biweekly-paycheck">Guides</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link className="header-cta" href="/grocery-budget-calculator">
          Plan my budget <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <div className="footer-brand-block">
          <Link className="brand brand-footer" href="/">
            <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-name">Everyday<span>Money</span></span>
          </Link>
          <p>Practical tools for everyday money decisions.</p>
        </div>
        <div className="footer-links">
          <div><strong>Explore</strong><Link href="/grocery-budget-calculator">Grocery budget calculator</Link><Link href="/guides/how-to-set-grocery-budget-biweekly-paycheck">Money guides</Link></div>
          <div><strong>About</strong><Link href="/about">Our purpose</Link><Link href="/contact">Contact</Link></div>
          <div><strong>Details</strong><Link href="/methodology">Methodology</Link><Link href="/privacy">Privacy</Link></div>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>© Everyday Money</span>
        <span>Built to make everyday budgeting easier.</span>
      </div>
    </footer>
  );
}
