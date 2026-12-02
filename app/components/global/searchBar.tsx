"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { CatalogCard } from "@/lib/catalog";
import { formatPrice } from "@/lib/storefront";
import { closeSearchBar } from "@/store/slice/searchSlice";
import type { RootState } from "@/store/store";

type SearchResult = { term: string; products?: CatalogCard[]; error?: boolean };

export default function SearchBar() {
  const dispatch = useDispatch();
  const open = useSelector((state: RootState) => state.searchBar.isOpen);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<SearchResult>();
  const term = search.trim();
  const currentResult = result?.term === term ? result : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open || !term) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/search?query=" + encodeURIComponent(term), { signal: controller.signal });
        if (!response.ok) throw new Error("Search request failed");
        const { data }: { data: CatalogCard[] } = await response.json();
        if (!controller.signal.aborted) setResult({ term, products: data });
      } catch {
        if (!controller.signal.aborted) setResult({ term, error: true });
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term, open]);

  function close() {
    dispatch(closeSearchBar());
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search products"
      onCancel={close}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-x-0 top-0 m-0 max-h-[85dvh] w-full max-w-none bg-white p-0 backdrop:bg-black/35"
    >
      <div className="mx-auto max-w-6xl px-6 py-5">
        <div className="flex items-center gap-3 border-b">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            value={search}
            maxLength={100}
            onChange={(event) => {
              const value = event.target.value;
              setSearch(value);
              if (value.trim() !== term) setResult(undefined);
            }}
            className="h-10 min-w-0 flex-1 bg-transparent"
          />
          <button type="button" aria-label="Close search" onClick={close} className="p-2">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {term && !currentResult && <p className="mt-4 text-sm" role="status">Searching…</p>}
        {currentResult?.error && <p className="mt-4 text-sm" role="alert">Search is temporarily unavailable.</p>}
        {term && currentResult?.products?.length === 0 && <p className="mt-4 text-sm" role="status">No products found.</p>}
        {!!currentResult?.products?.length && (
          <ul className="my-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {currentResult.products.map((product) => (
              <li key={product.id}>
                <Link href={"/products/" + product.slug} onClick={close}>
                  {product.images[0] && (
                    <Image
                      src={product.images[0]}
                      width={400}
                      height={600}
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 200px"
                      alt=""
                      className="aspect-[2/3] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-wrap justify-between gap-1 py-2 text-sm font-bold">
                    <span>{product.title}</span>
                    <span>{formatPrice(product.price)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
