import { StubComputation } from "../payroll";
import { round2 } from "../tax";
import { TaxExemptions } from "../types";

export interface DisplayRow {
  label: string;
  current: number;
  ytd: number;
}

export function buildEarningsRows(computed: StubComputation): DisplayRow[] {
  const rows: DisplayRow[] = [
    { label: "Regular Income", current: computed.regularGross, ytd: computed.ytdGrossBefore + computed.regularGross },
  ];
  for (const addition of computed.payDate.additions) {
    if (!addition.label && !addition.amount) continue;
    rows.push({
      label: addition.label || "Addition",
      current: addition.amount,
      ytd: addition.amount * (computed.payDate.priorPayDatesCount + 1),
    });
  }
  return rows;
}

export function buildDeductionRows(
  computed: StubComputation,
  exemptions: TaxExemptions
): DisplayRow[] {
  const rows: DisplayRow[] = [];
  if (!exemptions.exemptFederalIncomeTax) {
    rows.push({ label: "Federal Income Tax", current: computed.federalIncomeTax, ytd: computed.ytdFederalIncomeTax });
  }
  if (!exemptions.exemptSocialSecurity) {
    rows.push({ label: "Social Security", current: computed.socialSecurity, ytd: computed.ytdSocialSecurity });
  }
  if (!exemptions.exemptMedicare) {
    rows.push({ label: "Medicare", current: computed.medicare, ytd: computed.ytdMedicare });
  }
  if (!exemptions.exemptAdditionalMedicare && computed.additionalMedicare > 0) {
    rows.push({
      label: "Additional Medicare",
      current: computed.additionalMedicare,
      ytd: computed.ytdAdditionalMedicare,
    });
  }
  if (!exemptions.exemptStateTax && computed.stateTax > 0) {
    rows.push({ label: "State Tax", current: computed.stateTax, ytd: computed.ytdStateTax });
  }
  for (const deduction of computed.payDate.deductions) {
    if (!deduction.label && !deduction.amount) continue;
    rows.push({
      label: deduction.label || "Deduction",
      current: deduction.amount,
      ytd: round2(deduction.amount * (computed.payDate.priorPayDatesCount + 1)),
    });
  }
  return rows;
}

export function fmtMoney(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function fmtDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${m}/${d}/${y}`;
}
