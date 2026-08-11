"use client";

import { useRouter } from "next/navigation";
import { useStubStore } from "@/lib/store";
import { WizardShell } from "@/components/wizard/WizardShell";
import { CompanyStep } from "@/components/steps/CompanyStep";
import { EmployeeStep } from "@/components/steps/EmployeeStep";
import { SalaryStep } from "@/components/steps/SalaryStep";
import { PayDatesStep } from "@/components/steps/PayDatesStep";
import { ExemptionsStep } from "@/components/steps/ExemptionsStep";
import { DirectDepositStep } from "@/components/steps/DirectDepositStep";
import { EmailStep } from "@/components/steps/EmailStep";
import { PreviewStep } from "@/components/steps/PreviewStep";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CreateStubPage() {
  const router = useRouter();
  const step = useStubStore((s) => s.step);
  const data = useStubStore((s) => s.data);
  const goNext = useStubStore((s) => s.goNext);
  const goBack = useStubStore((s) => s.goBack);

  function handleBack() {
    if (step === 0) {
      router.push("/");
    } else {
      goBack();
    }
  }

  const nextDisabled = (() => {
    switch (step) {
      case 0:
        return data.company.name.trim().length === 0;
      case 1:
        return data.employee.fullName.trim().length === 0;
      case 3:
        return data.payDates.length === 0;
      case 6:
        return !EMAIL_RE.test(data.email.trim());
      default:
        return false;
    }
  })();

  const steps = [
    <CompanyStep key="company" />,
    <EmployeeStep key="employee" />,
    <SalaryStep key="salary" />,
    <PayDatesStep key="payDates" />,
    <ExemptionsStep key="exemptions" />,
    <DirectDepositStep key="directDeposit" />,
    <EmailStep key="email" />,
    <PreviewStep key="preview" />,
  ];

  return (
    <WizardShell
      step={step}
      onBack={handleBack}
      onNext={goNext}
      nextDisabled={nextDisabled}
      hideNext={step === steps.length - 1}
    >
      {steps[step]}
    </WizardShell>
  );
}
