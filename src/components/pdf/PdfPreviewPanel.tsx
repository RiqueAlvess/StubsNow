"use client";

import { useState } from "react";
import { pdf, PDFViewer } from "@react-pdf/renderer";
import { StubFormData } from "@/lib/types";
import { StubDocument } from "@/lib/pdf/StubDocument";
import { Button } from "@/components/ui/Button";

export default function PdfPreviewPanel({ data }: { data: StubFormData }) {
  const [downloading, setDownloading] = useState(false);
  const hasPayDates = data.payDates.length > 0;

  async function handleDownload() {
    setDownloading(true);
    try {
      const blob = await pdf(<StubDocument data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeName = (data.employee.fullName || "employee").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
      a.download = `paystub-${safeName}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  if (!hasPayDates) {
    return (
      <div className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
        Add at least one pay date to preview the stub.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-border" style={{ height: 560 }}>
        <PDFViewer width="100%" height="100%" showToolbar={false} style={{ border: "none" }}>
          <StubDocument data={data} />
        </PDFViewer>
      </div>
      <Button size="lg" className="w-full" onClick={handleDownload} disabled={downloading}>
        {downloading ? "Preparing…" : "Submit & Download PDF"}
      </Button>
    </div>
  );
}
