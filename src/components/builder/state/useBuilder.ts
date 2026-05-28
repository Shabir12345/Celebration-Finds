"use client";

import { useCallback, useMemo, useReducer } from "react";
import type {
  BuilderField,
  BuilderValues,
  FieldValue,
  ResolvedSchema,
} from "@/lib/builder/types";

type Status = "editing" | "review" | "submitting" | "success";

interface State {
  status: Status;
  stepIndex: number;
  values: BuilderValues;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

type Action =
  | { type: "SET_VALUE"; key: string; value: FieldValue }
  | { type: "SET_ERROR"; key: string; message: string }
  | { type: "TOUCH"; key: string }
  | { type: "GOTO"; index: number }
  | { type: "REVIEW" }
  | { type: "STATUS"; status: Status }
  | { type: "RESET"; defaults: BuilderValues };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_VALUE":
      return {
        ...state,
        values: { ...state.values, [action.key]: action.value },
        errors: { ...state.errors, [action.key]: "" },
      };
    case "SET_ERROR":
      return { ...state, errors: { ...state.errors, [action.key]: action.message } };
    case "TOUCH":
      return { ...state, touched: { ...state.touched, [action.key]: true } };
    case "GOTO":
      return { ...state, stepIndex: action.index, status: "editing" };
    case "REVIEW":
      return { ...state, status: "review" };
    case "STATUS":
      return { ...state, status: action.status };
    case "RESET":
      return {
        status: "editing",
        stepIndex: 0,
        values: action.defaults,
        errors: {},
        touched: {},
      };
    default:
      return state;
  }
}

function isFieldVisible(field: BuilderField, values: BuilderValues): boolean {
  if (!field.showWhen) return true;
  return values[field.showWhen.key] === field.showWhen.equals;
}

function validateField(field: BuilderField, value: FieldValue): string | null {
  const empty =
    value === null || value === undefined ||
    (typeof value === "string" && value.trim() === "");

  if (field.required && empty) {
    switch (field.type) {
      case "palette":      return "Please pick a palette.";
      case "swatch":       return "Please pick a colour.";
      case "scent":        return "Please pick a scent.";
      case "occasion":     return "Please pick an occasion.";
      case "design_style": return "Please pick a design style.";
      case "font":         return "Please pick a font.";
      case "monogram":     return "Please add your monogram.";
      case "quantity":     return "Please pick a quantity.";
      case "photo":        return "Please upload a photo.";
      default:             return "Please fill in this field.";
    }
  }

  if (field.type === "text" || field.type === "monogram" || field.type === "card_text" || field.type === "message") {
    if (typeof value === "string") {
      const { minLength, maxLength, pattern, patternMessage } = field.validation ?? {};
      if (minLength && value.trim().length < minLength) return `At least ${minLength} characters.`;
      if (maxLength && value.length > maxLength)        return `Keep it under ${maxLength} characters.`;
      if (pattern && value && !new RegExp(pattern).test(value)) return patternMessage ?? "Check the format.";
    }
  }

  return null;
}

export function useBuilder(schema: ResolvedSchema) {
  const defaultValues = useMemo<BuilderValues>(() => {
    const out: BuilderValues = { quantity: schema.minQuantity };
    schema.steps.forEach((step) =>
      step.fields.forEach((f) => {
        if (f.defaultValue !== undefined) out[f.key] = f.defaultValue;
      }),
    );
    return out;
  }, [schema]);

  const [state, dispatch] = useReducer(reducer, {
    status: "editing",
    stepIndex: 0,
    values: defaultValues,
    errors: {},
    touched: {},
  });

  // Steps with hidden fields filtered, then steps with no remaining fields dropped.
  const visibleSteps = useMemo(
    () =>
      schema.steps
        .map((s) => ({ ...s, fields: s.fields.filter((f) => isFieldVisible(f, state.values)) }))
        .filter((s) => s.fields.length > 0),
    [schema.steps, state.values],
  );

  const allFields = useMemo(() => visibleSteps.flatMap((s) => s.fields), [visibleSteps]);

  const currentStep = visibleSteps[state.stepIndex] ?? null;
  const isLastStep  = state.stepIndex === visibleSteps.length - 1;

  const setValue = useCallback((key: string, value: FieldValue) => {
    dispatch({ type: "SET_VALUE", key, value });
  }, []);

  const touch = useCallback((key: string) => dispatch({ type: "TOUCH", key }), []);

  const validateCurrent = useCallback((): boolean => {
    if (!currentStep) return true;
    let ok = true;
    currentStep.fields.forEach((field) => {
      dispatch({ type: "TOUCH", key: field.key });
      const error = validateField(field, state.values[field.key] ?? null);
      if (error) {
        dispatch({ type: "SET_ERROR", key: field.key, message: error });
        ok = false;
      }
    });
    return ok;
  }, [currentStep, state.values]);

  const goNext = useCallback(() => {
    if (!validateCurrent()) return false;
    if (isLastStep) dispatch({ type: "REVIEW" });
    else dispatch({ type: "GOTO", index: state.stepIndex + 1 });
    return true;
  }, [validateCurrent, isLastStep, state.stepIndex]);

  const goBack = useCallback(() => {
    if (state.status === "review") {
      dispatch({ type: "GOTO", index: visibleSteps.length - 1 });
    } else if (state.stepIndex > 0) {
      dispatch({ type: "GOTO", index: state.stepIndex - 1 });
    }
  }, [state.status, state.stepIndex, visibleSteps.length]);

  const goTo = useCallback((index: number) => {
    dispatch({ type: "GOTO", index });
  }, []);

  const setStatus = useCallback((status: Status) => dispatch({ type: "STATUS", status }), []);
  const reset     = useCallback(() => dispatch({ type: "RESET", defaults: defaultValues }), [defaultValues]);

  return {
    status: state.status,
    stepIndex: state.stepIndex,
    values: state.values,
    errors: state.errors,
    touched: state.touched,
    visibleSteps,
    allFields,
    currentStep,
    isLastStep,
    isReview: state.status === "review",
    isSubmitting: state.status === "submitting",
    isSuccess: state.status === "success",
    setValue,
    touch,
    goNext,
    goBack,
    goTo,
    setStatus,
    reset,
  };
}
