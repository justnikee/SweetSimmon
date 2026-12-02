import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-2 bg-lightblue px-6 py-10 sm:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-8">
        <Link href="/" aria-label="Aevi home">
          <Image src="/images/logo.png" height={59} width={199} alt="" className="h-auto w-24" />
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-5 text-sm">
          <Link className="underline" href="/collections/all">Shop All</Link>
          <Link className="underline" href="/account" prefetch={false}>My Account</Link>
          <Link className="underline" href="/account/orders" prefetch={false}>Orders</Link>
        </nav>
      </div>
    </footer>
  );
}
