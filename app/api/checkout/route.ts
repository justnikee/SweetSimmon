import { getVerifiedUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { requestOrigin } from "@/lib/request-origin";
import { MAX_CART_PRODUCTS, MAX_CART_QUANTITY, STORE_CURRENCY } from "@/lib/storefront";
import { getStripe } from "@/lib/stripe";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const checkoutSchema = z.object({
  items: z.array(z.object({
    id: z.number().int().positive().max(2_147_483_647),
    quantity: z.number().int().min(1).max(MAX_CART_QUANTITY),
  })).min(1).max(MAX_CART_PRODUCTS),
});
const attemptSchema = z.uuid();

export async function POST(request: NextRequest) {
  const origin = requestOrigin(request);
  if (request.headers.get("origin") !== origin) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  }
  const attempt = attemptSchema.safeParse(request.headers.get("Idempotency-Key"));

  try {
    const user = await getVerifiedUser();
    if (!user?.email) {
      return NextResponse.json({ error: "Sign in to check out" }, { status: 401 });
    }

    const cart = checkoutSchema.safeParse(await request.json().catch(() => null));
    if (!cart.success) {
      return NextResponse.json({ error: "Your cart contains an invalid item or quantity" }, { status: 400 });
    }

    const quantities = new Map<number, number>();
    for (const { id, quantity } of cart.data.items) {
      const total = (quantities.get(id) ?? 0) + quantity;
      if (total > MAX_CART_QUANTITY) {
        return NextResponse.json({ error: "Your cart exceeds the quantity limit" }, { status: 400 });
      }
      quantities.set(id, total);
    }

    const products = await prisma.product.findMany({
      where: { id: { in: [...quantities.keys()] }, inStock: true, price: { gt: 0 } },
      select: { id: true, title: true, price: true },
      orderBy: { id: "asc" },
    });
    if (products.length !== quantities.size) {
      return NextResponse.json({ error: "One or more products are unavailable" }, { status: 409 });
    }

    const name = user.user_metadata.full_name;
    await prisma.profiles.upsert({
      where: { id: user.id },
      create: { id: user.id, email: user.email, full_name: typeof name === "string" ? name.slice(0, 150) : "" },
      update: { email: user.email },
    });

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: user.email,
      client_reference_id: user.id,
      metadata: { storefront: "sweetsimmon" },
      line_items: products.map((product) => ({
        price_data: {
          currency: STORE_CURRENCY,
          product_data: { name: product.title },
          unit_amount: product.price * 100,
        },
        quantity: quantities.get(product.id),
      })),
      billing_address_collection: "required",
      success_url: new URL("/account/orders", origin).href,
      cancel_url: new URL("/", origin).href,
    }, attempt.success ? { idempotencyKey: user.id + ":" + attempt.data } : undefined);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout session creation failed", error);
    return NextResponse.json({ error: "Checkout is temporarily unavailable" }, { status: 500 });
  }
}
