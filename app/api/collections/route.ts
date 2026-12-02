import { getCollections } from "@/lib/catalog";

export async function GET() {
  try {
    return Response.json(await getCollections());
  } catch (error) {
    console.error("Collections query failed", error);
    return Response.json({ error: "Unable to load collections" }, { status: 500 });
  }
}
