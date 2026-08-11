"use client";

import { useStubStore } from "@/lib/store";
import { Card, SectionHeading } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Field";

export function ExemptionsStep() {
  const exemptions = useStubStore((s) => s.data.taxExemptions);
  const update = useStubStore((s) => s.updateTaxExemptions);

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Tax exemptions"
        subtitle="Optional. Turn on any tax the employee is exempt from — it will be excluded from withholding."
      />

      <Card className="space-y-3">
        <Toggle
          checked={exemptions.exemptFederalIncomeTax}
          onChange={(v) => update({ exemptFederalIncomeTax: v })}
          label="Exempt from Federal Income Tax"
        />
        <Toggle
          checked={exemptions.exemptSocialSecurity}
          onChange={(v) => update({ exemptSocialSecurity: v })}
          label="Exempt from Social Security"
        />
        <Toggle
          checked={exemptions.exemptMedicare}
          onChange={(v) => update({ exemptMedicare: v })}
          label="Exempt from Medicare"
        />
        <Toggle
          checked={exemptions.exemptAdditionalMedicare}
          onChange={(v) => update({ exemptAdditionalMedicare: v })}
          label="Exempt from Additional Medicare"
        />
        <Toggle
          checked={exemptions.exemptStateTax}
          onChange={(v) => update({ exemptStateTax: v })}
          label="Exempt from State Tax"
        />
      </Card>
    </div>
  );
}
