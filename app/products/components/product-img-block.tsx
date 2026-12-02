"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function ProductImages({ images, tags, title }: { images: string[]; tags: string[]; title: string }) {
  const slider = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = images.filter(Boolean);

  function showPhoto(position: number) {
    const scroller = slider.current;
    if (!scroller) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ left: position * scroller.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  }

  if (photos.length === 0) {
    return <div className="flex aspect-square items-center justify-center bg-gray-100">No product photos</div>;
  }

  return (
    <div className="flex flex-col-reverse gap-2 lg:sticky lg:top-[77px] lg:flex-row">
      {photos.length > 1 && (
        <div className="flex gap-2 overflow-auto lg:max-h-[40rem] lg:shrink-0 lg:flex-col">
          {photos.map((photo, position) => (
            <button
              key={position}
              type="button"
              aria-label={"Show photo " + (position + 1)}
              aria-pressed={index === position}
              onClick={() => showPhoto(position)}
              className="relative h-20 w-16 shrink-0 overflow-hidden border-2 border-transparent aria-pressed:border-black"
            >
              <Image src={photo} sizes="64px" alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
      <div className="relative min-w-0 flex-1">
        {tags[0] && (
          <span className="absolute top-3 left-3 z-10 bg-super-lightblue px-2 py-0.5 text-xs text-primary-blue">
            {tags[0]}
          </span>
        )}
        <div
          ref={slider}
          className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto"
          aria-label="Product photos"
          onScroll={({ currentTarget }) => {
            if (currentTarget.clientWidth > 0) {
              setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
            }
          }}
        >
          {photos.map((photo, position) => (
            <div key={position} className="relative aspect-square w-full shrink-0 snap-start">
              <Image
                src={photo}
                alt={title + " photo " + (position + 1)}
                fill
                sizes="(max-width: 1024px) 94vw, (max-width: 1440px) 46vw, 650px"
                preload={position === 0}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
