import Image from "next/image";
import Link from "next/link";
import ScrollControls from "./scroll-controls";

const slides = [
  {
    title: "Nordic skincare for sensitive skin",
    image: "/images/banner-images/Aevi-01.webp",
    href: "/collections/all",
  },
  {
    title: "Clarifying clay mask",
    image: "/images/banner-images/Aevi-02.webp",
    href: "/products/clarifying-clay-mask",
  },
];

export default function Banner() {
  return (
    <section aria-label="Featured skincare" className="relative">
      <div id="featured-skincare" className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto">
        {slides.map(({ title, image, href }, index) => {
          const Heading = index === 0 ? "h1" : "h2";

          return (
            <div key={href} className="relative h-[min(75dvh,700px)] min-h-96 w-full shrink-0 snap-start">
              <Image src={image} alt="" preload={index === 0} sizes="100vw" fill className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 px-6 pt-14 pb-12 sm:px-10">
                <Heading className="mb-5 max-w-2xl text-3xl leading-tight uppercase text-white sm:text-5xl">
                  {title}
                </Heading>
                <Link href={href} className="inline-block rounded-full border border-primary bg-lightblue px-6 py-2 text-sm text-primary hover:bg-white">
                  Shop Now
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <ScrollControls target="featured-skincare" label="feature" className="absolute top-4 right-4 flex gap-2" />
    </section>
  );
}
