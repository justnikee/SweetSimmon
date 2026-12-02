import { getProducts } from "@/lib/catalog";
import { parseCatalogSort } from "@/lib/storefront";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    return Response.json(await getProducts(parseCatalogSort(request.nextUrl.searchParams.get("sort")), slug));
  } catch (error) {
    console.error("Collection products query failed", error);
    return Response.json({ error: "Unable to load collection products" }, { status: 500 });
  }
}
