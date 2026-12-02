import Image from "next/image";

const logos = [
  ["Stylist", "Aevi-Website-Press-Stylist-White.png?v=1736523527"],
  ["Vanity Fair", "Aevi-Website-Press-VanityFair-White.png?v=1736523571"],
  ["Robb Report", "Aevi-Website-Press-RobbReport-White.png?v=1736523501"],
  ["Tirolerin", "Aevi-Website-Press-Tirolerin-White.png?v=1736523597"],
  ["Gentleman’s Journal", "Aevi-Website-Press-GentlemansJournal-White.png?v=1736523393"],
  ["Get The Gloss", "Aevi-Website-Press-GetTheGloss-White_b647140e-2ae5-414a-a5ec-14867756c7f9.png?v=1736523776"],
  ["Glamour", "Aevi-Website-Press-Glamour-White.png?v=1736523475"],
];

export default function PressLogos() {
  return (
    <ul aria-label="Press mentions" className="flex flex-wrap justify-center gap-x-8 gap-y-4 bg-primary-blue px-4 py-6">
      {logos.map(([name, path]) => (
        <li key={name} className="relative aspect-[5/1] w-24 sm:w-36">
          <Image src={"https://liveaevi.com/cdn/shop/files/" + path} alt={name} fill sizes="(max-width: 640px) 96px, 144px" className="object-contain" />
        </li>
      ))}
    </ul>
  );
}
