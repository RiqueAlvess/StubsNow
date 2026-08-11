"use client";

import { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, useId } from "react";

const baseInput =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-[15px] text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground/40 transition";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-2 text-sm font-medium text-foreground">
      {children}
      {optional && <span className="text-xs font-normal text-muted">(optional)</span>}
    </label>
  );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  optional?: boolean;
  hint?: string;
}

export function TextField({ label, optional, hint, id, className = "", ...props }: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div>
      <Label htmlFor={fieldId} optional={optional}>
        {label}
      </Label>
      <input id={fieldId} className={`${baseInput} ${className}`} {...props} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

interface NumberFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  label: string;
  optional?: boolean;
  value: number;
  onChange: (value: number) => void;
  hint?: string;
}

export function NumberField({
  label,
  optional,
  value,
  onChange,
  id,
  hint,
  className = "",
  ...props
}: NumberFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div>
      <Label htmlFor={fieldId} optional={optional}>
        {label}
      </Label>
      <input
        id={fieldId}
        type="number"
        inputMode="decimal"
        className={`${baseInput} ${className}`}
        value={Number.isNaN(value) ? "" : value}
        onChange={(e) => onChange(e.target.value === "" ? 0 : parseFloat(e.target.value))}
        {...props}
      />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  optional?: boolean;
  children: ReactNode;
}

export function SelectField({ label, optional, id, children, className = "", ...props }: SelectFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div>
      <Label htmlFor={fieldId} optional={optional}>
        {label}
      </Label>
      <select id={fieldId} className={`${baseInput} appearance-none bg-white ${className}`} {...props}>
        {children}
      </select>
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-border bg-white px-4 py-3.5 text-left transition hover:bg-surface"
    >
      <span>
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
      </span>
      <span
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          checked ? "bg-accent" : "bg-border"
        }`}
      >
        <span
          className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}
