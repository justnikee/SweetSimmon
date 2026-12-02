import { connection } from "next/server";
import { getCatalogCards } from "@/lib/catalog";
import ProductsSlider from "./ProductsSlider";

export default async function Products({ heading, subheading, collection = "all" }: {
  heading: string;
  subheading: string;
  collection?: string;
}) {
  await connection();

  const products = await getCatalogCards("new", collection, 8).catch((error: unknown) => {
    console.error("Homepage products unavailable", error);
    return null;
  });
  if (!products?.length) return null;

  return (
    <section className="flex justify-center py-14">
      <div className="w-full max-w-[1440px] px-2">
        <div className="mb-8">
          <h2 className="mb-2 text-4xl leading-10 text-primary">{heading}</h2>
          <p className="text-sm leading-4.5">{subheading}</p>
        </div>
        <ProductsSlider products={products} id={"featured-products-" + collection} />
      </div>
    </section>
  );
}
