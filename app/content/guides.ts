export type GuideRecord = {
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  related: { label: string; href: string }[];
};

export const guides: Record<string, GuideRecord> = {
  paycheck: {
    title: "How to Set a Grocery Budget Around a Biweekly Paycheck",
    description: "Build a monthly grocery target that fits a biweekly paycheck schedule, with a simple reserve method and USDA starting point.",
    intro: "A grocery budget is easier to follow when it matches the timing of your pay. Start with a monthly limit, convert it to an annual amount, then set aside the same amount from each paycheck.",
    sections: [
      { heading: "Start with a monthly target", paragraphs: ["Choose a monthly grocery target that fits your household and priorities. The USDA Food Plans can give you a dated reference point for food prepared at home; your own target can be higher or lower.", "Use the grocery budget calculator to choose a plan level, enter household ages, and edit the suggested monthly amount."] },
      { heading: "Convert the target to biweekly pay", paragraphs: ["A biweekly schedule usually has 26 paychecks a year. Multiply your monthly target by 12, then divide by 26. For example, a $600 monthly target is about $276.92 per paycheck ($600 × 12 ÷ 26).", "This annualized method accounts for the two months in most years when a biweekly worker receives three paychecks. Keep the grocery contribution consistent and let any extra paycheck follow your broader plan."] },
      { heading: "Use a reserve to smooth the calendar", paragraphs: ["If you shop weekly, divide the annual target by 52 to estimate a weekly pace. Move the per-paycheck amount into a separate grocery envelope or budget category, then spend from that balance as needed.", "A reserve helps when paydays and shopping trips do not line up. Review the balance rather than treating every week as an isolated allowance."] },
      { heading: "Adjust using real spending", paragraphs: ["Track grocery-store purchases for a few weeks and compare the monthly total with your target. Decide in advance whether household supplies, prepared foods, or pet food belong in the category.", "USDA reference estimates cover food at home. They do not include restaurant meals or non-food goods, so compare like with like."] }
    ],
    related: [{ label: "Grocery budget for one person", href: "/guides/grocery-budget-one-person" }, { label: "Compare USDA food plan levels", href: "/guides/usda-food-plan-comparison" }]
  },
  onePerson: {
    title: "How Much Should One Person Budget for Groceries?",
    description: "Set a one-person grocery budget using household needs, food-at-home spending, and USDA Food Plan estimates.",
    intro: "There is no single grocery amount that works for every person. Food prices, appetite, dietary needs, location, and how often you cook all affect a useful target.",
    sections: [
      { heading: "Use a benchmark as a starting point", paragraphs: ["The USDA publishes monthly food-at-home estimates for different age groups and plan levels. Its published household adjustments make the per-person estimate higher for a one-person household than a simple share of a larger household.", "Enter your age group in the calculator and select a plan level to see a dated estimate. Treat it as a reference, not a required spending amount."] },
      { heading: "Choose a level that matches your habits", paragraphs: ["The Thrifty, Low-cost, Moderate-cost, and Liberal plans represent different food plans and spending assumptions. This calculator displays the Low-cost, Moderate-cost, and Liberal figures from one report. A lower-cost plan generally assumes more planning and home preparation; your needs may differ.", "Try the Moderate-cost estimate first if you do not have a baseline, then compare it with recent receipts and your actual take-home budget."] },
      { heading: "Make the budget practical", paragraphs: ["Build a short list of meals you enjoy, check what is already in your pantry, and plan around foods you can use before they spoil. Set aside a small amount for staples and leave room for weeks with different needs.", "For a simple planning example, a $75 weekly target could be split into $20 for produce, $25 for protein, $20 for grains and pantry staples, and $10 for dairy or other items. These are illustrative amounts only; local prices, dietary needs, and what you already have at home will change the mix.", "Keep restaurant meals, household supplies, and personal care items in separate categories if you want an apples-to-apples comparison with the USDA food-at-home estimate."] },
      { heading: "Review after a month", paragraphs: ["Compare your planned amount with actual grocery purchases over a full month. If you repeatedly exceed it, adjust the target or change the plan; a budget should describe a workable routine, not create a penalty.", "If you have a variable income, use a conservative monthly target and check the amount after each pay period."] }
    ],
    related: [{ label: "Plan around a biweekly paycheck", href: "/guides/how-to-set-grocery-budget-biweekly-paycheck" }, { label: "Compare USDA food plan levels", href: "/guides/usda-food-plan-comparison" }]
  },
  comparison: {
    title: "USDA Food Plans Compared: Low-cost, Moderate-cost, and Liberal",
    description: "Understand the USDA food-at-home plan levels used by this grocery budget calculator and what the estimates include.",
    intro: "USDA Food Plan estimates are useful reference points for food prepared at home. This guide explains the three monthly report levels shown in our calculator and how to use them.",
    sections: [
      { heading: "What the plan levels describe", paragraphs: ["The USDA Center for Nutrition Policy and Promotion publishes a monthly report with food-plan costs for age and sex groups. The plans use different assumptions about food choices and costs.", "This calculator includes Low-cost, Moderate-cost, and Liberal estimates from the October 2026 report. It averages the male and female rates in source age groups where the report provides separate rates."] },
      { heading: "Why household size changes the estimate", paragraphs: ["The USDA provides an adjustment for household size. For the estimate here, one person is adjusted upward by 20%, two by 10%, three by 5%, four has no adjustment, five or six by 5% down, and seven or more by 10% down.", "The calculator sums each household member's age-band estimate, then applies the size adjustment. It converts weekly source values to monthly using 4.333 weeks per month."] },
      { heading: "What is not included", paragraphs: ["The food plans estimate food prepared at home. They do not represent a full household budget and exclude restaurant meals and non-food supplies such as cleaning products and toiletries.", "Use the benchmark as context. Your grocery target may reasonably differ because of local prices, dietary needs, food waste, or access to stores."] },
      { heading: "Choose a starting level", paragraphs: ["Select the level that best fits your current food choices and budget. You can edit the suggested target in the calculator, so the reference does not constrain your actual plan.", "For current tables and details, visit the USDA's official monthly report page."] }
    ],
    related: [{ label: "Grocery budget for one person", href: "/guides/grocery-budget-one-person" }, { label: "Plan around a biweekly paycheck", href: "/guides/how-to-set-grocery-budget-biweekly-paycheck" }]
  }
};

