import {
  USDA_HOUSEHOLD_SIZE_ADJUSTMENT,
  USDA_MONTHLY_MULTIPLIER,
  USDA_WEEKLY_COSTS,
  type FoodAgeBand,
  type FoodPlanLevel,
} from "./usda-food-plans";

export type HouseholdCounts = Record<FoodAgeBand, number>;
export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly";

export const DEFAULT_HOUSEHOLD_COUNTS: HouseholdCounts = {
  "1-year": 0,
  "2-3": 0,
  "4-5": 0,
  "6-8": 0,
  "9-11": 0,
  "12-13": 0,
  "14-19": 0,
  "20-50": 1,
  "51-70": 0,
  "71-plus": 0,
};

export type GroceryBudgetInput = {
  household: HouseholdCounts;
  planLevel: FoodPlanLevel;
  targetMonthly: number;
  currentMonthlySpend?: number | null;
  takeHomeMonthly?: number | null;
  payFrequency: PayFrequency;
};

export type GroceryBudgetResult = {
  householdSize: number;
  benchmarkMonthly: number;
  targetMonthly: number;
  targetWeekly: number;
  targetPerPaycheck: number;
  targetIncomeSharePercent: number | null;
  currentMonthlySpend: number | null;
  currentVsTarget: number | null;
  currentVsBenchmark: number | null;
};

const PAY_PERIODS_PER_YEAR: Record<PayFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
};

function getHouseholdAdjustmentFactor(householdSize: number): number {
  const adjustment = USDA_HOUSEHOLD_SIZE_ADJUSTMENT.find(
    ({ minimum, maximum }) =>
      householdSize >= minimum && (maximum === null || householdSize <= maximum),
  );

  if (!adjustment) {
    throw new RangeError("Household size must be at least one person.");
  }

  return adjustment.factor;
}

function assertNonNegativeAmount(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(label + " must be a finite, non-negative number.");
  }
}

export function estimateUSDAFoodBudget(
  counts: HouseholdCounts,
  level: FoodPlanLevel,
): number {
  const weeklyRates = USDA_WEEKLY_COSTS[level];

  if (!weeklyRates) {
    throw new RangeError("Choose a valid USDA food plan.");
  }

  let householdSize = 0;
  let weeklyCost = 0;

  for (const ageBand of Object.keys(weeklyRates) as FoodAgeBand[]) {
    const count = counts[ageBand];

    if (!Number.isInteger(count) || count < 0) {
      throw new RangeError("Household counts must be non-negative whole numbers.");
    }

    householdSize += count;
    weeklyCost += count * weeklyRates[ageBand];
  }

  const adjustedWeeklyCost =
    weeklyCost * getHouseholdAdjustmentFactor(householdSize);

  return adjustedWeeklyCost * USDA_MONTHLY_MULTIPLIER;
}

export function calculateGroceryBudget(
  input: GroceryBudgetInput,
): GroceryBudgetResult {
  assertNonNegativeAmount(input.targetMonthly, "Monthly target");

  const benchmarkMonthly = estimateUSDAFoodBudget(
    input.household,
    input.planLevel,
  );
  const currentMonthlySpend = input.currentMonthlySpend ?? null;
  const takeHomeMonthly = input.takeHomeMonthly ?? null;

  if (currentMonthlySpend !== null) {
    assertNonNegativeAmount(currentMonthlySpend, "Current monthly grocery spend");
  }
  if (takeHomeMonthly !== null) {
    assertNonNegativeAmount(takeHomeMonthly, "Monthly take-home income");
  }

  const annualTarget = input.targetMonthly * 12;

  return {
    householdSize: Object.values(input.household).reduce(
      (total, count) => total + count,
      0,
    ),
    benchmarkMonthly,
    targetMonthly: input.targetMonthly,
    targetWeekly: annualTarget / 52,
    targetPerPaycheck: annualTarget / PAY_PERIODS_PER_YEAR[input.payFrequency],
    targetIncomeSharePercent:
      takeHomeMonthly !== null && takeHomeMonthly > 0
        ? (input.targetMonthly / takeHomeMonthly) * 100
        : null,
    currentMonthlySpend,
    currentVsTarget:
      currentMonthlySpend === null
        ? null
        : currentMonthlySpend - input.targetMonthly,
    currentVsBenchmark:
      currentMonthlySpend === null
        ? null
        : currentMonthlySpend - benchmarkMonthly,
  };
}
