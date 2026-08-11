import { EmployeeInfo, PayFrequency, PAY_PERIODS_PER_YEAR, TaxExemptions } from "./types";
import { stateRate } from "./usStates";

/**
 * Simplified withholding estimator loosely modeled on the IRS Pub. 15-T
 * annual percentage method. This tool has no compliance requirement (it is
 * an internal stub generator, not a payroll/tax filing system), so brackets
 * and thresholds are approximated for a realistic-looking result rather than
 * kept perfectly in sync with the current tax year.
 */

interface Bracket {
  upTo: number;
  rate: number;
}

const BRACKETS: Record<"single" | "married" | "head_of_household", Bracket[]> = {
  single: [
    { upTo: 11_600, rate: 0.1 },
    { upTo: 47_150, rate: 0.12 },
    { upTo: 100_525, rate: 0.22 },
    { upTo: 191_950, rate: 0.24 },
    { upTo: 243_725, rate: 0.32 },
    { upTo: 609_350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  married: [
    { upTo: 23_200, rate: 0.1 },
    { upTo: 94_300, rate: 0.12 },
    { upTo: 201_050, rate: 0.22 },
    { upTo: 383_900, rate: 0.24 },
    { upTo: 487_450, rate: 0.32 },
    { upTo: 731_200, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
  head_of_household: [
    { upTo: 16_550, rate: 0.1 },
    { upTo: 63_100, rate: 0.12 },
    { upTo: 100_500, rate: 0.22 },
    { upTo: 191_950, rate: 0.24 },
    { upTo: 243_700, rate: 0.32 },
    { upTo: 609_350, rate: 0.35 },
    { upTo: Infinity, rate: 0.37 },
  ],
};

const STANDARD_DEDUCTION: Record<"single" | "married" | "head_of_household", number> = {
  single: 14_600,
  married: 29_200,
  head_of_household: 21_900,
};

const OLD_W4_ALLOWANCE_VALUE = 4_300;

const SS_WAGE_BASE = 168_600;
const SS_RATE = 0.062;
const MEDICARE_RATE = 0.0145;
const ADDITIONAL_MEDICARE_RATE = 0.009;
const ADDITIONAL_MEDICARE_THRESHOLD = 200_000;

function progressiveTax(taxableAnnual: number, brackets: Bracket[]): number {
  let tax = 0;
  let lower = 0;
  for (const bracket of brackets) {
    if (taxableAnnual <= lower) break;
    const upper = Math.min(taxableAnnual, bracket.upTo);
    tax += Math.max(0, upper - lower) * bracket.rate;
    lower = bracket.upTo;
  }
  return tax;
}

function annualFederalTax(annualGross: number, employee: EmployeeInfo): number {
  if (employee.w4Year === "before2020") {
    const taxable = Math.max(
      0,
      annualGross - employee.federalAllowances * OLD_W4_ALLOWANCE_VALUE
    );
    return progressiveTax(taxable, BRACKETS[employee.filingStatus]);
  }

  const adjustedWage =
    annualGross + employee.otherIncome - employee.deductionAmount;
  const taxable = Math.max(
    0,
    adjustedWage - STANDARD_DEDUCTION[employee.filingStatus]
  );
  const tentative = progressiveTax(taxable, BRACKETS[employee.filingStatus]);
  return Math.max(0, tentative - employee.dependentsAmount);
}

export interface WithholdingResult {
  federalIncomeTax: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  stateTax: number;
  totalTax: number;
}

/**
 * Estimate withholding for a single amount of gross wages, given how much
 * YTD gross had already accumulated *before* this amount (needed for the SS
 * wage base cap and the additional Medicare threshold).
 */
export function estimateWithholding(
  grossThisPeriod: number,
  ytdGrossBeforeThisPeriod: number,
  periodsPerYear: number,
  employee: EmployeeInfo,
  stateCode: string,
  exemptions: TaxExemptions
): WithholdingResult {
  const annualizedGross = grossThisPeriod * periodsPerYear;
  const annualFedTax = exemptions.exemptFederalIncomeTax
    ? 0
    : annualFederalTax(annualizedGross, employee);
  const federalIncomeTax = annualFedTax / periodsPerYear;

  const ssTaxableBefore = Math.max(0, SS_WAGE_BASE - ytdGrossBeforeThisPeriod);
  const ssTaxableThisPeriod = Math.min(grossThisPeriod, Math.max(0, ssTaxableBefore));
  const socialSecurity = exemptions.exemptSocialSecurity
    ? 0
    : ssTaxableThisPeriod * SS_RATE;

  const medicare = exemptions.exemptMedicare
    ? 0
    : grossThisPeriod * MEDICARE_RATE;

  let additionalMedicare = 0;
  if (!exemptions.exemptAdditionalMedicare) {
    const ytdAfter = ytdGrossBeforeThisPeriod + grossThisPeriod;
    const excess = Math.max(
      0,
      Math.min(grossThisPeriod, ytdAfter - ADDITIONAL_MEDICARE_THRESHOLD)
    );
    additionalMedicare = excess * ADDITIONAL_MEDICARE_RATE;
  }

  const stTaxRate = stateRate(stateCode);
  const stateTax = exemptions.exemptStateTax ? 0 : grossThisPeriod * stTaxRate;

  const totalTax =
    federalIncomeTax + socialSecurity + medicare + additionalMedicare + stateTax;

  return {
    federalIncomeTax,
    socialSecurity,
    medicare,
    additionalMedicare,
    stateTax,
    totalTax,
  };
}

export function periodsPerYearFor(frequency: PayFrequency): number {
  return PAY_PERIODS_PER_YEAR[frequency];
}

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
