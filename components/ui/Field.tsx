import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const control =
  "w-full rounded-xl border border-sand-200 bg-cream px-3.5 py-2.5 text-sm text-forest-900 placeholder:text-forest-700/40 transition focus:border-forest-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sage-200/60";

function Wrap({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-forest-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-forest-700/60">{hint}</span>}
    </label>
  );
}

export function TextField({ label, hint, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <Wrap label={label} hint={hint} className={className}>
      <input className={control} {...props} />
    </Wrap>
  );
}

export function SelectField({
  label,
  hint,
  options,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; options: readonly string[] }) {
  return (
    <Wrap label={label} hint={hint} className={className}>
      <select className={control} defaultValue="" {...props}>
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function TextAreaField({ label, hint, className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }) {
  return (
    <Wrap label={label} hint={hint} className={className}>
      <textarea className={`${control} min-h-24 resize-y`} {...props} />
    </Wrap>
  );
}
