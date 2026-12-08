import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cloneElement, isValidElement, useId, type ReactNode } from "react";
import { cx } from "../lib/utils";

export const inputClass =
  "h-11 w-full min-w-0 rounded-lg border border-stone-300 bg-white px-3.5 text-sm text-stone-800 outline-none transition-colors placeholder:text-stone-400 focus:border-brand-action focus:ring-2 focus:ring-brand-action/10 disabled:bg-stone-100";
export const textareaClass =
  "w-full min-w-0 rounded-lg border border-stone-300 bg-white px-3.5 py-3 text-sm leading-6 text-stone-800 outline-none transition-colors placeholder:text-stone-400 focus:border-brand-action focus:ring-2 focus:ring-brand-action/10";

export function Field({
  label,
  required = false,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const control = isValidElement<{
    id?: string;
    required?: boolean;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
  }>(children)
    ? cloneElement(children, {
        id,
        required: required || children.props.required,
        "aria-invalid": Boolean(error) || undefined,
        "aria-describedby": hint || error ? noteId : undefined,
      })
    : children;
  return (
    <div className={cx("form-field text-sm font-semibold text-stone-700", className)}>
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="ml-1 text-brand-action" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {control}
      {hint && !error && (
        <p id={noteId} className="mt-1.5 text-xs font-normal leading-5 text-stone-500">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={noteId}
          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-5 text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function FormAlert({ type, children }: { type: "success" | "error" | "info"; children: ReactNode }) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cx(
        "flex items-start gap-3 rounded-lg border p-4 text-sm leading-6",
        type === "success"
          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
          : type === "error"
            ? "border-red-200 bg-red-50 text-red-800"
            : "border-sky-200 bg-sky-50 text-sky-900",
      )}
    >
      {type === "success" ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
      )}
      <div>{children}</div>
    </div>
  );
}
