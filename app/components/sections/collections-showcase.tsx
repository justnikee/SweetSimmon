import Image from "next/image";
import Link from "next/link";

const collections = [
  { name: "Bestsellers", href: "/collections/bestsellers", image: "/images/collection-section/Aevi-Web-FaceSerum-03.webp" },
  { name: "New In", href: "/collections/all?sort=new", image: "/images/collection-section/Aevi-Web-Homepage-04.webp" },
  { name: "Serums + Oils", href: "/collections/serums-oils", image: "/images/collection-section/Aevi-Web-Homepage-NFO-01-1.webp" },
];

export default function CollectionShowcase() {
  return (
    <section id="collections" className="grid gap-2 sm:grid-cols-3" aria-label="Explore collections">
      {collections.map(({ name, href, image }) => (
        <Link key={href} className="relative aspect-[5/4] overflow-hidden" href={href}>
          <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 px-5 py-4 text-xl font-bold uppercase text-white">{name}</span>
        </Link>
      ))}
    </section>
  );
}
