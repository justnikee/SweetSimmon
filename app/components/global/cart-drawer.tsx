"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { X, Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { formatPrice, MAX_CART_QUANTITY } from "@/lib/storefront";
import type { RootState } from "@/store/store";
import { removeItem, updateQuantity, closeCart, type CartItem } from "@/store/slice/cartSlice";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);
  const isOpen = useSelector((state: RootState) => state.cart.isOpen);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function close() {
    dispatch(closeCart());
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onCancel={close}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-lg bg-white text-primary shadow-xl backdrop:bg-black/35"
    >
      <div className="flex h-full flex-col p-6">
        <div className="flex items-center justify-between">
          <h2 id="cart-title" className="text-lg uppercase">Shopping Cart</h2>
          <button type="button" onClick={close} aria-label="Close cart" className="p-2">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto py-8">
          {items.length === 0 ? (
            <p>Your shopping cart is empty.</p>
          ) : (
            <ul className="divide-y">{items.map((item) => <CartLine key={item.id} item={item} />)}</ul>
          )}
        </div>
        <Checkout items={items} total={total} />
      </div>
    </dialog>
  );
}

function CartLine({ item }: { item: CartItem }) {
  const dispatch = useDispatch();

  return (
    <li className="flex gap-4 py-4">
      {item.images?.[0] && (
        <Image
          src={item.images[0]}
          height={135}
          width={96}
          alt=""
          className="h-[135px] w-24 object-cover"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-extrabold uppercase">{item.title}</h3>
          <button type="button" aria-label={"Remove " + item.title} onClick={() => dispatch(removeItem(item.id))}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm">{formatPrice(item.price * item.quantity)}</span>
          <div className="flex items-center gap-1 border">
            <button
              type="button"
              aria-label={"Decrease quantity of " + item.title}
              onClick={() => {
                if (item.quantity === 1) dispatch(removeItem(item.id));
                else dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
              }}
              className="p-2"
            ><Minus size={14} aria-hidden="true" /></button>
            <output aria-label={"Quantity of " + item.title} className="min-w-5 text-center text-sm">{item.quantity}</output>
            <button
              type="button"
              aria-label={"Increase quantity of " + item.title}
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
              disabled={item.quantity >= MAX_CART_QUANTITY}
              className="p-2 disabled:opacity-40"
            ><Plus size={14} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </li>
  );
}

function Checkout({ items, total }: { items: CartItem[]; total: number }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const attemptRef = useRef<{ payload: string; key: string } | null>(null);

  function signIn() {
    dispatch(closeCart());
    router.push("/account/login");
  }

  async function checkout() {
    setError("");
    const body = JSON.stringify({ items: items.map(({ id, quantity }) => ({ id, quantity })) });
    if (attemptRef.current?.payload !== body) {
      attemptRef.current = { payload: body, key: crypto.randomUUID() };
    }
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": attemptRef.current.key,
        },
        body,
      });
      if (response.status === 401) {
        signIn();
        return;
      }
      const data = await response.json();
      if (!response.ok || typeof data.url !== "string") {
        setError(data.error ?? "Checkout is temporarily unavailable.");
        return;
      }
      window.location.assign(data.url);
    } catch {
      setError("Could not start checkout. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2 border-t pt-4">
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button className="w-full" onClick={checkout} disabled={loading || items.length === 0}>
        {loading ? "Starting checkout…" : "Checkout · " + formatPrice(total)}
      </Button>
    </div>
  );
}
