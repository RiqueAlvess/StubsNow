"use client";

export const STEP_LABELS = [
  "Company",
  "Employee",
  "Salary",
  "Pay Dates",
  "Tax Exemptions",
  "Direct Deposit",
  "Email",
  "Preview",
];

export function Stepper({ step }: { step: number }) {
  const progress = ((step + 1) / STEP_LABELS.length) * 100;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-xs font-medium text-muted">
        <span>
          Step {step + 1} of {STEP_LABELS.length}
        </span>
        <span className="text-foreground">{STEP_LABELS[step]}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
