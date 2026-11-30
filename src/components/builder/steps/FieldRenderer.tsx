"use client";

import type {
  BuilderField,
  ColorOption,
  PaletteOption,
  ScentOption,
  OccasionOption,
  DesignStyleOption,
  FontOption,
  SelectOption,
  FieldValue,
  QuantityTier,
} from "@/lib/builder/types";
import { PaletteSelector }    from "../fields/PaletteSelector";
import { SwatchPicker }       from "../fields/SwatchPicker";
import { ScentLibrary }       from "../fields/ScentLibrary";
import { OccasionPicker }     from "../fields/OccasionPicker";
import { DesignStylePicker }  from "../fields/DesignStylePicker";
import { FontPicker }         from "../fields/FontPicker";
import { TextField }          from "../fields/TextField";
import { QuantityStepper }    from "../fields/QuantityStepper";
import { GenericSelect }      from "../fields/GenericSelect";

interface Props {
  field: BuilderField;
  value: FieldValue;
  error?: string;
  minQuantity: number;
  pricingTiers: QuantityTier[];
  onChange: (value: FieldValue) => void;
  onBlur: () => void;
}

export function FieldRenderer({
  field, value, error, minQuantity, pricingTiers, onChange, onBlur,
}: Props) {
  const strValue = typeof value === "string" ? value : value == null ? "" : String(value);

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <div className="space-y-1">
          <label className="font-serif text-base text-[var(--color-text-primary)]">
            {field.label}
            {field.required && <span className="text-[var(--color-accent-gold-text)] ml-1">*</span>}
          </label>
          {field.description && (
            <p className="text-[12px] text-[var(--color-text-secondary)] leading-snug">{field.description}</p>
          )}
        </div>
      </div>

      <div>{renderControl(field, value, strValue, minQuantity, pricingTiers, onChange, onBlur)}</div>

      {error && field.type !== "text" && field.type !== "monogram" && field.type !== "message" && field.type !== "card_text" && (
        <p className="text-xs text-[var(--color-status-error)]">{error}</p>
      )}
    </div>
  );
}

function renderControl(
  field: BuilderField,
  value: FieldValue,
  strValue: string,
  minQuantity: number,
  pricingTiers: QuantityTier[],
  onChange: (v: FieldValue) => void,
  onBlur: () => void,
) {
  switch (field.type) {
    case "palette":
      return (
        <PaletteSelector
          options={(field.options ?? []) as PaletteOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "swatch":
      return (
        <SwatchPicker
          options={(field.options ?? []) as ColorOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "scent":
      return (
        <ScentLibrary
          options={(field.options ?? []) as ScentOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "occasion":
      return (
        <OccasionPicker
          options={(field.options ?? []) as OccasionOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "design_style":
      return (
        <DesignStylePicker
          options={(field.options ?? []) as DesignStyleOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "font":
      return (
        <FontPicker
          options={(field.options ?? []) as FontOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "monogram":
      return (
        <TextField
          value={strValue}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={field.placeholder}
          maxLength={field.validation?.maxLength}
          helper={field.helper}
          monogram
        />
      );
    case "text":
      return (
        <TextField
          value={strValue}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={field.placeholder}
          maxLength={field.validation?.maxLength}
          helper={field.helper}
        />
      );
    case "card_text":
    case "message":
      return (
        <TextField
          value={strValue}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={field.placeholder}
          maxLength={field.validation?.maxLength}
          helper={field.helper}
          textarea
        />
      );
    case "quantity":
      return (
        <QuantityStepper
          value={typeof value === "number" ? value : parseInt(strValue || `${minQuantity}`, 10)}
          onChange={(v) => onChange(v)}
          minQuantity={minQuantity}
          tiers={pricingTiers}
        />
      );
    case "select":
      return (
        <GenericSelect
          options={(field.options ?? []) as SelectOption[]}
          value={strValue}
          onChange={onChange}
        />
      );
    case "photo":
      return (
        <p className="text-[12px] text-[var(--color-text-tertiary)] italic">
          Photo upload coming soon — for now, please attach via the inquiry form.
        </p>
      );
    default:
      return null;
  }
}
