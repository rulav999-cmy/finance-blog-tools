import Link from "next/link";

const guides = [
  {
    label: "PAYCHECK PLANNING",
    title: "Set a grocery budget for a biweekly paycheck",
    description:
      "Turn a monthly grocery target into a practical plan for every payday.",
    href: "/guides/how-to-set-grocery-budget-biweekly-paycheck",
  },
  {
    label: "STARTING OUT",
    title: "Build a weekly grocery budget for one person",
    description:
      "Start with a simple weekly amount and adjust it to your own spending.",
    href: "/guides/grocery-budget-one-person",
  },
  {
    label: "HOW IT WORKS",
    title: "Compare your spending with USDA food plans",
    description:
      "Learn what the benchmark includes, what it leaves out, and how to use it.",
    href: "/guides/usda-food-plan-comparison",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow">PERSONAL FINANCE, MADE PRACTICAL</p>
          <h1>Make your grocery budget fit real life.</h1>
          <p className="hero-description">
            A clear starting point for planning food costs around your household,
            take-home pay, and payday schedule.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/grocery-budget-calculator">
              Build my grocery budget <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/methodology">
              See how the estimates work
            </Link>
          </div>
          <ul className="hero-benefits" aria-label="Tool benefits">
            <li>No account needed</li>
            <li>Adjustable starting estimate</li>
            <li>Weekly and payday views</li>
          </ul>
        </div>

        <div className="hero-visual" aria-label="Illustration of a grocery budget plan">
          <div className="budget-card">
            <div className="budget-card-top">
              <span className="budget-icon" aria-hidden="true">▤</span>
              <span className="budget-card-label">YOUR FOOD BUDGET</span>
              <span className="budget-menu" aria-hidden="true">•••</span>
            </div>
            <p className="budget-card-title">A plan that works with your pay</p>
            <div className="budget-progress" aria-hidden="true"><span /></div>
            <div className="budget-card-grid">
              <div><span>MONTHLY</span><strong>Set your target</strong></div>
              <div><span>PER PAYDAY</span><strong>Plan ahead</strong></div>
            </div>
            <div className="budget-card-note">
              <span className="note-check" aria-hidden="true">✓</span>
              Built around your household and spending
            </div>
          </div>
          <div className="floating-note">
            <span className="floating-note-icon" aria-hidden="true">↗</span>
            <span><strong>Know your number</strong><small>Then make it yours</small></span>
          </div>
        </div>
      </section>

      <section className="benefit-strip" aria-label="What the calculator helps with">
        <div className="section-shell benefit-strip-inner">
          <p><span aria-hidden="true">01</span> Start with a USDA food-at-home estimate</p>
          <p><span aria-hidden="true">02</span> Adjust it to your own budget</p>
          <p><span aria-hidden="true">03</span> See a weekly or payday amount</p>
        </div>
      </section>

      <section className="section-shell home-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A SIMPLE WAY TO START</p>
            <h2>Make a plan in three steps</h2>
          </div>
          <p className="section-heading-copy">
            Use a public benchmark as a reference, then choose a number that
            makes sense for your own household.
          </p>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Describe your household</h3>
            <p>Choose the household details used to estimate food prepared at home.</p>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Set your real budget</h3>
            <p>See the estimate beside your take-home pay and current grocery spending.</p>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Plan around payday</h3>
            <p>Get a weekly and per-paycheck view you can adjust and print.</p>
          </article>
        </div>
      </section>

      <section className="guides-section">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PRACTICAL MONEY GUIDES</p>
              <h2>Small steps. Clearer money choices.</h2>
            </div>
            <Link className="text-link" href="/grocery-budget-calculator">
              Start with the calculator <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="guide-grid">
            {guides.map((guide) => (
              <article className="guide-card" key={guide.href}>
                <p className="eyebrow">{guide.label}</p>
                <h3><Link href={guide.href}>{guide.title}</Link></h3>
                <p>{guide.description}</p>
                <Link className="guide-card-link" href={guide.href}>
                  Read the guide <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="source-callout section-shell">
        <div className="source-mark" aria-hidden="true">i</div>
        <div>
          <p className="eyebrow">CLEAR SOURCES, CLEAR ASSUMPTIONS</p>
          <h2>A starting point, not a rulebook.</h2>
          <p>
            Food costs vary. Our calculator shows how its estimate is built,
            where the USDA data comes from, and what the estimate does not include.
          </p>
        </div>
        <Link className="button button-secondary" href="/methodology">
          Read our methodology
        </Link>
      </section>
    </main>
  );
}
