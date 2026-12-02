"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Check, Sparkles, Camera } from "lucide-react";
import Image from "next/image";
import type { ResolvedSchema } from "@/lib/builder/types";
import { computePrice, resolveAddons } from "@/lib/builder/pricing";
import { useBuilder }   from "./state/useBuilder";
import { useCart }      from "@/hooks/useCart";
import { ProductPreview } from "./preview/ProductPreview";
import { FieldRenderer }  from "./steps/FieldRenderer";
import { Summary }        from "./Summary";
import { PriceCard }      from "./PriceCard";
import { cn } from "@/lib/utils";

interface Props {
  schema: ResolvedSchema;
  productImage?: string;
  /** When true, hides the desktop product preview pane (useful inside narrow embeds) */
  hidePreview?: boolean;
}

type PreviewTab = "animated" | "photo";

export function AdaptiveBuilder({ schema, productImage, hidePreview }: Props) {
  const builder = useBuilder(schema);
  const { addItem, setIsOpen } = useCart();
  const [previewTab, setPreviewTab] = useState<PreviewTab>("animated");

  const allFields = useMemo(
    () => schema.steps.flatMap((s) => s.fields),
    [schema.steps],
  );

  const quantity = useMemo(() => {
    const q = Number(builder.values.quantity ?? schema.minQuantity);
    return Number.isFinite(q) && q >= schema.minQuantity ? q : schema.minQuantity;
  }, [builder.values.quantity, schema.minQuantity]);

  const addons = useMemo(
    () => resolveAddons(allFields, builder.values, quantity),
    [allFields, builder.values, quantity],
  );

  const price = useMemo(
    () => computePrice(schema.basePrice, quantity, schema.pricingTiers, addons),
    [schema.basePrice, schema.pricingTiers, quantity, addons],
  );

  const handleAddToBag = () => {
    builder.setStatus("submitting");
    // GA4: wizard completion
    if (typeof window !== "undefined" && (window as any).gtag) {
      // add_to_cart, not purchase: a purchase event here inflated conversions in GA4 / Google Ads.
      (window as any).gtag("event", "add_to_cart", { currency: "CAD", value: price.total, items: [{ item_name: schema.productName, quantity: price.quantity }] });
    }
    addItem({
      productId:   schema.productId ?? schema.productType,
      productName: schema.productName,
      // Per-piece price including add-ons (e.g. vinyl lettering). The server recomputes it at checkout.
      price:       Math.round((price.total / price.quantity) * 100) / 100,
      quantity:    price.quantity,
      image:       productImage ?? "",
      customizations: { ...builder.values, productType: schema.productType },
    });
    builder.setStatus("success");
    setTimeout(() => {
      setIsOpen(true);
      builder.reset();
    }, 1200);
  };

  const stepCount = builder.visibleSteps.length;
  const hasProductImage = !!productImage;

  const previewPanel = (
    <div className="flex flex-col gap-3">
      {/* Tab toggle — only shown when a real product image exists */}
      {hasProductImage && (
        <div className="flex p-1 bg-[var(--color-bg-secondary,#F7F5F1)] rounded-lg border border-[var(--color-border-subtle)]">
          <button
            type="button"
            onClick={() => setPreviewTab("animated")}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-bold uppercase tracking-widest luxury-transition",
              previewTab === "animated"
                ? "bg-white text-[var(--color-text-primary)] shadow-sm"
                : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]",
            )}
          >
            <Sparkles className="w-3 h-3" />
            <span>Live Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewTab("photo")}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-bold uppercase tracking-widest luxury-transition",
              previewTab === "photo"
                ? "bg-white text-[var(--color-text-primary)] shadow-sm"
                : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]",
            )}
          >
            <Camera className="w-3 h-3" />
            <span>Product Photo</span>
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {previewTab === "photo" && productImage ? (
          <motion.div
            key="photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden"
          >
            <Image
              src={productImage}
              alt={schema.productName}
              fill
              className="object-cover"
              sizes="420px"
            />
          </motion.div>
        ) : (
          <motion.div
            key="animated"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProductPreview productType={schema.productType} values={builder.values} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-8 items-start">
      {/* ─── Form pane ───────────────────────────────────────────────────────── */}
      <div className="bg-white border border-[var(--color-border-subtle)] rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 md:p-10">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {builder.visibleSteps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => builder.goTo(idx)}
                aria-label={`Go to ${step.title}`}
                className={cn(
                  "h-[3px] flex-grow rounded-full luxury-transition",
                  idx < builder.stepIndex
                    ? "bg-[var(--color-accent-emerald)]"
                    : idx === builder.stepIndex && !builder.isReview
                      ? "bg-[var(--color-accent-emerald)]/60"
                      : "bg-[var(--color-border-subtle)]",
                )}
              />
            ))}
          </div>

          {/* Step body / review */}
          <AnimatePresence mode="wait">
            {builder.isReview || builder.isSuccess ? (
              <motion.div
                key="review"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <Summary
                  schema={schema}
                  values={builder.values}
                  onEditField={(idx) => builder.goTo(idx)}
                  isSuccess={builder.isSuccess}
                />
              </motion.div>
            ) : builder.currentStep ? (
              <motion.div
                key={builder.currentStep.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-8"
              >
                <header className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-text-tertiary)]">
                    Step {builder.stepIndex + 1} of {stepCount}
                  </p>
                  <h2 className="font-serif text-3xl text-[var(--color-text-primary)] tracking-tight">
                    {builder.currentStep.title}
                  </h2>
                  {builder.currentStep.description && (
                    <p className="text-sm text-[var(--color-text-secondary)] max-w-prose">
                      {builder.currentStep.description}
                    </p>
                  )}
                </header>

                <div className="space-y-8">
                  {builder.currentStep.fields.map((field) => (
                    <FieldRenderer
                      key={field.key}
                      field={field}
                      value={builder.values[field.key] ?? null}
                      error={builder.touched[field.key] ? builder.errors[field.key] : undefined}
                      minQuantity={schema.minQuantity}
                      pricingTiers={schema.pricingTiers}
                      onChange={(v) => builder.setValue(field.key, v)}
                      onBlur={() => builder.touch(field.key)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Mobile: live preview between fields and nav */}
          {!hidePreview && (
            <div className="lg:hidden mt-8">
              {previewPanel}
            </div>
          )}

          {/* Nav row */}
          {!builder.isSuccess && (
            <div className="mt-10 pt-6 border-t border-[var(--color-border-subtle)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={builder.goBack}
                disabled={builder.stepIndex === 0 && !builder.isReview}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] luxury-transition disabled:opacity-0 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              {builder.isReview ? (
                <button
                  type="button"
                  onClick={handleAddToBag}
                  disabled={builder.isSubmitting}
                  className="flex items-center gap-2 px-7 py-3.5 bg-[var(--color-accent-emerald)] text-white text-xs font-bold uppercase tracking-widest rounded-md luxury-transition shadow-sm hover:brightness-110 disabled:opacity-60"
                >
                  <Check className="w-4 h-4" />
                  <span>Add to Bag · {price.quantity} pcs</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={builder.goNext}
                  className="flex items-center gap-2 px-7 py-3.5 bg-[var(--color-accent-emerald)] text-white text-xs font-bold uppercase tracking-widest rounded-md luxury-transition shadow-sm hover:brightness-110"
                >
                  <span>{builder.isLastStep ? "Review Order" : "Next"}</span>
                  {builder.isLastStep ? <Check className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ─── Preview / Price pane (desktop) ──────────────────────────────────── */}
      {!hidePreview && (
        <aside className="hidden lg:flex lg:sticky lg:top-24 flex-col gap-4">
          {previewPanel}
          <PriceCard
            productName={schema.productName}
            price={price}
          />
        </aside>
      )}

      {/* Mobile sticky price */}
      {!builder.isSuccess && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[var(--color-border-subtle)] shadow-[0_-6px_18px_rgba(28,42,58,0.08)] px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[var(--color-text-tertiary)]">Total</p>
            <p className="font-serif text-xl text-[var(--color-text-primary)]">${price.total.toFixed(2)}</p>
          </div>
          {builder.isReview ? (
            <button
              type="button"
              onClick={handleAddToBag}
              className="px-6 py-3 bg-[var(--color-accent-emerald)] text-white text-xs font-bold uppercase tracking-widest rounded-md"
            >
              Add to Bag
            </button>
          ) : (
            <button
              type="button"
              onClick={builder.goNext}
              className="px-6 py-3 bg-[var(--color-accent-emerald)] text-white text-xs font-bold uppercase tracking-widest rounded-md"
            >
              {builder.isLastStep ? "Review" : "Next"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
