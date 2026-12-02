"use client";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

const CartDrawer = dynamic(() => import("./cart-drawer"), { ssr: false });
const SearchBar = dynamic(() => import("./searchBar"), { ssr: false });

function DeferredPanel({ open, children }: { open: boolean; children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  if (open && !opened) setOpened(true);
  return opened ? children : null;
}

export default function StorefrontDialogs() {
  const cartOpen = useSelector((state: RootState) => state.cart.isOpen);
  const searchOpen = useSelector((state: RootState) => state.searchBar.isOpen);

  return (
    <>
      <DeferredPanel open={cartOpen}><CartDrawer /></DeferredPanel>
      <DeferredPanel open={searchOpen}><SearchBar /></DeferredPanel>
    </>
  );
}
