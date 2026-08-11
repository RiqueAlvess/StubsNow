import { v4 as uuidv4 } from "uuid";
import { PayDateEntry, PayFrequency, SalaryInfo } from "./types";
import { round2 } from "./tax";

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function addMonths(date: Date, months: number): Date {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const STEP_DAYS: Partial<Record<PayFrequency, number>> = {
  Daily: 1,
  Weekly: 7,
  "Bi-Weekly": 14,
};

/** Step the period end backward one pay period for a given frequency. */
function stepBack(date: Date, frequency: PayFrequency): Date {
  switch (frequency) {
    case "Daily":
    case "Weekly":
    case "Bi-Weekly":
      return addDays(date, -(STEP_DAYS[frequency] as number));
    case "Semi-Monthly":
      return addDays(date, -15);
    case "Monthly":
      return addMonths(date, -1);
    case "Quarterly":
      return addMonths(date, -3);
    case "Semi-Annually":
      return addMonths(date, -6);
    case "Annually":
      return addMonths(date, -12);
  }
}

function periodLengthDays(frequency: PayFrequency): number {
  switch (frequency) {
    case "Daily":
      return 1;
    case "Weekly":
      return 7;
    case "Bi-Weekly":
      return 14;
    case "Semi-Monthly":
      return 15;
    case "Monthly":
      return 30;
    case "Quarterly":
      return 91;
    case "Semi-Annually":
      return 182;
    case "Annually":
      return 365;
  }
}

/**
 * Generate `count` pay dates retroactively from `anchorDate` (most recent
 * pay date), most recent first. Regular wages per period are derived from
 * `salary`, and prior-pay-date counters/YTD sums are back-filled assuming a
 * consistent pay history within the same calendar year (resetting at each
 * Jan 1 crossing), matching how a real payroll YTD accumulates.
 */
export function generatePayDates(
  frequency: PayFrequency,
  count: number,
  salary: SalaryInfo,
  anchorDate: Date = new Date()
): PayDateEntry[] {
  const periodsPerYear = countPerYear(frequency);
  const perPeriodGross =
    salary.payType === "hourly"
      ? round2(salary.hourlyRate * salary.hoursPerPeriod)
      : round2(salary.annualSalary / periodsPerYear);

  const dates: { payDate: Date; periodEnd: Date; periodStart: Date }[] = [];
  let currentPayDate = new Date(anchorDate);

  for (let i = 0; i < count; i++) {
    const periodEnd = addDays(currentPayDate, -6);
    const periodStart = stepBack(periodEnd, frequency);
    const adjustedStart = addDays(periodStart, 1);
    dates.push({ payDate: new Date(currentPayDate), periodEnd, periodStart: adjustedStart });
    currentPayDate = stepBack(currentPayDate, frequency);
  }

  // Oldest first, so we can accumulate YTD counters chronologically.
  const chronological = [...dates].reverse();

  const entries: PayDateEntry[] = [];
  let runningCount = 0;
  let runningSum = 0;
  let currentYear = chronological.length > 0 ? chronological[0].payDate.getFullYear() : anchorDate.getFullYear();

  for (const d of chronological) {
    const year = d.payDate.getFullYear();
    if (year !== currentYear) {
      runningCount = 0;
      runningSum = 0;
      currentYear = year;
    }

    entries.push({
      id: uuidv4(),
      payDate: toIso(d.payDate),
      hoursWorked: salary.payType === "hourly" ? salary.hoursPerPeriod : 0,
      periodStart: toIso(d.periodStart),
      periodEnd: toIso(d.periodEnd),
      priorPayDatesCount: runningCount,
      priorRegularWagesSum: round2(runningSum),
      checkNumber: "",
      additions: [],
      deductions: [],
      companyPolicies: [],
    });

    runningCount += 1;
    runningSum += perPeriodGross;
  }

  // Return most-recent-first to match the UI order.
  return entries.reverse();
}

function countPerYear(frequency: PayFrequency): number {
  switch (frequency) {
    case "Daily":
      return 260;
    case "Weekly":
      return 52;
    case "Bi-Weekly":
      return 26;
    case "Semi-Monthly":
      return 24;
    case "Monthly":
      return 12;
    case "Quarterly":
      return 4;
    case "Semi-Annually":
      return 2;
    case "Annually":
      return 1;
  }
}

export function createEmptyPayDate(salary: SalaryInfo): PayDateEntry {
  return {
    id: uuidv4(),
    payDate: toIso(new Date()),
    hoursWorked: salary.payType === "hourly" ? salary.hoursPerPeriod : 0,
    periodStart: toIso(addDays(new Date(), -periodLengthDays(salary.payFrequency))),
    periodEnd: toIso(new Date()),
    priorPayDatesCount: 0,
    priorRegularWagesSum: 0,
    checkNumber: "",
    additions: [],
    deductions: [],
    companyPolicies: [],
  };
}

export function newLineItem() {
  return { id: uuidv4(), label: "", amount: 0 };
}

export function newCompanyPolicy() {
  return { id: uuidv4(), name: "", hoursAccrued: 0, hoursUsed: 0, balance: 0 };
}
