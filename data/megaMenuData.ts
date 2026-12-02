export type MenuLink = { label: string; href: string; images: readonly string[] };

export const megaMenuData = {
  Featured: [
    { label: "Shop All", href: "/collections/all", images: ["/images/mega-menu/m1.webp", "/images/mega-menu/m2.jpg"] },
    { label: "Bestsellers", href: "/collections/bestsellers", images: ["/images/mega-menu/m3.webp", "/images/mega-menu/m4.webp"] },
    { label: "New In", href: "/collections/all?sort=new", images: ["/images/mega-menu/m5.webp", "/images/mega-menu/m6.jpg"] },
    { label: "Gifts, Sets + Bundles", href: "/collections/gifts-sets-bundles", images: ["/images/mega-menu/m21.webp", "/images/mega-menu/m22.webp"] },
  ],
  "Product Collections": [
    { label: "Cleansers + Masks", href: "/collections/cleansers-masks", images: ["/images/mega-menu/m7.webp", "/images/mega-menu/m8.jpg"] },
    { label: "Serums + Oils", href: "/collections/serums-oils", images: ["/images/mega-menu/m9.webp", "/images/mega-menu/m10.webp"] },
    { label: "Balms", href: "/collections/balms", images: ["/images/mega-menu/m11.jpg", "/images/mega-menu/m12.jpg"] },
    { label: "Treatments", href: "/collections/treatments", images: ["/images/mega-menu/m13.webp", "/images/mega-menu/m14.jpg"] },
    { label: "Body", href: "/collections/body", images: ["/images/mega-menu/m15.jpg", "/images/mega-menu/m16.jpg"] },
    { label: "Refills", href: "/collections/refills", images: ["/images/mega-menu/m17.jpg", "/images/mega-menu/m18.jpg"] },
    { label: "For Men", href: "/collections/for-men", images: ["/images/mega-menu/m19.webp", "/images/mega-menu/m20.webp"] },
  ],
} satisfies Record<string, MenuLink[]>;

export const discoverMenuData = [
  { label: "About the skincare", href: "/#about", images: ["/images/mega-menu/d1.jpg", "/images/mega-menu/d2.webp"] },
  { label: "Explore collections", href: "/#collections", images: ["/images/mega-menu/d3.webp", "/images/mega-menu/d4.webp"] },
] satisfies MenuLink[];
