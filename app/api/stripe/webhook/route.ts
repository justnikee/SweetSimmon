import type Stripe from "stripe";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";

type OrderStatus = "pending" | "completed" | "failed";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "Webhook is unavailable" }, { status: 503 });
  if (!signature) return Response.json({ error: "Missing Stripe signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), signature, secret);
  } catch {
    return Response.json({ error: "Invalid Stripe webhook" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        await recordOrder(session, session.payment_status === "paid" ? "completed" : "pending");
        break;
      }
      case "checkout.session.async_payment_succeeded":
        await recordOrder(event.data.object, "completed");
        break;
      case "checkout.session.async_payment_failed":
        await recordOrder(event.data.object, "failed");
        break;
    }

    return Response.json({ received: true });
  } catch (error) {
    console.error("Stripe order processing failed", { eventId: event.id, error });
    return Response.json({ error: "Order processing failed" }, { status: 500 });
  }
}

async function recordOrder(session: Stripe.Checkout.Session, status: OrderStatus) {
  const where = { session_id: session.id };
  const existing = await prisma.orders.findUnique({ where, select: { id: true } });

  if (!existing) {
    const profileId = session.client_reference_id;
    if (session.metadata?.storefront !== "sweetsimmon" || !profileId) return;
    if (session.amount_total === null || !session.currency) {
      throw new Error("Stripe session is missing order totals");
    }

    const items = await getStripe().checkout.sessions
      .listLineItems(session.id, { expand: ["data.price.product"] })
      .autoPagingToArray({ limit: 100 });

    try {
      await prisma.orders.create({
        data: {
          ...where,
          profile_id: profileId,
          customer_email: session.customer_details?.email ?? session.customer_email,
          total_amount: session.amount_total,
          currency: session.currency,
          status,
          order_items: {
            create: items.map((item) => {
              const product = item.price?.product;
              const name = product && typeof product !== "string" && !product.deleted
                ? product.name
                : item.description;
              return {
                product_id: typeof product === "string" ? product : product?.id,
                product_name: name ?? "Product",
                quantity: item.quantity ?? 1,
                price_per_unit: item.price?.unit_amount ?? 0,
                total_price: item.amount_total,
              };
            }),
          },
        },
      });
      return;
    } catch (error) {
      // Another delivery can win the race to insert the same checkout session.
      if (!(error instanceof Prisma.PrismaClientKnownRequestError) ||
        error.code !== "P2002" ||
        !await prisma.orders.findUnique({ where, select: { id: true } })) {
        throw error;
      }
    }
  }

  if (status === "pending") return;

  await prisma.orders.updateMany({
    where: { ...where, status: { in: status === "completed" ? ["pending", "failed"] : ["pending"] } },
    data: { status },
  });
}
