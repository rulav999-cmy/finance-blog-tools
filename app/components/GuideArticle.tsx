import Link from "next/link";
import type { GuideRecord } from "@/app/content/guides";

export function GuideArticle({ guide }: { guide: GuideRecord }) {
  return (
    <main className="page-shell article-page">
      <header className="article-header">
        <p className="eyebrow">Practical grocery budgeting</p>
        <h1>{guide.title}</h1>
        <p className="article-intro">{guide.intro}</p>
        <Link className="button button-primary" href="/grocery-budget-calculator">Open the grocery budget calculator</Link>
      </header>
      <div className="article-body">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <aside className="article-source">
          <strong>Source note</strong>
          <p>USDA Food Plan figures refer to the October 2026 report and estimate food prepared at home. <a href="https://www.fns.usda.gov/research/cnpp/usda-food-plans/cost-food-monthly-reports" target="_blank" rel="noreferrer">See the USDA monthly reports</a>.</p>
        </aside>
        <nav aria-label="Related guides" className="related-guides">
          <h2>Related guides</h2>
          {guide.related.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </div>
    </main>
  );
}
