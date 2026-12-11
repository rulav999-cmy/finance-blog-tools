import type { Metadata } from "next";
import Link from "next/link";
import GroceryBudgetCalculator from "./GroceryBudgetCalculator";
import {
  FOOD_AGE_BANDS,
  USDA_SOURCE_MONTH,
  USDA_SOURCE_URL,
  type FoodPlanLevel,
} from "./usda-food-plans";

export const metadata: Metadata = {
  title: "Grocery Budget Calculator",
  description:
    "Estimate a monthly grocery budget from USDA food plans, then adjust it to your take-home pay and paycheck schedule.",
};

const planOptions: ReadonlyArray<{ value: FoodPlanLevel; label: string }> = [
  { value: "low-cost", label: "Low-cost" },
  { value: "moderate-cost", label: "Moderate-cost" },
  { value: "liberal", label: "Liberal" },
];

export default function GroceryBudgetCalculatorPage() {
  return (
    <main className="page-shell calculator-page">
      <header className="page-intro">
        <p className="eyebrow">FREE PERSONAL FINANCE TOOL</p>
        <h1>Grocery Budget Calculator</h1>
        <p>
          Start with a USDA food-at-home estimate for your household. Then make
          the number your own with your take-home pay, grocery spending, and payday schedule.
        </p>
        <div className="page-trust-row">
          <span>No account needed</span>
          <span>Calculations stay in your browser</span>
          <span>US dollars</span>
        </div>
      </header>

      <GroceryBudgetCalculator
        ageBands={FOOD_AGE_BANDS}
        sourceMonth={USDA_SOURCE_MONTH}
        sourceUrl={USDA_SOURCE_URL}
        planOptions={planOptions}
      />

      <section className="calculator-explainer">
        <div>
          <p className="eyebrow">HOW THE ESTIMATE WORKS</p>
          <h2>A useful reference, adjusted to your household.</h2>
        </div>
        <div className="explainer-copy">
          <p>
            The USDA publishes monthly food plans at three cost levels. They
            estimate food prepared at home and vary by household age group. For
            age groups where the USDA table separates male and female rates,
            this calculator uses their average and does not ask for gender.
          </p>
          <p>
            The result is a starting estimate, not a rule. You can change it to
            reflect your needs. Restaurant meals, school meals, and household
            supplies are outside the USDA food-at-home estimate.
          </p>
          <p>
            Source: <Link href={USDA_SOURCE_URL} target="_blank" rel="noopener noreferrer">
              USDA Food Plans, {USDA_SOURCE_MONTH}
            </Link>.
          </p>
        </div>
      </section>

      <section className="related-guides">
        <div className="section-heading">
          <div>
            <p className="eyebrow">KEEP LEARNING</p>
            <h2>Put your plan into practice</h2>
          </div>
          <Link className="text-link" href="/methodology">
            How we calculate estimates <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="related-guide-links">
          <Link href="/guides/how-to-set-grocery-budget-biweekly-paycheck">
            Set a grocery budget around a biweekly paycheck <span aria-hidden="true">→</span>
          </Link>
          <Link href="/guides/grocery-budget-one-person">
            Plan a grocery budget for one person <span aria-hidden="true">→</span>
          </Link>
          <Link href="/guides/usda-food-plan-comparison">
            Understand the USDA food plan levels <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
