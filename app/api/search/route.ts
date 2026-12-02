import { searchProducts } from "@/lib/catalog";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("query") ?? "").trim();
  if (!query || query.length > 100) {
    return Response.json({ success: false, message: "Enter a search of 1–100 characters" }, { status: 400 });
  }

  try {
    return Response.json(
      { success: true, data: await searchProducts(query) },
      { headers: { "Cache-Control": "public, max-age=30, s-maxage=60" } },
    );
  } catch (error) {
    console.error("Product search failed", error);
    return Response.json({ success: false, message: "Search is temporarily unavailable" }, { status: 500 });
  }
}
