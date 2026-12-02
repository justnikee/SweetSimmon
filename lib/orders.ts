import { prisma } from "@/lib/prisma";
import { z } from "zod";

export const orderQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  status: z.string().trim().min(1).max(40).optional(),
});

export async function listOrders(profileId: string, { page, limit, status }: z.infer<typeof orderQuerySchema>) {
  const where = { profile_id: profileId, ...(status ? { status } : {}) };
  const skip = (page - 1) * limit;
  const [orders, totalCount] = await prisma.$transaction([
    prisma.orders.findMany({
      where,
      include: { order_items: true },
      orderBy: [{ created_at: "desc" }, { id: "desc" }],
      skip,
      take: limit,
    }),
    prisma.orders.count({ where }),
  ], { isolationLevel: "RepeatableRead" });

  return { orders, totalCount, page, hasMore: totalCount > skip + limit, totalPage: Math.ceil(totalCount / limit) };
}

export async function listOrderSummaries(profileId: string, page: number, limit: number) {
  const orders = await prisma.orders.findMany({
    where: { profile_id: profileId },
    select: { id: true, status: true, created_at: true, total_amount: true, currency: true },
    orderBy: [{ created_at: "desc" }, { id: "desc" }],
    skip: (page - 1) * limit,
    take: limit + 1,
  });

  return { orders: orders.slice(0, limit), hasMore: orders.length > limit };
}

export function getOrder(profileId: string, orderId: string) {
  return prisma.orders.findFirst({
    where: { id: orderId, profile_id: profileId },
    include: { order_items: { orderBy: [{ created_at: "asc" }, { id: "asc" }] } },
  });
}

const orderDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const amountFormatters = new Map<string, { formatter: Intl.NumberFormat; fractionDigits: number }>();

export function formatOrderDate(date: Date) {
  return orderDate.format(date);
}

export function formatOrderAmount(amount: number, currency: string) {
  let format = amountFormatters.get(currency);
  if (!format) {
    const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency });
    format = { formatter, fractionDigits: formatter.resolvedOptions().maximumFractionDigits ?? 2 };
    amountFormatters.set(currency, format);
  }
  return format.formatter.format(amount / 10 ** format.fractionDigits);
}
