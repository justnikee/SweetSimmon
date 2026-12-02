"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ScrollControls({ target, label, className }: {
  target: string;
  label: string;
  className?: string;
}) {
  function move(direction: number) {
    const scroller = document.getElementById(target);
    if (!scroller) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({ left: direction * scroller.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <div className={className}>
      <button
        type="button"
        aria-controls={target}
        aria-label={"Previous " + label}
        onClick={() => move(-1)}
        className="rounded-full border bg-white p-2 text-primary shadow-sm"
      ><ChevronLeft size={18} aria-hidden="true" /></button>
      <button
        type="button"
        aria-controls={target}
        aria-label={"Next " + label}
        onClick={() => move(1)}
        className="rounded-full border bg-white p-2 text-primary shadow-sm"
      ><ChevronRight size={18} aria-hidden="true" /></button>
    </div>
  );
}
