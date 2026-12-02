import type { Product } from "@prisma/client";
import ProductImages from "./product-img-block";
import ProductInfo from "./product-info-block";

export default function ProductComponent({ product }: { product: Product }) {
  return (
    <div className="grid gap-6 bg-white lg:grid-cols-2">
      <ProductImages tags={product.tags} images={product.images} title={product.title} />
      <ProductInfo product={product} />
    </div>
  );
}
