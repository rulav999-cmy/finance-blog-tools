export type FoodPlanLevel = "low-cost" | "moderate-cost" | "liberal";

export type FoodAgeBand =
  | "1-year"
  | "2-3"
  | "4-5"
  | "6-8"
  | "9-11"
  | "12-13"
  | "14-19"
  | "20-50"
  | "51-70"
  | "71-plus";

export const FOOD_AGE_BANDS: ReadonlyArray<{
  key: FoodAgeBand;
  label: string;
}> = [
  { key: "1-year", label: "1 year" },
  { key: "2-3", label: "2–3 years" },
  { key: "4-5", label: "4–5 years" },
  { key: "6-8", label: "6–8 years" },
  { key: "9-11", label: "9–11 years" },
  { key: "12-13", label: "12–13 years" },
  { key: "14-19", label: "14–19 years" },
  { key: "20-50", label: "20–50 years" },
  { key: "51-70", label: "51–70 years" },
  { key: "71-plus", label: "71+ years" },
];

export const USDA_SOURCE_MONTH = "October 2026";
export const USDA_SOURCE_URL =
  "https://www.fns.usda.gov/research/cnpp/usda-food-plans/cost-food-monthly-reports";
export const USDA_REPORT_URL =
  "https://www.fna.usda.gov/sites/default/files/resource-files/CostofFoodOct2026LowModLib.pdf";
export const USDA_MONTHLY_MULTIPLIER = 4.333;

const mean = (femaleWeekly: number, maleWeekly: number) =>
  (femaleWeekly + maleWeekly) / 2;

export const USDA_WEEKLY_COSTS: Record<
  FoodPlanLevel,
  Record<FoodAgeBand, number>
> = {
  "low-cost": {
    "1-year": 38.3,
    "2-3": 40.1,
    "4-5": 41.4,
    "6-8": 60.5,
    "9-11": 62.6,
    "12-13": mean(62.3, 73.2),
    "14-19": mean(62.6, 74.5),
    "20-50": mean(63.9, 73.5),
    "51-70": mean(62.2, 69.2),
    "71-plus": mean(62.1, 68.4),
  },
  "moderate-cost": {
    "1-year": 43.1,
    "2-3": 47.9,
    "4-5": 51.3,
    "6-8": 70.5,
    "9-11": 81,
    "12-13": mean(74.5, 90.8),
    "14-19": mean(74.5, 93.2),
    "20-50": mean(77.8, 92.1),
    "51-70": mean(76.6, 86.8),
    "71-plus": mean(76.4, 84.3),
  },
  liberal: {
    "1-year": 52.4,
    "2-3": 58.3,
    "4-5": 62,
    "6-8": 82.6,
    "9-11": 94.6,
    "12-13": mean(92.7, 106.6),
    "14-19": mean(92.3, 109.6),
    "20-50": mean(99.3, 112.3),
    "51-70": mean(92.4, 103.9),
    "71-plus": mean(91.4, 103.6),
  },
};

export const USDA_HOUSEHOLD_SIZE_ADJUSTMENT: ReadonlyArray<{
  minimum: number;
  maximum: number | null;
  factor: number;
}> = [
  { minimum: 1, maximum: 1, factor: 1.2 },
  { minimum: 2, maximum: 2, factor: 1.1 },
  { minimum: 3, maximum: 3, factor: 1.05 },
  { minimum: 4, maximum: 4, factor: 1 },
  { minimum: 5, maximum: 6, factor: 0.95 },
  { minimum: 7, maximum: null, factor: 0.9 },
];
