import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { getVerifiedUser } from "@/lib/auth";
import { formatOrderAmount, formatOrderDate, getOrder } from "@/lib/orders";

export default async function OrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  const user = await getVerifiedUser(false);
  if (!user) redirect("/account/login");

  const { orderId } = await params;
  if (!z.uuid().safeParse(orderId).success) notFound();

  const order = await getOrder(user.id, orderId);
  if (!order) notFound();

  return (
    <section className="container mx-auto max-w-3xl px-4 py-8">
      <Link className="text-sm underline" href="/account/orders">All Orders</Link>
      <h1 className="my-4 text-3xl font-bold">Order Details</h1>
      <p>{formatOrderDate(order.created_at)} · <span className="capitalize">{order.status}</span></p>
      <ul className="my-4 divide-y border-y">
        {order.order_items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 py-4">
            <span>{item.product_name} × {item.quantity}</span>
            <span>{formatOrderAmount(item.total_price, order.currency)}</span>
          </li>
        ))}
      </ul>
      <p className="text-right font-bold">Total {formatOrderAmount(order.total_amount, order.currency)}</p>
    </section>
  );
}
