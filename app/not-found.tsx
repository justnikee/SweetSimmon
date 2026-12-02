import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg px-6 py-16 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link className="mt-4 inline-block underline" href="/collections/all">Back to Shop All</Link>
    </section>
  );
}
