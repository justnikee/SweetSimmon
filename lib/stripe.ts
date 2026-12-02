import Stripe from "stripe";

let stripe: Stripe | undefined;

export function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) throw new Error("STRIPE_SECRET_KEY is required");

  return stripe ??= new Stripe(secret, { apiVersion: "2025-07-30.basil" });
}
