import { estimateWithholding, periodsPerYearFor, round2 } from "./tax";
import {
  EmployeeInfo,
  PayDateEntry,
  SalaryInfo,
  TaxExemptions,
} from "./types";

export interface StubComputation {
  payDate: PayDateEntry;
  rate: number;
  hours: number;
  regularGross: number;
  additionsTotal: number;
  grossThisPeriod: number;
  federalIncomeTax: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  stateTax: number;
  customDeductionsTotal: number;
  totalDeductions: number;
  netPay: number;
  ytdGrossBefore: number;
  ytdGross: number;
  ytdFederalIncomeTax: number;
  ytdSocialSecurity: number;
  ytdMedicare: number;
  ytdAdditionalMedicare: number;
  ytdStateTax: number;
  ytdDeductions: number;
  ytdNetPay: number;
}

export function computeStub(
  payDate: PayDateEntry,
  salary: SalaryInfo,
  employee: EmployeeInfo,
  stateCode: string,
  exemptions: TaxExemptions
): StubComputation {
  const periodsPerYear = periodsPerYearFor(salary.payFrequency);
  const rate =
    salary.payType === "hourly"
      ? salary.hourlyRate
      : salary.annualSalary / periodsPerYear;
  const hours = salary.payType === "hourly" ? payDate.hoursWorked : 0;
  const regularGross =
    salary.payType === "hourly" ? round2(rate * hours) : round2(rate);

  const additionsTotal = round2(
    payDate.additions.reduce((sum, a) => sum + a.amount, 0)
  );
  const grossThisPeriod = round2(regularGross + additionsTotal);

  const withholding = estimateWithholding(
    grossThisPeriod,
    payDate.priorRegularWagesSum,
    periodsPerYear,
    employee,
    stateCode,
    exemptions
  );

  const customDeductionsTotal = round2(
    payDate.deductions.reduce((sum, d) => sum + d.amount, 0)
  );

  const totalDeductions = round2(
    withholding.totalTax + customDeductionsTotal
  );
  const netPay = round2(grossThisPeriod - totalDeductions);

  // YTD estimate: treat prior wages as if earned evenly across the prior
  // pay dates in the year, and apply the same withholding model to that
  // average period, then multiply back out. This keeps YTD figures
  // internally consistent with the per-period numbers shown above.
  const priorCount = payDate.priorPayDatesCount;
  const priorAvgPerPeriod =
    priorCount > 0 ? payDate.priorRegularWagesSum / priorCount : 0;

  let ytdFederalBefore = 0;
  let ytdSocialSecurityBefore = 0;
  let ytdMedicareBefore = 0;
  let ytdAdditionalMedicareBefore = 0;
  let ytdStateBefore = 0;

  if (priorCount > 0) {
    let cumulative = 0;
    for (let i = 0; i < priorCount; i++) {
      const w = estimateWithholding(
        priorAvgPerPeriod,
        cumulative,
        periodsPerYear,
        employee,
        stateCode,
        exemptions
      );
      ytdFederalBefore += w.federalIncomeTax;
      ytdSocialSecurityBefore += w.socialSecurity;
      ytdMedicareBefore += w.medicare;
      ytdAdditionalMedicareBefore += w.additionalMedicare;
      ytdStateBefore += w.stateTax;
      cumulative += priorAvgPerPeriod;
    }
  }

  const ytdGrossBefore = round2(payDate.priorRegularWagesSum);
  const ytdGross = round2(ytdGrossBefore + grossThisPeriod);
  const ytdFederalIncomeTax = round2(ytdFederalBefore + withholding.federalIncomeTax);
  const ytdSocialSecurity = round2(ytdSocialSecurityBefore + withholding.socialSecurity);
  const ytdMedicare = round2(ytdMedicareBefore + withholding.medicare);
  const ytdAdditionalMedicare = round2(
    ytdAdditionalMedicareBefore + withholding.additionalMedicare
  );
  const ytdStateTax = round2(ytdStateBefore + withholding.stateTax);
  const ytdDeductions = round2(
    ytdFederalIncomeTax +
      ytdSocialSecurity +
      ytdMedicare +
      ytdAdditionalMedicare +
      ytdStateTax +
      customDeductionsTotal * (priorCount + 1)
  );
  const ytdNetPay = round2(ytdGross - ytdDeductions);

  return {
    payDate,
    rate,
    hours,
    regularGross,
    additionsTotal,
    grossThisPeriod,
    federalIncomeTax: withholding.federalIncomeTax,
    socialSecurity: withholding.socialSecurity,
    medicare: withholding.medicare,
    additionalMedicare: withholding.additionalMedicare,
    stateTax: withholding.stateTax,
    customDeductionsTotal,
    totalDeductions,
    netPay,
    ytdGrossBefore,
    ytdGross,
    ytdFederalIncomeTax,
    ytdSocialSecurity,
    ytdMedicare,
    ytdAdditionalMedicare,
    ytdStateTax,
    ytdDeductions,
    ytdNetPay,
  };
}
