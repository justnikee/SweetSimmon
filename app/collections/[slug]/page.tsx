import { notFound } from "next/navigation";
import { getCatalogCards, getCollections } from "@/lib/catalog";
import { parseCatalogSort } from "@/lib/storefront";
import CatalogCard from "@/app/components/catalog-card";
import ShopFilter from "@/app/products/components/shop-filter";
import ShopHeaderText from "../components/shop-header-text";

export default async function CollectionPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string | string[] }>;
}) {
  const [{ slug }, { sort }] = await Promise.all([params, searchParams]);
  const collections = await getCollections();
  const collection = slug === "all" ? undefined : collections.find((item) => item.slug === slug);
  if (slug !== "all" && !collection) notFound();

  const products = await getCatalogCards(parseCatalogSort(sort), slug);

  return (
    <div className="bg-white">
      <div className="container pt-10 !pb-5">
        <ShopHeaderText name={collection?.name} description={collection?.description} />
      </div>
      <ShopFilter collections={collections} currentSlug={slug} />
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-2 gap-y-8 px-4 pb-8 md:grid-cols-3 lg:grid-cols-4 lg:px-8">
          {products.map((product) => (
            <CatalogCard key={product.id} product={product} sizes="(max-width: 768px) 48vw, (max-width: 1024px) 32vw, 24vw" />
          ))}
        </div>
      ) : (
        <p className="mx-auto max-w-xl px-6 py-16 text-center">No products found in this collection.</p>
      )}
    </div>
  );
}
