"use client";

import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  hint?: string;
}

export function FieldWrapper({ label, htmlFor, error, optional, children, hint }: FieldWrapperProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy-900">
        <span>
          {label}
          {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
        </span>
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const baseInputClasses =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-[16px] text-navy-900 outline-none transition-colors placeholder:text-ink-soft/60 focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
};

export function TextInput({ label, error, optional, hint, id, className, ...props }: InputProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} error={error} optional={optional} hint={hint}>
      <input
        id={id}
        className={`${baseInputClasses} ${error ? "border-red-400" : "border-line"} ${className ?? ""}`}
        aria-invalid={!!error}
        {...props}
      />
    </FieldWrapper>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  children: ReactNode;
};

export function SelectInput({ label, error, optional, hint, id, className, children, ...props }: SelectProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} error={error} optional={optional} hint={hint}>
      <select
        id={id}
        className={`${baseInputClasses} ${error ? "border-red-400" : "border-line"} ${className ?? ""}`}
        aria-invalid={!!error}
        {...props}
      >
        {children}
      </select>
    </FieldWrapper>
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
};

export function TextareaInput({ label, error, optional, hint, id, className, ...props }: TextareaProps) {
  return (
    <FieldWrapper label={label} htmlFor={id!} error={error} optional={optional} hint={hint}>
      <textarea
        id={id}
        className={`${baseInputClasses} min-h-[100px] resize-y ${error ? "border-red-400" : "border-line"} ${className ?? ""}`}
        aria-invalid={!!error}
        {...props}
      />
    </FieldWrapper>
  );
}
