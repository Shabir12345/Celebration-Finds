"use client";

import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  maxLength?: number;
  helper?: string;
  error?: string;
  monogram?: boolean;
  textarea?: boolean;
}

export function TextField({
  value, onChange, onBlur, placeholder, maxLength, helper, error, monogram, textarea,
}: Props) {
  const hasError = Boolean(error);
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className="space-y-2">
      <Tag
        type={textarea ? undefined : "text"}
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={textarea ? 3 : undefined}
        className={cn(
          "w-full px-4 py-3 border rounded-md bg-white text-[var(--color-text-primary)] outline-none luxury-transition",
          "focus:border-[var(--color-accent-emerald)] focus:ring-1 focus:ring-[var(--color-accent-emerald)]/30",
          "placeholder:text-[var(--color-text-tertiary)]",
          monogram && "font-serif text-2xl uppercase tracking-[0.2em] text-center",
          hasError ? "border-[var(--color-status-error)]" : "border-[var(--color-border-subtle)]",
          textarea && "resize-none",
        )}
      />
      <div className="flex items-start justify-between gap-3 text-[11px] min-h-[14px]">
        <span className={cn(hasError ? "text-[var(--color-status-error)]" : "text-[var(--color-text-tertiary)]")}>
          {hasError ? error : helper}
        </span>
        {maxLength != null && (
          <span className="text-[var(--color-text-tertiary)] tabular-nums">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
