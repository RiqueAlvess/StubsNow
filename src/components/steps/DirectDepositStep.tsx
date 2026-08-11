"use client";

import { useStubStore } from "@/lib/store";
import { Card, SectionHeading } from "@/components/ui/Card";
import { TextField, Toggle } from "@/components/ui/Field";

export function DirectDepositStep() {
  const dd = useStubStore((s) => s.data.directDeposit);
  const update = useStubStore((s) => s.updateDirectDeposit);

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Direct deposit slip"
        subtitle="Optionally include a direct deposit slip page with the stub."
      />

      <Card className="space-y-4">
        <Toggle
          checked={dd.include}
          onChange={(v) => update({ include: v })}
          label="Include direct deposit slip"
        />

        {dd.include && (
          <div className="space-y-4 rounded-xl bg-surface p-4">
            <TextField
              label="Bank name"
              optional
              value={dd.bankName}
              onChange={(e) => update({ bankName: e.target.value })}
            />
            <TextField
              label="Account number"
              optional
              value={dd.accountNumber}
              onChange={(e) => update({ accountNumber: e.target.value })}
            />
            <TextField
              label="Routing number"
              optional
              value={dd.routingNumber}
              onChange={(e) => update({ routingNumber: e.target.value })}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
