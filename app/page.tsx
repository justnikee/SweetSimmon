import { Suspense } from "react";
import Banner from "./components/banner";
import PressLogos from "./components/sections/PressSwiper";
import Products from "./components/sections/bestsellers";
import ImageWithText from "./components/global/image-with-text";
import CollectionShowcase from "./components/sections/collections-showcase";

export default function Home() {
  return (
    <>
      <Banner />
      <PressLogos />
      <Suspense>
        <Products
          heading="Bestsellers"
          subheading="Skincare made with Nordic ingredients"
          collection="bestsellers"
        />
      </Suspense>
      <div id="about">
        <ImageWithText
          heading="Clean, gentle and results-driven"
          subheading="Aevi skincare uses ingredients from Nordic nature."
          imageUrl="/images/Aevi-Web-Homepage-Square-01.webp"
          imagePosition="left"
        />
        <ImageWithText
          heading="For sensitive skin"
          subheading="Discover formulas designed to soothe, hydrate and nourish sensitive skin."
          imageUrl="/images/Aevi-Web-Homepage-Square-03.webp"
          imagePosition="right"
        />
      </div>
      <Suspense>
        <Products
          heading="Gifts, Sets + Bundles"
          subheading="Curated skincare sets"
          collection="gifts-sets-bundles"
        />
      </Suspense>
      <CollectionShowcase />
    </>
  );
}
