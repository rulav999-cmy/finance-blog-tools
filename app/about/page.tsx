import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "About Everyday Money", description: "Learn what Everyday Money is for and how its budgeting tools are designed." };
export default function AboutPage() {
  return <main className="page-shell article-page"><article className="article-body"><p className="eyebrow">ABOUT</p><h1>Everyday money, made easier to plan</h1><p>Everyday Money is a practical resource for people building a household budget, starting with groceries and everyday cash flow.</p><p>Our grocery budget calculator uses a dated USDA food-at-home estimate as an editable reference. It is designed to help you make a plan that fits your household and pay schedule.</p><p>This site provides educational information and planning tools. It is not personalized financial, investment, tax, or legal advice. No professional qualifications are claimed.</p><p><Link href="/grocery-budget-calculator">Try the grocery budget calculator</Link> or <Link href="/contact">contact us</Link>.</p></article></main>;
}
