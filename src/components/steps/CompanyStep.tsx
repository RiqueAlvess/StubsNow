"use client";

import { ChangeEvent, useRef } from "react";
import { useStubStore } from "@/lib/store";
import { Card, Collapsible, SectionHeading } from "@/components/ui/Card";
import { SelectField, TextField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { US_STATES } from "@/lib/usStates";

export function CompanyStep() {
  const company = useStubStore((s) => s.data.company);
  const updateCompany = useStubStore((s) => s.updateCompany);
  const fileRef = useRef<HTMLInputElement>(null);

  function onLogoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateCompany({ logoDataUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Company information"
        subtitle="This appears at the top of the pay stub."
      />

      <Card className="space-y-4">
        <TextField
          label="Company name"
          value={company.name}
          onChange={(e) => updateCompany({ name: e.target.value })}
          placeholder="Acme Services LLC"
        />
        <TextField
          label="Street address"
          value={company.address}
          onChange={(e) => updateCompany({ address: e.target.value })}
          placeholder="123 Main St"
        />
        <TextField
          label="Apt / Suite"
          optional
          value={company.aptSuite}
          onChange={(e) => updateCompany({ aptSuite: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="City"
            value={company.city}
            onChange={(e) => updateCompany({ city: e.target.value })}
          />
          <SelectField
            label="State"
            value={company.state}
            onChange={(e) => updateCompany({ state: e.target.value })}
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
          value={company.zip}
          onChange={(e) => updateCompany({ zip: e.target.value })}
          placeholder="84070"
        />
      </Card>

      <Card>
        <span className="mb-1.5 block text-sm font-medium text-foreground">
          Company logo <span className="text-xs font-normal text-muted">(optional)</span>
        </span>
        <div className="flex items-center gap-4">
          {company.logoDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={company.logoDataUrl}
              alt="Company logo"
              className="h-16 w-16 rounded-xl border border-border object-contain p-1"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-border text-xs text-muted">
              No logo
            </div>
          )}
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
              {company.logoDataUrl ? "Change" : "Upload"}
            </Button>
            {company.logoDataUrl && (
              <Button variant="ghost" size="sm" onClick={() => updateCompany({ logoDataUrl: null })}>
                Remove
              </Button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            className="hidden"
            onChange={onLogoChange}
          />
        </div>
      </Card>

      <Collapsible title="Advanced (phone, extension, EIN)">
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Phone"
            optional
            value={company.phone}
            onChange={(e) => updateCompany({ phone: e.target.value })}
            placeholder="(407) 984-9270"
          />
          <TextField
            label="Extension"
            optional
            value={company.ext}
            onChange={(e) => updateCompany({ ext: e.target.value })}
          />
        </div>
        <TextField
          label="EIN"
          optional
          value={company.ein}
          onChange={(e) => updateCompany({ ein: e.target.value })}
          placeholder="XX-XXXXXXX"
        />
      </Collapsible>
    </div>
  );
}
