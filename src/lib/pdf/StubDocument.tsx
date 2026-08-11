import { Document } from "@react-pdf/renderer";
import { StubFormData } from "../types";
import { MinimalStubPage } from "./MinimalStubPage";
import { BlueStubPage } from "./BlueStubPage";
import { DirectDepositPage } from "./DirectDepositPage";

export function StubDocument({ data }: { data: StubFormData }) {
  const StubPage = data.templateId === "blue" ? BlueStubPage : MinimalStubPage;
  const dates = data.payDates.length > 0 ? data.payDates : [];
  const copies = Array.from({ length: Math.max(1, data.quantity) });

  return (
    <Document title={`Pay Stub - ${data.employee.fullName || "Employee"}`}>
      {copies.map((_, c) =>
        dates.map((entry) => <StubPage key={`${c}-${entry.id}`} data={data} entry={entry} />)
      )}
      {data.directDeposit.include &&
        copies.map((_, c) =>
          dates.map((entry) => <DirectDepositPage key={`dd-${c}-${entry.id}`} data={data} entry={entry} />)
        )}
    </Document>
  );
}
