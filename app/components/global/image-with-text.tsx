import Image from "next/image";

export default function ImageWithText({ imageUrl, heading, subheading, imagePosition }: {
  imageUrl: string;
  heading: string;
  subheading: React.ReactNode;
  imagePosition: "left" | "right";
}) {
  return (
    <section className={"flex flex-col items-center " + (imagePosition === "right" ? "md:flex-row-reverse" : "md:flex-row")}>
      <div className="relative aspect-square w-full md:w-1/2">
        <Image src={imageUrl} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="w-full px-6 py-10 md:w-1/2 md:px-12">
        <h2 className="text-3xl lg:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed">{subheading}</p>
      </div>
    </section>
  );
}
