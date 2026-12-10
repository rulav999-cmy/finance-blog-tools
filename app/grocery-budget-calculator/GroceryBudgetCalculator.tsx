"use client";

import { useState } from "react";
import {
  calculateGroceryBudget,
  DEFAULT_HOUSEHOLD_COUNTS,
  estimateUSDAFoodBudget,
  type GroceryBudgetResult,
  type HouseholdCounts,
  type PayFrequency,
} from "./calculations";
import type {
  FoodAgeBand,
  FoodPlanLevel,
} from "./usda-food-plans";

type AgeBandOption = { key: FoodAgeBand; label: string };
type PlanOption = { value: FoodPlanLevel; label: string };

type Props = {
  ageBands: ReadonlyArray<AgeBandOption>;
  sourceMonth: string;
  sourceUrl: string;
  planOptions: ReadonlyArray<PlanOption>;
};

const payOptions: ReadonlyArray<{ value: PayFrequency; label: string }> = [
  { value: "weekly", label: "Weekly (52 paychecks a year)" },
  { value: "biweekly", label: "Every two weeks (26 paychecks a year)" },
  { value: "semimonthly", label: "Twice a month (24 paychecks a year)" },
  { value: "monthly", label: "Monthly (12 paychecks a year)" },
];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

function optionalAmount(value: string): {
  amount: number | null;
  valid: boolean;
} {
  if (value.trim() === "") {
    return { amount: null, valid: true };
  }

  const amount = Number(value);
  return {
    amount,
    valid: Number.isFinite(amount) && amount >= 0,
  };
}

function differenceMessage(
  difference: number,
  subject: string,
): string {
  if (difference > 0) {
    return "Your current spending is " + formatCurrency(difference) + " above " + subject + ".";
  }
  if (difference < 0) {
    return "Your current spending is " + formatCurrency(Math.abs(difference)) + " below " + subject + ".";
  }
  return "Your current spending matches " + subject + ".";
}

export default function GroceryBudgetCalculator({
  ageBands,
  sourceMonth,
  sourceUrl,
  planOptions,
}: Props) {
  const [household, setHousehold] = useState<HouseholdCounts>(
    DEFAULT_HOUSEHOLD_COUNTS,
  );
  const [planLevel, setPlanLevel] =
    useState<FoodPlanLevel>("moderate-cost");
  const [takeHomeText, setTakeHomeText] = useState("");
  const [spendText, setSpendText] = useState("");
  const [targetText, setTargetText] = useState("");
  const [payFrequency, setPayFrequency] =
    useState<PayFrequency>("biweekly");

  const householdSize = Object.values(household).reduce(
    (sum, count) => sum + count,
    0,
  );
  const householdValid =
    householdSize > 0 &&
    Object.values(household).every(
      (count) => Number.isInteger(count) && count >= 0,
    );

  const benchmarkMonthly = householdValid
    ? estimateUSDAFoodBudget(household, planLevel)
    : null;
  const targetAmount =
    targetText.trim() === ""
      ? benchmarkMonthly
      : Number(targetText);
  const targetValid =
    targetAmount !== null &&
    Number.isFinite(targetAmount) &&
    targetAmount >= 0;

  const income = optionalAmount(takeHomeText);
  const currentSpend = optionalAmount(spendText);
  const amountsValid = income.valid && currentSpend.valid;
  const ready = householdValid && targetValid && amountsValid;

  let result: GroceryBudgetResult | null = null;
  if (ready && benchmarkMonthly !== null && targetAmount !== null) {
    result = calculateGroceryBudget({
      household,
      planLevel,
      targetMonthly: targetAmount,
      currentMonthlySpend: currentSpend.amount,
      takeHomeMonthly: income.amount,
      payFrequency,
    });
  }

  function updateCount(ageBand: FoodAgeBand, value: string) {
    const count = value === "" ? 0 : Number(value);
    setHousehold((current) => ({ ...current, [ageBand]: count }));
  }

  function resetTarget() {
    setTargetText("");
  }

  return (
    <section className="calculator-panel" aria-label="Grocery budget calculator">
      <div className="calculator-form">
        <div className="calculator-section-heading">
          <span className="section-step">01</span>
          <div>
            <h2>Your household</h2>
            <p>Choose how many people are in each age group.</p>
          </div>
        </div>

        <fieldset className="household-grid">
          <legend className="visually-hidden">Household members by age</legend>
          {ageBands.map((band) => (
            <label className="number-field count-field" htmlFor={"count-" + band.key} key={band.key}>
              <span>{band.label}</span>
              <input
                id={"count-" + band.key}
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={household[band.key]}
                onChange={(event) => updateCount(band.key, event.target.value)}
              />
            </label>
          ))}
        </fieldset>
        <p className="field-help">
          The calculator averages the USDA male and female values for age groups
          where its source table lists both.
        </p>

        <label className="select-field" htmlFor="food-plan">
          <span>Choose a USDA cost level</span>
          <select
            id="food-plan"
            value={planLevel}
            onChange={(event) => setPlanLevel(event.target.value as FoodPlanLevel)}
          >
            {planOptions.map((option) => (
              <option value={option.value} key={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        <div className="calculator-divider" />

        <div className="calculator-section-heading">
          <span className="section-step">02</span>
          <div>
            <h2>Your monthly budget</h2>
            <p>Use the estimate or choose a number of your own.</p>
          </div>
        </div>

        <label className="number-field" htmlFor="monthly-target">
          <span>Monthly grocery target</span>
          <span className="input-with-prefix">
            <span aria-hidden="true">$</span>
            <input
              id="monthly-target"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder={benchmarkMonthly?.toFixed(2) ?? "Choose your household"}
              value={targetText}
              onChange={(event) => setTargetText(event.target.value)}
            />
          </span>
        </label>
        <p className="field-help field-help-action">
          Leave blank to use the USDA estimate as your starting target.
          {targetText !== "" && (
            <button className="inline-button" type="button" onClick={resetTarget}>
              Use USDA estimate
            </button>
          )}
        </p>

        <div className="two-field-grid">
          <label className="number-field" htmlFor="take-home">
            <span>Monthly take-home pay <small>Optional</small></span>
            <span className="input-with-prefix">
              <span aria-hidden="true">$</span>
              <input
                id="take-home"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="0.00"
                value={takeHomeText}
                onChange={(event) => setTakeHomeText(event.target.value)}
              />
            </span>
          </label>
          <label className="number-field" htmlFor="current-spend">
            <span>Current monthly grocery spend <small>Optional</small></span>
            <span className="input-with-prefix">
              <span aria-hidden="true">$</span>
              <input
                id="current-spend"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="0.00"
                value={spendText}
                onChange={(event) => setSpendText(event.target.value)}
              />
            </span>
          </label>
        </div>

        <label className="select-field" htmlFor="pay-frequency">
          <span>How often do you get paid?</span>
          <select
            id="pay-frequency"
            value={payFrequency}
            onChange={(event) => setPayFrequency(event.target.value as PayFrequency)}
          >
            {payOptions.map((option) => (
              <option value={option.value} key={option.value}>{option.label}</option>
            ))}
          </select>
        </label>

        {!householdValid && (
          <p className="input-error" role="alert">
            Enter whole-number counts of zero or more and include at least one person.
          </p>
        )}
        {householdValid && !targetValid && (
          <p className="input-error" role="alert">
            Enter a valid monthly target of zero or more.
          </p>
        )}
        {targetValid && !amountsValid && (
          <p className="input-error" role="alert">
            Optional amounts must be zero or more.
          </p>
        )}
      </div>

      <section className="calculator-results" aria-live="polite">
        <div className="result-topline">
          <span className="result-dot" aria-hidden="true" />
          YOUR STARTING POINT
        </div>
        {result && benchmarkMonthly !== null ? (
          <>
            <div className="result-main">
              <p>Your monthly grocery target</p>
              <strong>{formatCurrency(result.targetMonthly)}</strong>
              <span>Based on the {planOptions.find((option) => option.value === planLevel)?.label} USDA food plan</span>
            </div>
            <div className="benchmark-summary">
              <span>USDA household estimate</span>
              <strong>{formatCurrency(result.benchmarkMonthly)} <small>/ month</small></strong>
            </div>
            <div className="result-breakdown">
              <div>
                <span>PER WEEK</span>
                <strong>{formatCurrency(result.targetWeekly)}</strong>
              </div>
              <div>
                <span>PER PAYCHECK</span>
                <strong>{formatCurrency(result.targetPerPaycheck)}</strong>
              </div>
            </div>
            {result.targetIncomeSharePercent !== null && (
              <div className="income-result">
                <span className="income-result-icon" aria-hidden="true">↗</span>
                <span>
                  This target is <strong>{result.targetIncomeSharePercent.toFixed(1)}%</strong> of your monthly take-home pay.
                </span>
              </div>
            )}
            {result.currentMonthlySpend !== null && (
              <div className="comparison-result">
                <p className="comparison-title">Your current spending</p>
                <strong>{formatCurrency(result.currentMonthlySpend)} <small>/ month</small></strong>
                <p>{differenceMessage(result.currentVsTarget ?? 0, "your target")}</p>
                <p>{differenceMessage(result.currentVsBenchmark ?? 0, "the USDA estimate")}</p>
              </div>
            )}
            <div className="result-actions">
              <button className="button button-primary" type="button" onClick={() => window.print()}>
                Print my plan
              </button>
              <p>Based on {result.householdSize} {result.householdSize === 1 ? "person" : "people"} · USDA {sourceMonth}</p>
            </div>
            <div className="print-only print-method-note">
              <p>
                USDA food-at-home estimate. Household age groups are averaged
                where the source separates male and female rates. Restaurant
                meals, school meals, and non-food household items are excluded.
              </p>
              <p>Source: {sourceUrl}</p>
            </div>
          </>
        ) : (
          <div className="result-empty">
            <span aria-hidden="true">＋</span>
            <strong>Add your household details</strong>
            <p>Choose at least one person to see the USDA starting estimate.</p>
          </div>
        )}
        <p className="result-disclaimer">
          A public reference for planning, not a required or universally right budget.
        </p>
      </section>
    </section>
  );
}
