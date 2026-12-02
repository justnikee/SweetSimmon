export const STORE_CURRENCY = "usd";
export const MAX_CART_QUANTITY = 25;
export const MAX_CART_PRODUCTS = 25;
export const CATALOG_SORT_OPTIONS = {
  new: "Newest",
  price_low: "Price: low to high",
  price_high: "Price: high to low",
} as const;
export type CatalogSort = keyof typeof CATALOG_SORT_OPTIONS;

export function parseCatalogSort(value: unknown): CatalogSort {
  if (value === "price_low" || value === "price_high") return value;
  return "new";
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: STORE_CURRENCY,
  minimumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return priceFormatter.format(amount);
}
