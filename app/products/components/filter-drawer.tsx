"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { CATALOG_SORT_OPTIONS, parseCatalogSort } from "@/lib/storefront";
import { closeFilter } from "@/store/slice/filterSlice";
import type { RootState } from "@/store/store";

export default function FilterDrawer() {
  const dispatch = useDispatch();
  const open = useSelector((state: RootState) => state.filter.isOpen);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentSort = parseCatalogSort(searchParams.get("sort"));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function close() {
    dispatch(closeFilter());
  }

  function apply(sort?: string) {
    const params = new URLSearchParams(searchParams);
    if (sort && sort !== "new") params.set("sort", parseCatalogSort(sort));
    else params.delete("sort");
    const query = params.toString();
    close();
    router.push(query ? pathname + "?" + query : pathname);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="sort-title"
      onCancel={close}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-lg bg-white text-primary backdrop:bg-black/35"
    >
      {open && (
        <form
          className="flex h-full flex-col gap-6 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            apply(String(new FormData(event.currentTarget).get("sort")));
          }}
        >
          <div className="flex items-center justify-between">
            <h2 id="sort-title" className="text-lg font-bold">Sort Products</h2>
            <Button type="button" variant="ghost" onClick={close}>Close</Button>
          </div>
          <fieldset className="flex flex-col gap-3">
            <legend className="sr-only">Sort by</legend>
            {Object.entries(CATALOG_SORT_OPTIONS).map(([value, label]) => (
              <label key={value} className="flex items-center gap-3">
                <input type="radio" name="sort" value={value} defaultChecked={currentSort === value} />
                {label}
              </label>
            ))}
          </fieldset>
          <div className="mt-auto flex gap-3">
            <Button type="button" variant="outline" onClick={() => apply()}>Clear</Button>
            <Button type="submit">Apply</Button>
          </div>
        </form>
      )}
    </dialog>
  );
}
