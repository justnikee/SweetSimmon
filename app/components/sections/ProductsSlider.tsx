import Card from "../catalog-card";
import ScrollControls from "../scroll-controls";
import type { CatalogCard } from "@/lib/catalog";

export default function ProductsSlider({ products, id }: { products: CatalogCard[]; id: string }) {
  return (
    <>
      <ul id={id} className="scrollbar-hide grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto py-4 sm:auto-cols-[calc(50%_-_0.5rem)] lg:auto-cols-[calc(25%_-_0.75rem)]">
        {products.map((product) => (
          <li key={product.id} className="snap-start">
            <Card product={product} sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 340px" />
          </li>
        ))}
      </ul>
      {products.length > 1 && (
        <ScrollControls
          target={id}
          label="products"
          className={"flex justify-end gap-2 " +
            (products.length <= 2 ? "sm:hidden" : products.length <= 4 ? "lg:hidden" : "")}
        />
      )}
    </>
  );
}
