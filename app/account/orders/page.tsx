import Link from "next/link";
import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/auth";
import { formatOrderAmount, formatOrderDate, listOrderSummaries, orderQuerySchema } from "@/lib/orders";

export default async function OrdersPage({ searchParams }: {
  searchParams: Promise<{ page?: string }>;
}) {
  const user = await getVerifiedUser(false);
  if (!user) redirect("/account/login");

  const { page: requestedPage } = await searchParams;
  const query = orderQuerySchema.safeParse({ page: requestedPage });
  if (!query.success) redirect("/account/orders");

  const { page, limit } = query.data;
  const { orders, hasMore } = await listOrderSummaries(user.id, page, limit);

  return (
    <section className="container mx-auto max-w-3xl px-4 py-8">
      <Link className="text-sm underline" href="/account">My Account</Link>
      <h1 className="my-4 text-3xl font-bold">Orders</h1>
      {orders.length === 0 && <p>{page === 1 ? "You haven’t placed any orders yet." : "There are no orders on this page."}</p>}
      <ul className="divide-y">
        {orders.map((order) => (
          <li key={order.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
            <Link className="underline" href={"/account/orders/" + order.id}>
              {formatOrderDate(order.created_at)}
            </Link>
            <span className="capitalize">{order.status}</span>
            <span>{formatOrderAmount(order.total_amount, order.currency)}</span>
          </li>
        ))}
      </ul>
      {(page > 1 || hasMore) && (
        <nav aria-label="Order pages" className="mt-6 flex gap-4">
          {page > 1 && <Link className="underline" href={"/account/orders?page=" + (page - 1)}>Previous</Link>}
          {hasMore && <Link className="underline" href={"/account/orders?page=" + (page + 1)}>Next</Link>}
        </nav>
      )}
    </section>
  );
}
