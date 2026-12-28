import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export default function Input({
  label,
  error,
  helperText,
  id,
  className = "",
  containerClassName = "",
  disabled,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className={["flex w-full flex-col gap-2", containerClassName].join(" ")}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-slate-200"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
        }
        className={[
          "min-h-11 w-full rounded-xl border bg-slate-900/80 px-4 py-2.5",
          "text-sm text-white placeholder:text-slate-500",
          "outline-none transition-all duration-200",
          "focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-red-500/70 focus:border-red-400 focus:ring-red-500/20"
            : "border-slate-700 hover:border-slate-500",
          className,
        ].join(" ")}
        {...props}
      />

      {error && (
        <p id={`${inputId}-error`} role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p id={`${inputId}-helper`} className="text-xs text-slate-400">
          {helperText}
        </p>
      )}
    </div>
  );
}
