# US Grocery Budgeting Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the starter screen with a focused US personal-finance site led by an income-aware grocery-budget calculator and three useful guides.

**Architecture:** Use static App Router pages for the homepage, calculator, guides, and trust pages. Keep the calculator's interactive state in one Client Component; keep USDA reference data and math in small pure TypeScript modules. Store no visitor inputs and add no external service or dependency.

**Tech Stack:** Next.js 16.5.1 App Router, React 19.3.1, TypeScript, and the installed Tailwind CSS 4 setup.

**Spec:** `docs/superpowers/specs/2026-12-11-us-grocery-budget-site-design.md`

## Global Constraints

- Primary audience: US young adults and early-career adults managing a household budget.
- Language and units: English, US dollars, and US pay frequencies.
- Monetization: AdSense is the initial goal; advertising must not obscure the calculator or its explanation.
- Project context records a zero-budget start and roughly ten hours a week for the founder. Keep the first release small and avoid adding dependencies unless they materially simplify the experience.
- Keep inputs in the browser and do not send or store them on a server. No login is required.
- Include About, Contact, Privacy, and calculator methodology/source information before applying for AdSense.
- Confirm the actual USDA source month at implementation time, then record it visibly in the tool.
- Read the installed Next.js guides under `node_modules/next/dist/docs/app/` for App Router pages/layouts, Server and Client Components, CSS, and Metadata before writing product code. This project uses Next.js 16.5.1; do not assume older APIs.
- Do not add an AdSense script or ad unit until the owner provides the publisher details and confirms placement. No site domain has been selected, so leave `metadataBase`, sitemap URLs, and domain-specific deployment settings for domain setup.

## Review Focus

- Missing income or current-spend values: calculations stay valid and omit only the result that depends on the missing value. (Task 3)
- Negative, malformed, or zero household inputs: reject invalid amounts and require at least one household member. (Tasks 2–3)
- Households with different ages: apply the selected USDA age groups, averaged source categories, and household-size adjustment transparently. (Tasks 2–3)
- Each USDA plan level: use the matching dated source values, label the source month, and never silently substitute another level. (Task 2)
- Pay frequency conversions: weekly, biweekly, semimonthly, and monthly budgets must derive from one annualized target and round only for display. (Tasks 2–3)

## File Structure

- Modify `app/page.tsx`: English landing page and links to the calculator and guides.
- Modify `app/layout.tsx`: root metadata and shared shell placement.
- Modify `app/globals.css`: site colors, layout, typography, responsive and print styles.
- Create `app/components/SiteChrome.tsx`: shared header and footer.
- Create `app/components/GuideArticle.tsx`: shared server-rendered guide layout.
- Create `app/grocery-budget-calculator/page.tsx`: static calculator route metadata and explanatory content.
- Create `app/grocery-budget-calculator/GroceryBudgetCalculator.tsx`: interactive browser-only inputs and results.
- Create `app/grocery-budget-calculator/calculations.ts`: typed pure USDA and cash-flow calculations.
- Create `app/grocery-budget-calculator/usda-food-plans.ts`: dated source table and source metadata.
- Create `app/content/guides.ts`: the three guide articles' titles, summaries, and sections.
- Create three static guide routes under `app/guides/` for paycheck budgeting, a one-person grocery budget, and USDA comparison.
- Create `app/about/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx`, and `app/methodology/page.tsx`.

## Task 1: Replace the starter screen with the site shell

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Create: `app/components/SiteChrome.tsx`

**Interfaces:**
- `SiteHeader()` and `SiteFooter()` render the shared navigation and footer; layout includes them around route content.

- [ ] **Step 1: Build the shared shell** with the site name as a temporary text brand, links to Home, Grocery Budget Calculator, About, and Contact, and footer links to Privacy and Methodology.
- [ ] **Step 2: Set site-wide English metadata and document language** in `app/layout.tsx`; retain the installed Geist fonts and Tailwind setup.
- [ ] **Step 3: Replace starter styles** with a readable light theme, responsive content width, visible keyboard focus, semantic heading spacing, and a print stylesheet for the calculator summary.
- [ ] **Step 4: Write the homepage** with one clear description, a prominent calculator link, the three guide links, and a brief note on source-based estimates.

**Result:** `/` introduces the site and its first tool without any starter-template copy or an invented company credential.

## Task 2: Add dated USDA data and calculation functions

**Files:**
- Create: `app/grocery-budget-calculator/usda-food-plans.ts`
- Create: `app/grocery-budget-calculator/calculations.ts`

**Interfaces:**
- `FoodPlanLevel = "low-cost" | "moderate-cost" | "liberal"`
- `FoodAgeBand` enumerates the age groups in the USDA source table.
- `HouseholdCounts = Record<FoodAgeBand, number>` stores counts by age band; where USDA rates differ by male/female category, use their average and disclose that choice in the methodology.
- `PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly"`
- `estimateUSDAFoodBudget(counts: HouseholdCounts, level: FoodPlanLevel): number` returns a monthly benchmark.
- `calculateGroceryBudget(input): GroceryBudgetResult` returns benchmark, editable target, optional actual-spend difference, optional income share, weekly target, and per-paycheck target.

- [ ] **Step 1: Record the latest published USDA Food Plans data** available at implementation time in `usda-food-plans.ts`, with source URL, month, units, and the age groups required to calculate a household estimate. Use the three cost levels from the same official report.
- [ ] **Step 2: Implement the USDA household estimate** by summing the selected age-band rates and applying the official household-size adjustment: 1 person +20%; 2 +10%; 3 +5%; 4 no adjustment; 5–6 −5%; 7+ −10%.
- [ ] **Step 3: Implement cash-flow conversions** from the monthly target: weekly as annual target divided by 52, and per-paycheck as annual target divided by 52, 26, 24, or 12 according to frequency. Keep full precision until formatting.
- [ ] **Step 4: Define optional-result behavior** in `calculateGroceryBudget`: missing income yields no income share; missing current spend yields no actual-spend comparison; invalid and negative values do not produce a result.

**Result:** dated USDA benchmark data and deterministic math are separate from the UI and require no network call.

## Task 3: Build the grocery-budget calculator route

**Files:**
- Create: `app/grocery-budget-calculator/page.tsx`
- Create: `app/grocery-budget-calculator/GroceryBudgetCalculator.tsx`
- Uses: `estimateUSDAFoodBudget` and `calculateGroceryBudget` from Task 2.

**Interfaces:**
- `GroceryBudgetCalculator` is the only Client Component for the calculator and owns form state.
- `page.tsx` remains a Server Component, exports route metadata, and passes the source month and benchmark data to the calculator as serializable props.

- [ ] **Step 1: Build accessible household controls** for counts by age band and a selector for Low-cost, Moderate-cost, or Liberal USDA level; default to Moderate-cost.
- [ ] **Step 2: Add optional monthly take-home income, current monthly grocery spending, and pay-frequency inputs** with labels, numeric constraints, and explanatory help text.
- [ ] **Step 3: Initialize the editable monthly grocery target from the USDA estimate**; let the visitor change it and display the USDA benchmark, target by month/week/paycheck, income share when available, and actual spending comparison when supplied.
- [ ] **Step 4: Explain the estimate beside the results**: food prepared at home, data source month, age-band averaging, household-size adjustment, and exclusions for meals out, school meals, and non-food supplies.
- [ ] **Step 5: Add a print action** using the browser's native print behavior and style the printed summary to include inputs, target, benchmark, source date, and assumptions.
- [ ] **Step 6: Add helpful content below the tool** explaining how to choose a plan level and linking to the USDA source and related guides.

**Result:** `/grocery-budget-calculator` works without an account, backend, or ad script; it uses the USDA value as an editable starting suggestion and compares the visitor's actual spend against it.

## Task 4: Publish the supporting guides

**Files:**
- Create: `app/content/guides.ts`
- Create: `app/components/GuideArticle.tsx`
- Create: `app/guides/how-to-set-grocery-budget-biweekly-paycheck/page.tsx`
- Create: `app/guides/grocery-budget-one-person/page.tsx`
- Create: `app/guides/usda-food-plan-comparison/page.tsx`

**Interfaces:**
- `GuideArticle` accepts a serializable guide record: `title`, `description`, `intro`, and an ordered list of sections with headings and paragraphs.
- Each static route exports its own title/description metadata and passes its record to `GuideArticle`.

- [ ] **Step 1: Write the three guide records** with practical examples and explicit assumptions; do not invent author credentials or unsupported savings claims.
- [ ] **Step 2: Render each guide as a static server page** with a short contents flow, source links where USDA figures are referenced, and a prominent link back to the calculator.
- [ ] **Step 3: Connect internal links** from the homepage and calculator to the guides, and from each guide back to the calculator and relevant sibling guide.

**Result:** three useful search-entry pages support the tool without generating thin keyword variants.

## Task 5: Add trust and policy pages

**Files:**
- Create: `app/about/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/privacy/page.tsx`
- Create: `app/methodology/page.tsx`
- Uses: shared `SiteHeader` and `SiteFooter` from Task 1.

- [ ] **Step 1: Write the About page** explaining the site's purpose, intended audience, and limits without claiming qualifications the owner has not supplied.
- [ ] **Step 2: Add a Contact page** with a simple mail link placeholder clearly marked for the owner to replace before launch; do not invent a contact address.
- [ ] **Step 3: Write an accurate Privacy page** for the implemented experience: no account or server submission of calculator inputs, disclose third-party tools only if they are actually added, and flag that it must be updated before analytics or AdSense are enabled.
- [ ] **Step 4: Write the Methodology page** with the USDA source URL and month, three plan levels, age-band averaging, family-size adjustment, and food-at-home exclusions.
- [ ] **Step 5: Add route metadata and link each trust page** from the shared footer and relevant calculator text.

**Result:** visitors can understand who the site is for, how estimates work, and how to contact the owner before monetization is added.

## Execution Notes

- The calculator math, USDA values, and interactive form are the highest-risk parts; keep their interfaces as written above.
- Keep content server-rendered; only the calculator form and result state need the client bundle.
- Do not add a test framework or automated tests. The owner did not request test work.
- Do not add ad scripts, analytics, a mailing-list service, a sitemap with a guessed domain, stock illustrations, or new packages in this phase.
- Revisit sitemap, `metadataBase`, privacy disclosures for analytics/ads, and AdSense placement only after the owner selects a domain and supplies the relevant account details.
