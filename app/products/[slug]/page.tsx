import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/catalog";
import ProductComponent from "../components/product-component";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  return product ? { title: product.title, description: product.description.slice(0, 160) } : {};
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-20 sm:px-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/collections/all">Shop All</Link>
        <span aria-hidden="true">/</span>
        <span className="font-bold" aria-current="page">{product.title}</span>
      </nav>
      <ProductComponent product={product} />
    </div>
  );
}
