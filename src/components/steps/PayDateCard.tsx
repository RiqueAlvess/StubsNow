"use client";

import { useMemo, useState } from "react";
import {
  CompanyPolicyItem,
  EmployeeInfo,
  LineItem,
  PayDateEntry,
  SalaryInfo,
  TaxExemptions,
} from "@/lib/types";
import { newCompanyPolicy, newLineItem } from "@/lib/payDates";
import { computeStub } from "@/lib/payroll";
import { NumberField, TextField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function LineItemRows({
  items,
  onChange,
  addLabel,
}: {
  items: LineItem[];
  onChange: (items: LineItem[]) => void;
  addLabel: string;
}) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="flex items-center gap-2">
          <input
            className="flex-1 rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="Description"
            value={item.label}
            onChange={(e) =>
              onChange(items.map((i) => (i.id === item.id ? { ...i, label: e.target.value } : i)))
            }
          />
          <input
            type="number"
            step="0.01"
            className="w-28 rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="0.00"
            value={item.amount || ""}
            onChange={(e) =>
              onChange(
                items.map((i) =>
                  i.id === item.id ? { ...i, amount: parseFloat(e.target.value) || 0 } : i
                )
              )
            }
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((i) => i.id !== item.id))}
            className="text-muted hover:text-accent"
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, newLineItem()])}
        className="text-xs font-semibold text-accent hover:underline"
      >
        {addLabel}
      </button>
    </div>
  );
}

function PolicyRows({
  items,
  onChange,
}: {
  items: CompanyPolicyItem[];
  onChange: (items: CompanyPolicyItem[]) => void;
}) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="grid grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr_auto] items-center gap-2">
          <input
            className="rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="e.g. Vacation"
            value={item.name}
            onChange={(e) =>
              onChange(items.map((i) => (i.id === item.id ? { ...i, name: e.target.value } : i)))
            }
          />
          <input
            type="number"
            className="rounded-lg border border-border px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="Accrued"
            value={item.hoursAccrued || ""}
            onChange={(e) =>
              onChange(
                items.map((i) =>
                  i.id === item.id ? { ...i, hoursAccrued: parseFloat(e.target.value) || 0 } : i
                )
              )
            }
          />
          <input
            type="number"
            className="rounded-lg border border-border px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="Used"
            value={item.hoursUsed || ""}
            onChange={(e) =>
              onChange(
                items.map((i) =>
                  i.id === item.id ? { ...i, hoursUsed: parseFloat(e.target.value) || 0 } : i
                )
              )
            }
          />
          <input
            type="number"
            className="rounded-lg border border-border px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20"
            placeholder="Balance"
            value={item.balance || ""}
            onChange={(e) =>
              onChange(
                items.map((i) =>
                  i.id === item.id ? { ...i, balance: parseFloat(e.target.value) || 0 } : i
                )
              )
            }
          />
          <button
            type="button"
            onClick={() => onChange(items.filter((i) => i.id !== item.id))}
            className="text-muted hover:text-accent"
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, newCompanyPolicy()])}
        className="text-xs font-semibold text-accent hover:underline"
      >
        + Add Company Policy
      </button>
    </div>
  );
}

export function PayDateCard({
  entry,
  index,
  salary,
  employee,
  stateCode,
  exemptions,
  onUpdate,
  onRemove,
}: {
  entry: PayDateEntry;
  index: number;
  salary: SalaryInfo;
  employee: EmployeeInfo;
  stateCode: string;
  exemptions: TaxExemptions;
  onUpdate: (patch: Partial<PayDateEntry>) => void;
  onRemove: () => void;
}) {
  const [open, setOpen] = useState(index === 0);
  const [showAdditions, setShowAdditions] = useState(entry.additions.length + entry.deductions.length > 0);
  const [showPolicies, setShowPolicies] = useState(entry.companyPolicies.length > 0);

  const computed = useMemo(
    () => computeStub(entry, salary, employee, stateCode, exemptions),
    [entry, salary, employee, stateCode, exemptions]
  );

  return (
    <div className="rounded-2xl border border-border bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <div>
          <p className="text-sm font-semibold text-foreground">
            {entry.payDate || "Set a pay date"}
          </p>
          <p className="text-xs text-muted">
            Gross {currency(computed.grossThisPeriod)} · Net {currency(computed.netPay)}
          </p>
        </div>
        <span className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
          ▾
        </span>
      </button>

      {open && (
        <div className="space-y-4 border-t border-border px-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Pay date"
              type="date"
              value={entry.payDate}
              onChange={(e) => onUpdate({ payDate: e.target.value })}
            />
            <TextField
              label="Check number"
              optional
              value={entry.checkNumber}
              onChange={(e) => onUpdate({ checkNumber: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Period start"
              type="date"
              value={entry.periodStart}
              onChange={(e) => onUpdate({ periodStart: e.target.value })}
            />
            <TextField
              label="Period end"
              type="date"
              value={entry.periodEnd}
              onChange={(e) => onUpdate({ periodEnd: e.target.value })}
            />
          </div>

          {salary.payType === "hourly" && (
            <NumberField
              label="Hours worked"
              value={entry.hoursWorked}
              onChange={(v) => onUpdate({ hoursWorked: v })}
              min={0}
              step={0.5}
            />
          )}

          <div className="grid grid-cols-2 gap-4">
            <NumberField
              label="Previous pay dates this year"
              value={entry.priorPayDatesCount}
              onChange={(v) => onUpdate({ priorPayDatesCount: Math.max(0, Math.min(364, Math.round(v))) })}
              min={0}
              max={364}
              hint="0–364"
            />
            <NumberField
              label="Sum of previous regular wages"
              value={entry.priorRegularWagesSum}
              onChange={(v) => onUpdate({ priorRegularWagesSum: v })}
              min={0}
              step={0.01}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => setShowAdditions((s) => !s)}>
              {showAdditions ? "Hide" : "+ Add"} Additions / Deductions
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setShowPolicies((s) => !s)}>
              {showPolicies ? "Hide" : "+ Add"} Company Policies
            </Button>
          </div>

          {showAdditions && (
            <div className="space-y-4 rounded-xl bg-surface p-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  Additions
                </p>
                <LineItemRows
                  items={entry.additions}
                  onChange={(additions) => onUpdate({ additions })}
                  addLabel="+ Add addition"
                />
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  Deductions
                </p>
                <LineItemRows
                  items={entry.deductions}
                  onChange={(deductions) => onUpdate({ deductions })}
                  addLabel="+ Add deduction"
                />
              </div>
            </div>
          )}

          {showPolicies && (
            <div className="rounded-xl bg-surface p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
                Company policies (PTO, sick, etc.)
              </p>
              <PolicyRows
                items={entry.companyPolicies}
                onChange={(companyPolicies) => onUpdate({ companyPolicies })}
              />
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onRemove}
              className="text-xs font-semibold text-accent hover:underline"
            >
              Remove this pay date
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
