"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, User, ShoppingCart, Menu } from "lucide-react";
import { useDispatch } from "react-redux";
import { openCart } from "@/store/slice/cartSlice";
import { openSearchBar } from "@/store/slice/searchSlice";
import { megaMenuData, discoverMenuData } from "@/data/megaMenuData";
import MegaMenu from "./mega-menu";

const menus = [
  { name: "Shop", sections: megaMenuData },
  { name: "Discover", sections: { Discover: discoverMenuData } },
] as const;

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const dispatch = useDispatch();

  return (
    <header className="sticky top-0 z-20 border-b bg-white text-primary">
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 md:px-8">
        <nav aria-label="Main navigation" className="hidden flex-1 gap-4 md:flex">
          {menus.map(({ name, sections }) => (
            <div
              key={name}
              onMouseEnter={() => setOpen(name)}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) setOpen(null);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && open === name) {
                  event.currentTarget.querySelector("button")?.focus();
                  setOpen(null);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={open === name}
                aria-controls={"menu-" + name}
                className="py-2 text-sm uppercase hover:underline"
                onClick={() => setOpen(open === name ? null : name)}
              >{name}</button>
              {open === name && (
                <div id={"menu-" + name} className="absolute inset-x-0 top-full flex gap-6 border bg-white p-6 shadow-md">
                  <MegaMenu sections={sections} onNavigate={() => setOpen(null)} />
                </div>
              )}
            </div>
          ))}
        </nav>
        <details ref={mobileMenu} className="flex-1 md:hidden">
          <summary className="w-fit cursor-pointer list-none p-1" aria-label="Browse store">
            <Menu size={22} aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[75dvh] space-y-2 overflow-auto border-y bg-white p-4 shadow-md">
            {Object.values(megaMenuData).flat().map(({ href, label }) => (
              <Link key={href} className="block p-2" href={href} onClick={() => { if (mobileMenu.current) mobileMenu.current.open = false; }}>
                {label}
              </Link>
            ))}
          </nav>
        </details>
        <Link href="/" aria-label="Aevi home">
          <Image src="/images/logo.png" alt="" height={40} width={128} className="h-auto w-20 md:w-32" />
        </Link>
        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-3">
          <button type="button" aria-label="Search products" onClick={() => dispatch(openSearchBar())} className="p-1.5">
            <Search size={20} aria-hidden="true" />
          </button>
          <Link href="/account" prefetch={false} aria-label="My account" className="p-1.5">
            <User size={20} aria-hidden="true" />
          </Link>
          <button type="button" aria-label="Open shopping cart" onClick={() => dispatch(openCart())} className="p-1.5">
            <ShoppingCart size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
