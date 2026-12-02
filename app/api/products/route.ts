import { getProducts } from "@/lib/catalog";
import { parseCatalogSort } from "@/lib/storefront";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    return Response.json(await getProducts(parseCatalogSort(request.nextUrl.searchParams.get("sort"))));
  } catch (error) {
    console.error("Products query failed", error);
    return Response.json({ error: "Unable to load products" }, { status: 500 });
  }
}
