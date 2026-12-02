import { getProduct } from "@/lib/catalog";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const product = await getProduct(slug);
    if (!product) return Response.json({ error: "Product not found" }, { status: 404 });
    return Response.json({ product });
  } catch (error) {
    console.error("Product query failed", error);
    return Response.json({ error: "Unable to load product" }, { status: 500 });
  }
}
