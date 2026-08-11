import { Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { PayDateEntry, StubFormData } from "../types";
import { computeStub } from "../payroll";
import { fmtDate, fmtMoney } from "./stubRows";

const styles = StyleSheet.create({
  page: { padding: 36, fontSize: 10, fontFamily: "Helvetica", color: "#171717" },
  title: { fontSize: 14, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  subtitle: { fontSize: 9, color: "#666", marginBottom: 20 },
  box: { border: "1pt solid #e5e5e7", borderRadius: 6, padding: 16, marginBottom: 14 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, borderBottom: "0.5pt solid #eee" },
  label: { color: "#666" },
  value: { fontFamily: "Helvetica-Bold" },
});

function maskAccount(v: string): string {
  if (!v) return "";
  if (v.length <= 4) return v;
  return `${"•".repeat(v.length - 4)}${v.slice(-4)}`;
}

export function DirectDepositPage({
  data,
  entry,
}: {
  data: StubFormData;
  entry: PayDateEntry;
}) {
  const stateCode = data.employee.worksFromHome ? data.employee.state : data.company.state;
  const computed = computeStub(entry, data.salary, data.employee, stateCode, data.taxExemptions);

  return (
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Direct Deposit Slip</Text>
      <Text style={styles.subtitle}>
        {data.company.name || "Company Name"} · Pay date {fmtDate(entry.payDate)}
      </Text>

      <View style={styles.box}>
        <View style={styles.row}>
          <Text style={styles.label}>Employee</Text>
          <Text style={styles.value}>{data.employee.fullName || "—"}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Bank name</Text>
          <Text style={styles.value}>{data.directDeposit.bankName || "—"}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Routing number</Text>
          <Text style={styles.value}>{maskAccount(data.directDeposit.routingNumber) || "—"}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Account number</Text>
          <Text style={styles.value}>{maskAccount(data.directDeposit.accountNumber) || "—"}</Text>
        </View>
        <View style={[styles.row, { borderBottom: "none" }]}>
          <Text style={styles.label}>Amount deposited</Text>
          <Text style={styles.value}>{fmtMoney(computed.netPay)}</Text>
        </View>
      </View>

      <Text style={{ fontSize: 7, color: "#9a9a9a" }}>
        For internal record-keeping only. Not an official bank document.
      </Text>
    </Page>
  );
}
