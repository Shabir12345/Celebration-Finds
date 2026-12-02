"use server";

import { getStripe } from "@/lib/stripe";
import { CartItem } from "@/hooks/useCart";
import { describeForStripe } from "@/lib/builder/cart";
import { headers } from "next/headers";
import { client } from "@/lib/sanity";
import { resolveSchema } from "@/lib/builder/resolveSchema";
import { computePrice, resolveAddons } from "@/lib/builder/pricing";
import { getPreset } from "@/lib/builder/presets";
import type { BuilderValues, ProductType } from "@/lib/builder/types";
import { PERFUME_QUOTE_FROM } from "@/lib/perfume-pricing";

type PricedProduct = { basePrice?: number; minQuantity?: number; pricingTiers?: { minQty: number; discountPct: number }[] } | null;

async function loadProduct(productId: string): Promise<PricedProduct> {
  if (!productId || productId.includes(" ")) return null;
  try {
    return await client.fetch(
      `*[_type == "product" && _id == $id][0]{ "basePrice": priceBase, minQuantity, "pricingTiers": pricingTiers[]{ minQty, discountPct } }`,
      { id: productId },
    );
  } catch {
    return null;
  }
}

/**
 * Price a cart line on the server. The browser's price is never trusted: it is
 * recomputed from the CMS product (or the preset) plus the selected add-ons.
 */
async function priceLine(item: CartItem) {
  const productType = (item.customizations?.productType as ProductType | undefined) ?? "perfume_roller";
  const product = await loadProduct(item.productId);
  const schema = resolveSchema({
    productType,
    basePrice: product?.basePrice ?? undefined,
    minQuantity: product?.minQuantity ?? undefined,
    pricingTiers: product?.pricingTiers ?? undefined,
  });
  const quantity = Math.max(schema.minQuantity, Math.floor(Number(item.quantity) || 0));
  if (productType === "perfume_roller" && quantity >= PERFUME_QUOTE_FROM) {
    throw new Error(`Orders of ${PERFUME_QUOTE_FROM}+ perfume favors get a custom quote. Please use the order form at /order and we'll send it with your proof.`);
  }
  const fields = getPreset(productType).steps.flatMap((s) => s.fields);
  const addons = resolveAddons(fields, (item.customizations ?? {}) as BuilderValues, quantity);
  const price = computePrice(schema.basePrice, quantity, schema.pricingTiers, addons);
  return { quantity, unitAmount: Math.round((price.total / price.quantity) * 100) };
}

export async function createCheckoutSession(items: CartItem[]) {
  try {
    const origin = (await headers()).get("origin");

    if (!items || items.length === 0) {
      throw new Error("Cart is empty");
    }

    const line_items = await Promise.all(
      items.map(async (item) => {
        const description = describeForStripe(item.customizations) || "Custom favor";
        const { quantity, unitAmount } = await priceLine(item);
        return {
          price_data: {
            currency: "cad",
            product_data: {
              name: item.productName,
              images: item.image && item.image.startsWith("https://") ? [item.image] : undefined,
              // Stripe caps product descriptions at 500 chars
              description: description.slice(0, 500),
              metadata: {
                productId: item.productId,
                customizations: JSON.stringify(item.customizations).slice(0, 500),
              },
            },
            unit_amount: unitAmount,
          },
          quantity,
        };
      }),
    );

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop`,
      shipping_address_collection: {
        allowed_countries: ["CA", "US"],
      },
      phone_number_collection: { enabled: true },
      metadata: {
        orderType: "custom_gift",
      },
    });

    return { url: session.url };
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    throw new Error(error.message || "Failed to create checkout session");
  }
}
