"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { Stepper } from "./Stepper";
import { Button } from "@/components/ui/Button";

export function WizardShell({
  step,
  onBack,
  onNext,
  nextLabel = "Continue",
  nextDisabled = false,
  hideNext = false,
  children,
}: {
  step: number;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  hideNext?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="sticky top-0 z-10 border-b border-border bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground hover:bg-surface"
            aria-label="Home"
          >
            ←
          </Link>
          <div className="flex-1">
            <Stepper step={step} />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      <footer className="sticky bottom-0 z-10 border-t border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Button variant="secondary" size="lg" onClick={onBack}>
            Back
          </Button>
          {!hideNext && (
            <Button size="lg" onClick={onNext} disabled={nextDisabled} className="flex-1 sm:flex-none sm:min-w-40">
              {nextLabel}
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
