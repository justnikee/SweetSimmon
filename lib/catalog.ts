import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CatalogSort } from "@/lib/storefront";

const cardFields = {
  id: true,
  title: true,
  slug: true,
  price: true,
  images: true,
  tags: true,
} satisfies Prisma.ProductSelect;

type CardRow = Prisma.ProductGetPayload<{ select: typeof cardFields }>;
export type CatalogCard = Omit<CardRow, "slug"> & { slug: string };

const sortOrder = {
  new: { createdAt: "desc" },
  price_low: { price: "asc" },
  price_high: { price: "desc" },
} satisfies Record<CatalogSort, Prisma.ProductOrderByWithRelationInput>;

function productsInCollection(slug: string): Prisma.ProductWhereInput {
  if (slug === "all") return {};
  if (slug === "bestsellers") {
    return {
      OR: [
        { Category: { slug } },
        { tags: { hasSome: ["BESTSELLER", "Bestseller", "bestseller"] } },
      ],
    };
  }
  return { Category: { slug } };
}

function toCards(rows: CardRow[]): CatalogCard[] {
  return rows.flatMap(({ slug, ...product }) => slug ? [{ ...product, slug }] : []);
}

export function getProducts(sort: CatalogSort, collection = "all") {
  return prisma.product.findMany({
    where: productsInCollection(collection),
    orderBy: [sortOrder[sort], { id: "desc" }],
  });
}

export const getCatalogCards = unstable_cache(
  async (sort: CatalogSort, collection: string, limit?: number) => {
    const rows = await prisma.product.findMany({
      where: { ...productsInCollection(collection), slug: { not: null } },
      orderBy: [sortOrder[sort], { id: "desc" }],
      select: cardFields,
      take: limit,
    });
    return toCards(rows);
  },
  ["catalog-cards"],
  { revalidate: 300 }
);

export const getCollections = unstable_cache(
  () => prisma.category.findMany({ orderBy: { id: "asc" } }),
  ["catalog-collections"],
  { revalidate: 300 }
);

export const getProduct = cache((slug: string) => prisma.product.findUnique({ where: { slug } }));

export async function searchProducts(term: string) {
  const rows = await prisma.product.findMany({
    where: {
      slug: { not: null },
      title: { contains: term.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" },
    },
    select: cardFields,
    orderBy: [{ title: "asc" }, { id: "asc" }],
    take: 12,
  });

  return toCards(rows);
}
