import Stripe from "stripe";

// Created lazily on first use. Throwing at module load (the old behaviour) breaks
// the Vercel build whenever STRIPE_SECRET_KEY isn't set at build time.
let instance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!instance) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY is missing from environment variables.");
    }
    instance = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-02-25.clover",
      typescript: true,
    });
  }
  return instance;
}
