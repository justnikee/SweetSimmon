import { getCollections } from "@/lib/catalog";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const collections = await getCollections();
    return Response.json(collections.find((collection) => collection.slug === slug) ?? null);
  } catch (error) {
    console.error("Collection query failed", error);
    return Response.json({ error: "Unable to load collection" }, { status: 500 });
  }
}
