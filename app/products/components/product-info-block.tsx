import type { Product } from "@prisma/client";
import { formatPrice } from "@/lib/storefront";
import AddToCart from "./add-to-cart";

export default function ProductInfo({ product }: { product: Product }) {
  const sections = [
    ["Details", product.details],
    ["Key Ingredients", product.keyIngredients],
    ["Clinical Studies", product.clinicalStudies],
    ["How to Use", product.howToUse],
    ["Full Ingredients", product.fullIngredients],
    ["Sustainable Packaging", product.sustainablePackaging],
  ] as const;

  return (
    <div className="text-primary">
      <div className="flex items-start justify-between gap-3">
        <h1 className="text-3xl">{product.title}</h1>
        <span className="shrink-0 text-xs">{product.inStock ? "In stock" : "Out of stock"}</span>
      </div>
      <p className="my-4">{formatPrice(product.price)}</p>
      <ul className="flex flex-wrap gap-1">
        {product.benefits.map((benefit, index) => (
          <li key={index} className="bg-super-lightblue px-2 py-0.5 text-xs uppercase text-primary-blue">{benefit}</li>
        ))}
      </ul>
      {product.skinTypes.length > 0 && <p className="mt-4 text-sm">Skin types: {product.skinTypes.join(", ")}</p>}
      <p className="my-4 max-w-lg text-sm">{product.description}</p>
      <AddToCart
        product={{ id: product.id, title: product.title, price: product.price, images: product.images.filter(Boolean).slice(0, 1) }}
        inStock={product.inStock && product.price > 0}
      />
      <div className="mt-8 divide-y border-y">
        {sections.map(([label, content]) => content && (
          <details key={label} name="product-details" className="py-3">
            <summary className="cursor-pointer font-medium">{label}</summary>
            <p className="mt-2 text-sm leading-relaxed">{content}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
