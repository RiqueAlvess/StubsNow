import { Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import { PayDateEntry, StubFormData } from "../types";
import { computeStub } from "../payroll";
import { buildDeductionRows, buildEarningsRows, fmtDate, fmtMoney } from "./stubRows";

const styles = StyleSheet.create({
  page: {
    padding: 36,
    fontSize: 9,
    fontFamily: "Helvetica",
    color: "#171717",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },
  companyName: { fontSize: 15, fontFamily: "Helvetica-Bold", marginBottom: 3 },
  companyLine: { fontSize: 8.5, color: "#444", lineHeight: 1.4 },
  docTitle: { fontSize: 12, fontFamily: "Helvetica-Bold" },
  infoTable: { marginBottom: 12 },
  infoHeaderRow: { flexDirection: "row", backgroundColor: "#e9e9ea", paddingVertical: 5, paddingHorizontal: 6, fontSize: 7.5 },
  infoDataRow: { flexDirection: "row", paddingVertical: 6, paddingHorizontal: 6 },
  infoHeaderCell: { fontFamily: "Helvetica-Bold", fontSize: 8 },
  earningsBlock: { flexDirection: "row", marginBottom: 12 },
  colHeaderRow: { flexDirection: "row", backgroundColor: "#e9e9ea", paddingVertical: 5, paddingHorizontal: 6, fontSize: 7.5 },
  colHeaderCell: { fontFamily: "Helvetica-Bold", fontSize: 8 },
  dataRow: { flexDirection: "row", paddingVertical: 3.5, paddingHorizontal: 6, backgroundColor: "#f4f4f5" },
  summaryHeaderRow: { flexDirection: "row", backgroundColor: "#e9e9ea", paddingVertical: 5, paddingHorizontal: 6, marginTop: 4, fontSize: 7.5 },
  summaryDataRow: { flexDirection: "row", paddingVertical: 8, paddingHorizontal: 6 },
});

function Col({ children, w, bold, align = "left" }: { children: React.ReactNode; w: string; bold?: boolean; align?: "left" | "right" }) {
  return (
    <Text
      style={{
        width: w,
        paddingRight: 6,
        fontFamily: bold ? "Helvetica-Bold" : "Helvetica",
        textAlign: align,
      }}
    >
      {children}
    </Text>
  );
}

export function MinimalStubPage({
  data,
  entry,
}: {
  data: StubFormData;
  entry: PayDateEntry;
}) {
  const stateCode = data.employee.worksFromHome ? data.employee.state : data.company.state;
  const computed = computeStub(entry, data.salary, data.employee, stateCode, data.taxExemptions);
  const earningsRows = buildEarningsRows(computed);
  const deductionRows = buildDeductionRows(computed, data.taxExemptions);
  const maxRows = Math.max(earningsRows.length, deductionRows.length, 1);

  const ssn = data.employee.ssnLast4 ? `XXX-XX-${data.employee.ssnLast4}` : "";

  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.companyName}>{data.company.name || "Company Name"}</Text>
          {data.company.address ? (
            <Text style={styles.companyLine}>
              {data.company.address}
              {data.company.aptSuite ? `, ${data.company.aptSuite}` : ""},
            </Text>
          ) : null}
          {(data.company.city || data.company.state || data.company.zip) && (
            <Text style={styles.companyLine}>
              {[data.company.city, [data.company.state, data.company.zip].filter(Boolean).join(" ")]
                .filter(Boolean)
                .join(", ")}
            </Text>
          )}
          {data.company.phone ? <Text style={styles.companyLine}>{data.company.phone}</Text> : null}
        </View>
        <Text style={styles.docTitle}>Earnings Statement</Text>
      </View>

      <View style={styles.infoTable}>
        <View style={styles.infoHeaderRow}>
          <Col w="28%" bold>
            Employee Name
          </Col>
          <Col w="16%" bold>
            Social Sec. ID
          </Col>
          <Col w="14%" bold>
            Employee ID
          </Col>
          <Col w="27%" bold>
            Pay Record
          </Col>
          <Col w="15%" bold align="right">
            Pay Date
          </Col>
        </View>
        <View style={styles.infoDataRow}>
          <Col w="28%">{data.employee.fullName || "Employee Name"}</Col>
          <Col w="16%">{ssn}</Col>
          <Col w="14%">{data.employee.employeeId}</Col>
          <Col w="27%">
            {fmtDate(entry.periodStart)} — {fmtDate(entry.periodEnd)}
          </Col>
          <Col w="15%" align="right">
            {fmtDate(entry.payDate)}
          </Col>
        </View>
      </View>

      <View style={styles.colHeaderRow}>
        <Col w="22%" bold>
          Earnings
        </Col>
        <Col w="10%" bold align="right">
          Rate
        </Col>
        <Col w="10%" bold align="right">
          Hours
        </Col>
        <Col w="12%" bold align="right">
          Current
        </Col>
        <Col w="20%" bold>
          Deductions
        </Col>
        <Col w="12%" bold align="right">
          Current
        </Col>
        <Col w="14%" bold align="right">
          Year to Date
        </Col>
      </View>
      <View>
        {Array.from({ length: maxRows }).map((_, i) => {
          const e = earningsRows[i];
          const d = deductionRows[i];
          return (
            <View key={i} style={styles.dataRow}>
              <Col w="22%">{e ? e.label : ""}</Col>
              <Col w="10%" align="right">
                {i === 0 && data.salary.showRateOnStub && data.salary.payType === "hourly"
                  ? computed.rate.toFixed(2)
                  : ""}
              </Col>
              <Col w="10%" align="right">
                {i === 0 && data.salary.payType === "hourly" ? computed.hours : ""}
              </Col>
              <Col w="12%" align="right">
                {e ? fmtMoney(e.current) : ""}
              </Col>
              <Col w="20%">{d ? d.label : ""}</Col>
              <Col w="12%" align="right">
                {d ? fmtMoney(d.current) : ""}
              </Col>
              <Col w="14%" align="right">
                {d ? fmtMoney(d.ytd) : ""}
              </Col>
            </View>
          );
        })}
      </View>

      <View style={styles.summaryHeaderRow}>
        <Col w="16.6%" bold>
          YTD Gross
        </Col>
        <Col w="16.6%" bold>
          YTD Deductions
        </Col>
        <Col w="16.6%" bold>
          YTD Net Pay
        </Col>
        <Col w="16.6%" bold>
          Current Total
        </Col>
        <Col w="16.6%" bold>
          Current Deductions
        </Col>
        <Col w="16.6%" bold align="right">
          Net Pay
        </Col>
      </View>
      <View style={styles.summaryDataRow}>
        <Col w="16.6%">{fmtMoney(computed.ytdGross)}</Col>
        <Col w="16.6%">{fmtMoney(computed.ytdDeductions)}</Col>
        <Col w="16.6%">{fmtMoney(computed.ytdNetPay)}</Col>
        <Col w="16.6%">{fmtMoney(computed.grossThisPeriod)}</Col>
        <Col w="16.6%">{fmtMoney(computed.totalDeductions)}</Col>
        <Col w="16.6%" align="right" bold>
          {fmtMoney(computed.netPay)}
        </Col>
      </View>

      {entry.companyPolicies.length > 0 && (
        <View style={{ marginTop: 16 }}>
          <View style={styles.colHeaderRow}>
            <Col w="40%" bold>
              Policy
            </Col>
            <Col w="20%" bold align="right">
              Accrued
            </Col>
            <Col w="20%" bold align="right">
              Used
            </Col>
            <Col w="20%" bold align="right">
              Balance
            </Col>
          </View>
          {entry.companyPolicies.map((p) => (
            <View key={p.id} style={styles.dataRow}>
              <Col w="40%">{p.name || "Policy"}</Col>
              <Col w="20%" align="right">
                {p.hoursAccrued}
              </Col>
              <Col w="20%" align="right">
                {p.hoursUsed}
              </Col>
              <Col w="20%" align="right">
                {p.balance}
              </Col>
            </View>
          ))}
        </View>
      )}

      <Text style={{ marginTop: 24, fontSize: 7, color: "#9a9a9a" }}>
        This is a computer-generated statement. Withholding amounts are estimates.
      </Text>
    </Page>
  );
}
