"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { MAX_CART_PRODUCTS, MAX_CART_QUANTITY } from "@/lib/storefront";
import { addItem, type CartItem } from "@/store/slice/cartSlice";
import type { RootState } from "@/store/store";

export default function AddToCart({ product, inStock }: {
  product: Omit<CartItem, "quantity">;
  inStock: boolean;
}) {
  const [requestedQuantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  const existing = items.find((item) => item.id === product.id);
  const canAddProduct = existing !== undefined || items.length < MAX_CART_PRODUCTS;
  const remaining = canAddProduct ? MAX_CART_QUANTITY - (existing?.quantity ?? 0) : 0;
  const limit = Math.max(1, remaining);
  const quantity = Math.min(requestedQuantity, limit);

  return (
    <form className="mt-4 flex gap-3" onSubmit={(event) => {
      event.preventDefault();
      if (inStock && remaining > 0) dispatch(addItem({ ...product, quantity }));
    }}>
      <label className="flex items-center gap-2 text-sm">
        Quantity
        <input
          type="number"
          value={quantity}
          min={1}
          max={limit}
          step={1}
          inputMode="numeric"
          disabled={!inStock || remaining <= 0}
          onChange={(event) => {
            const value = event.currentTarget.valueAsNumber;
            setQuantity(Number.isFinite(value) ? Math.min(limit, Math.max(1, Math.floor(value))) : 1);
          }}
          className="w-14 rounded border px-2 py-2"
        />
      </label>
      <Button type="submit" disabled={!inStock || remaining <= 0}>
        {!inStock ? "Out of stock" : remaining <= 0 ? "Cart limit reached" : "Add to bag"}
      </Button>
    </form>
  );
}
