"use client";

import { useStubStore } from "@/lib/store";
import { Card, SectionHeading } from "@/components/ui/Card";
import { TextField } from "@/components/ui/Field";

export function EmailStep() {
  const email = useStubStore((s) => s.data.email);
  const setEmail = useStubStore((s) => s.setEmail);

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Email"
        subtitle="Used only to label this session — nothing is sent or stored."
      />

      <Card>
        <TextField
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
        />
      </Card>
    </div>
  );
}
