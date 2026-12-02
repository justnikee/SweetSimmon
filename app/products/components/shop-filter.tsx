import Link from "next/link";
import FilterButton from "./filter-button";
import FilterDrawer from "./filter-drawer";

type Category = { slug: string; name: string };

export default function ShopFilter({ collections, currentSlug }: {
  collections: Category[];
  currentSlug: string;
}) {
  const links = [{ slug: "all", name: "Shop All" }, ...collections];

  return (
    <div className="sticky top-[72px] z-[2] mb-5 flex items-center justify-between gap-4 border-y border-[#A3BFDB] bg-white px-4 py-4 lg:px-8">
      <nav aria-label="Product collections" className="flex gap-6 overflow-x-auto">
        {links.map(({ slug, name }) => (
          <Link
            key={slug}
            className="whitespace-nowrap text-sm text-primary aria-[current=page]:font-bold"
            aria-current={slug === currentSlug ? "page" : undefined}
            href={"/collections/" + slug}
          >
            {name}
          </Link>
        ))}
      </nav>
      <FilterButton />
      <FilterDrawer />
    </div>
  );
}
