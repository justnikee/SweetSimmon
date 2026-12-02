import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CatalogCard as Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/storefront";

const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function CatalogCard({ product, sizes }: { product: Product; sizes: string }) {
  const [primary, alternate] = product.images.filter(Boolean);
  const preview = alternate ? getImageProps({ src: alternate, alt: "", fill: true, sizes }).props : null;

  return (
    <Link className="group block" href={"/products/" + product.slug}>
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        {primary && <Image src={primary} alt="" fill sizes={sizes} className="object-cover" />}
        {preview && (
          <picture>
            <source media="(hover: hover) and (pointer: fine)" srcSet={preview.srcSet} sizes={preview.sizes} />
            {/* The hover source uses Next.js variants. Touch-only browsers get the inline fallback. */}
            <img
              src={transparentPixel}
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </picture>
        )}
        {product.tags[0] && (
          <span className="absolute top-2 left-2 bg-super-lightblue px-2 py-0.5 text-xs text-primary-blue">
            {product.tags[0]}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-2 px-2 py-3 text-sm font-bold text-primary">
        <h3>{product.title}</h3>
        <span>{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
