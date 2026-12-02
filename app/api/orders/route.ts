import { getVerifiedUser } from "@/lib/auth";
import { listOrders, orderQuerySchema } from "@/lib/orders";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const user = await getVerifiedUser();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = request.nextUrl;
    const query = orderQuerySchema.safeParse({
      page: searchParams.get("page") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
      status: searchParams.get("status") || undefined,
    });
    if (!query.success) {
      return Response.json({ error: "Invalid order filters" }, { status: 400 });
    }

    return Response.json(await listOrders(user.id, query.data));
  } catch (error) {
    console.error("Orders query failed", error);
    return Response.json({ error: "Unable to load orders" }, { status: 500 });
  }
}
