# US Grocery Budgeting Site Design

## Intent

Build an English-first personal-finance site for people in the United States who are learning to manage their money. Its first useful product will help a visitor plan grocery spending around household needs, take-home income, and pay frequency. Original explainers will support the tool and provide search entry points. The initial monetization goal is Google AdSense.

The project is currently a clean Next.js starter. It has no live domain, articles, tools, audience data, or AdSense account details in the repository.

## Goals

- Help a visitor set a grocery spending target that fits their actual pay schedule and household.
- Explain how the estimate is calculated and how it compares with a dated USDA food-at-home benchmark.
- Provide a small set of useful articles that answer related questions and direct readers to the calculator.
- Establish a focused, credible starting point for an English-language US personal-finance site.
- Leave a clear path to add AdSense after the site has enough useful original content and required policy pages.

## Non-goals

- Cover all personal finance, investing, business, and real estate topics in the first release.
- Give individualized investment, tax, credit, or nutrition advice.
- Copy a generic USDA calculator without adding income and paycheck context.
- Require accounts, collect financial inputs on a server, or make a backend necessary for the first release.
- Promise search rankings, AdSense approval, or earnings.

## Audience and constraints

- Primary audience: US young adults and early-career adults managing a household budget.
- Language and units: English, US dollars, and US pay frequencies.
- Monetization: AdSense is the initial goal; advertising must not obscure the calculator or its explanation.
- Project context records a zero-budget start and roughly ten hours a week for the founder. Keep the first release small and avoid adding dependencies unless they materially simplify the experience.
- Google search guidance favors original, people-first content and high accuracy for topics that may affect someone's finances.

## Approaches considered

1. **Broad personal-finance portal:** launch many categories and tools at once. Rejected for the first release because the empty starter project would need too much content and authority before it could establish a clear focus.
2. **Articles only:** begin with budgeting guides and defer tools. This is simpler to publish, but misses the user's interest in building tools and gives visitors less direct utility.
3. **One focused tool with supporting articles (selected):** launch a grocery-budget calculator and a few connected guides. This fits the user's choice to combine a blog and tools, creates a clear starting product, and narrows the competitive problem.

For the calculator itself, a plain household-size calculator would closely match existing USDA-based tools. The selected direction adds optional take-home income, actual grocery spending, and pay frequency, so visitors can compare a benchmark with their own cash flow.

## Proposed first-release experience

### Main page

- State the site's focus in plain English and lead with the grocery-budget calculator.
- Link to the calculator, methodology, and a short list of the supporting guides.
- Show clear navigation, author or editorial information, and contact/privacy links.

### Grocery-budget calculator

- Inputs: household composition, optional monthly take-home income, optional current grocery spending, and pay frequency.
- Use an official USDA Food Plans reference as a dated comparison for food prepared at home. Show the source month and calculation assumptions.
- Results: a USDA-based starting budget for the selected household and plan, shown per month, week, and paycheck. Let visitors edit that target and enter current grocery spending to compare both against the USDA benchmark.
- Show the chosen target as a share of take-home income when income is provided; do not label one share of income as universally correct.
- Separate groceries from restaurant meals, school meals, and non-food household items. Explain that the USDA reference covers food prepared at home.
- Keep inputs in the browser and do not send or store them on a server. No login is required.
- Provide a printer-friendly weekly plan or summary for reuse.

The implementation should use transparent formulas and a dated data source. The exact USDA household-input model, including age categories and how to represent USDA's age/sex groups accessibly, remains a design detail to settle before implementation.

### Supporting content

Start with three distinct guides that link to the tool:

- “How to Set a Grocery Budget on a Biweekly Paycheck”
- “Grocery Budget for One Person: A Weekly Plan”
- “How to Compare Your Grocery Spending With USDA Food Plans”

Each guide should add practical examples and explain its assumptions. Avoid creating many lightly changed pages for keyword variants.

### Trust and monetization pages

Include About, Contact, Privacy, and calculator methodology/source information before applying for AdSense. Add an ad slot only after the owner provides the required AdSense identifiers and confirms the placement. Keep ad density low enough that the tool and main content remain easy to use.

## Competitive findings

Public pages reviewed include Iowa State Extension's Spend Smart Eat Smart calculator, Instacart's grocery budget calculator, and CookEase's USDA-based calculator with list/meal-planning functions. The December 9 project research estimated 2,300 US monthly searches and KD 10 for “grocery budget calculator,” compared with 20,000/KD 57 for “budget calculator.” These are third-party estimates, not verified Google traffic. Exact rankings, competitor traffic, AdSense RPM, and earnings are unknown. A fuller competitor and acquisition analysis is saved in the project's OpenSEO report: https://app.openseo.so/p/945f99ab-9657-4646-ba00-2fb06401562e/reports/b36c3dfd-1375-45af-9e67-c2b676976afd.

The likely opening is to connect a household food-at-home estimate with take-home pay, actual spending, and payday cadence, while making source dates and exclusions obvious. The main risk is that a thin calculator clone will not stand out against established publishers and official/extension resources.

## Visitor acquisition

- Make the calculator the primary search landing page and explain the calculations on the same page.
- Connect the three supporting guides to the calculator and to one another where useful.
- Share the printable summary and answer relevant questions in budgeting or campus financial-wellness communities with helpful context, not link drops.
- Use Google Search Console after launch to learn which questions bring impressions, then revise the tool and guides based on actual queries and feedback.
- Do not buy traffic as an initial AdSense strategy. Measure organic discovery, tool use, and returning visitors before adding more pages.

## Success signals

- A visitor can enter a budget and pay schedule, understand the result, and print it without an account.
- The tool clearly labels its USDA source month and what it excludes.
- Search Console begins showing relevant impressions and queries for the calculator and guides.
- Visitors use the tool and follow links to related guides; AdSense earnings are evaluated only after real traffic and RPM data exist.

## Builder decisions

- Choose a household-input model that can be explained accurately from the current USDA data and is understandable to people who do not fit a binary age/sex option.
- Use the project's installed Next.js version and its local documentation; do not assume older Next.js conventions.
- Keep the first implementation dependency-free unless the selected accessible input model or printable summary requires otherwise.
- Confirm the actual USDA source month at implementation time, then record it visibly in the tool.
