"use client";

import dynamic from "next/dynamic";
import { useStubStore } from "@/lib/store";
import { Card, SectionHeading } from "@/components/ui/Card";
import { NumberField } from "@/components/ui/Field";
import { TemplateId } from "@/lib/types";

const PdfPreviewPanel = dynamic(() => import("@/components/pdf/PdfPreviewPanel"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[560px] items-center justify-center rounded-2xl border border-border text-sm text-muted">
      Loading preview…
    </div>
  ),
});

const TEMPLATES: { id: TemplateId; name: string; description: string; swatch: string }[] = [
  {
    id: "minimal",
    name: "Short B&W",
    description: "Minimal black & white layout, no logo.",
    swatch: "linear-gradient(135deg, #f4f4f5, #e5e5e7)",
  },
  {
    id: "blue",
    name: "Short Blue",
    description: "Branded layout with your company logo and blue accents.",
    swatch: "linear-gradient(135deg, #2A4C9B, #4F6FC4)",
  },
];

export function PreviewStep() {
  const data = useStubStore((s) => s.data);
  const setTemplate = useStubStore((s) => s.setTemplate);
  const setQuantity = useStubStore((s) => s.setQuantity);

  return (
    <div className="space-y-6">
      <SectionHeading title="Preview & download" subtitle="Choose a template, then download your PDF." />

      <Card>
        <p className="mb-3 text-sm font-medium text-foreground">Template</p>
        <div className="grid grid-cols-2 gap-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTemplate(t.id)}
              className={`rounded-xl border p-3 text-left transition ${
                data.templateId === t.id ? "border-foreground ring-2 ring-foreground/10" : "border-border hover:bg-surface"
              }`}
            >
              <div
                className="mb-2 h-14 w-full rounded-lg"
                style={{ background: t.swatch }}
              />
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="mt-0.5 text-xs text-muted">{t.description}</p>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <NumberField
          label="Quantity"
          value={data.quantity}
          onChange={(v) => setQuantity(Math.max(1, Math.min(10, Math.round(v) || 1)))}
          min={1}
          max={10}
          hint="Number of copies of each stub included in the PDF."
        />
      </Card>

      <Card>
        <p className="mb-3 text-sm font-medium text-foreground">Preview</p>
        <PdfPreviewPanel data={data} />
      </Card>
    </div>
  );
}
