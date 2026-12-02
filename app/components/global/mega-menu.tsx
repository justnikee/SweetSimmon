"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { MenuLink } from "@/data/megaMenuData";

export default function MegaMenu({ sections, onNavigate }: {
  sections: Record<string, readonly MenuLink[]>;
  onNavigate: () => void;
}) {
  const [images, setImages] = useState<readonly string[]>([
    "/images/mega-menu/m1.webp",
    "/images/mega-menu/m2.jpg",
  ]);

  return (
    <>
      <div className="grid flex-1 grid-cols-2 gap-6">
        {Object.entries(sections).map(([heading, links]) => (
          <div key={heading}>
            <p className="mb-2 font-bold">{heading}</p>
            <ul className="space-y-2">
              {links.map(({ href, label, images }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:underline"
                    onMouseEnter={() => setImages(images)}
                    onFocus={() => setImages(images)}
                    onClick={onNavigate}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="hidden flex-1 gap-4 lg:flex">
        {images.map((image) => (
          <div key={image} className="relative aspect-[4/5] min-w-0 flex-1">
            <Image src={image} alt="" fill sizes="(max-width: 1440px) 24vw, 330px" className="object-cover" />
          </div>
        ))}
      </div>
    </>
  );
}
