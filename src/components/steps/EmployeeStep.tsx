"use client";

import { useStubStore } from "@/lib/store";
import { Card, Collapsible, SectionHeading } from "@/components/ui/Card";
import { NumberField, SelectField, TextField, Toggle } from "@/components/ui/Field";
import { US_STATES } from "@/lib/usStates";

export function EmployeeStep() {
  const employee = useStubStore((s) => s.data.employee);
  const updateEmployee = useStubStore((s) => s.updateEmployee);

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Employee information"
        subtitle="Who this pay stub is being issued to."
      />

      <Card className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {(["employee", "contractor"] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => updateEmployee({ status: opt })}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                employee.status === opt
                  ? "border-foreground bg-foreground text-white"
                  : "border-border bg-white text-foreground hover:bg-surface"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <TextField
          label="Full name"
          value={employee.fullName}
          onChange={(e) => updateEmployee({ fullName: e.target.value })}
          placeholder="Jane Doe"
        />
        <TextField
          label="Last 4 digits of SSN"
          optional
          maxLength={4}
          value={employee.ssnLast4}
          onChange={(e) => updateEmployee({ ssnLast4: e.target.value.replace(/\D/g, "").slice(0, 4) })}
          placeholder="8363"
          hint="Only the last 4 digits are ever shown on the stub, masked as XXX-XX-####."
        />

        <Toggle
          checked={employee.worksFromHome}
          onChange={(v) => updateEmployee({ worksFromHome: v })}
          label="Works from home"
          description="Use the employee's address for tax calculation instead of the company's."
        />

        {employee.worksFromHome && (
          <div className="space-y-4 rounded-xl bg-surface p-4">
            <TextField
              label="Employee street address"
              optional
              value={employee.address}
              onChange={(e) => updateEmployee({ address: e.target.value })}
            />
            <TextField
              label="Apt / Suite"
              optional
              value={employee.aptSuite}
              onChange={(e) => updateEmployee({ aptSuite: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="City"
                optional
                value={employee.city}
                onChange={(e) => updateEmployee({ city: e.target.value })}
              />
              <SelectField
                label="State"
                value={employee.state}
                onChange={(e) => updateEmployee({ state: e.target.value })}
              >
                <option value="">Select…</option>
                {US_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </SelectField>
            </div>
            <TextField
              label="ZIP code"
              optional
              value={employee.zip}
              onChange={(e) => updateEmployee({ zip: e.target.value })}
            />
          </div>
        )}
      </Card>

      <Collapsible title="Advanced (W-4, filing status, ID)">
        <TextField
          label="Employee ID"
          optional
          value={employee.employeeId}
          onChange={(e) => updateEmployee({ employeeId: e.target.value })}
        />

        <SelectField
          label="W-4 form version"
          value={employee.w4Year}
          onChange={(e) => updateEmployee({ w4Year: e.target.value as "before2020" | "2020+" })}
        >
          <option value="2020+">2020 or later</option>
          <option value="before2020">Before 2020</option>
        </SelectField>

        <SelectField
          label="Filing status"
          value={employee.filingStatus}
          onChange={(e) =>
            updateEmployee({ filingStatus: e.target.value as typeof employee.filingStatus })
          }
        >
          <option value="single">Single</option>
          <option value="married">Married filing jointly</option>
          <option value="head_of_household">Head of household</option>
        </SelectField>

        {employee.w4Year === "2020+" ? (
          <>
            <Toggle
              checked={employee.multipleJobs}
              onChange={(v) => updateEmployee({ multipleJobs: v })}
              label="Multiple jobs / spouse works"
              description="W-4 Step 2 checkbox."
            />
            <NumberField
              label="Dependents amount"
              optional
              value={employee.dependentsAmount}
              onChange={(v) => updateEmployee({ dependentsAmount: v })}
              hint="W-4 Step 3 — annual dollar credit for dependents."
            />
            <NumberField
              label="Other income"
              optional
              value={employee.otherIncome}
              onChange={(v) => updateEmployee({ otherIncome: v })}
              hint="W-4 Step 4(a) — annual amount."
            />
            <NumberField
              label="Deductions amount"
              optional
              value={employee.deductionAmount}
              onChange={(v) => updateEmployee({ deductionAmount: v })}
              hint="W-4 Step 4(b) — annual amount."
            />
          </>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <NumberField
              label="Federal allowances"
              value={employee.federalAllowances}
              onChange={(v) => updateEmployee({ federalAllowances: v })}
            />
            <NumberField
              label="State allowances"
              value={employee.stateAllowances}
              onChange={(v) => updateEmployee({ stateAllowances: v })}
            />
          </div>
        )}
      </Collapsible>
    </div>
  );
}
