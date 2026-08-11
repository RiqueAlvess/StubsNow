"use client";

import { useStubStore } from "@/lib/store";
import { Card, SectionHeading } from "@/components/ui/Card";
import { NumberField, SelectField, TextField, Toggle } from "@/components/ui/Field";
import { PAY_FREQUENCIES } from "@/lib/types";

export function SalaryStep() {
  const salary = useStubStore((s) => s.data.salary);
  const updateSalary = useStubStore((s) => s.updateSalary);

  return (
    <div className="space-y-6">
      <SectionHeading title="Salary information" subtitle="How and how much the employee is paid." />

      <Card className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {(["hourly", "salary"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => updateSalary({ payType: opt })}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                salary.payType === opt
                  ? "border-foreground bg-foreground text-white"
                  : "border-border bg-white text-foreground hover:bg-surface"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <SelectField
          label="Pay frequency"
          value={salary.payFrequency}
          onChange={(e) => updateSalary({ payFrequency: e.target.value as (typeof PAY_FREQUENCIES)[number] })}
        >
          {PAY_FREQUENCIES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </SelectField>

        {salary.payType === "hourly" ? (
          <div className="grid grid-cols-2 gap-4">
            <NumberField
              label="Hourly rate ($)"
              value={salary.hourlyRate}
              onChange={(v) => updateSalary({ hourlyRate: v })}
              min={0}
              step={0.01}
            />
            <NumberField
              label="Hours per period"
              value={salary.hoursPerPeriod}
              onChange={(v) => updateSalary({ hoursPerPeriod: v })}
              min={0}
              hint="Default used when generating pay dates."
            />
          </div>
        ) : (
          <NumberField
            label="Annual salary ($)"
            value={salary.annualSalary}
            onChange={(v) => updateSalary({ annualSalary: v })}
            min={0}
            step={100}
          />
        )}

        <TextField
          label="Hire date"
          optional
          type="date"
          value={salary.hireDate}
          onChange={(e) => updateSalary({ hireDate: e.target.value })}
        />

        <Toggle
          checked={salary.showRateOnStub}
          onChange={(v) => updateSalary({ showRateOnStub: v })}
          label="Show hourly rate on stub"
        />
      </Card>
    </div>
  );
}
