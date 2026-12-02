import Link from "next/link";

export default function ShopHeaderText({ name, description }: { name?: string; description?: string }) {
  const title = name ?? "Shop All";

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6 mt-2.5 flex items-center gap-2 text-xs">
        <Link className="uppercase" href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-extrabold">{title}</span>
      </nav>
      <h1 className="text-4xl uppercase text-primary">{title}</h1>
      <p className="max-w-sm text-sm text-primary">
        {description ?? "Clean, gentle and results-driven essentials, inspired by Nordic nature."}
      </p>
    </>
  );
}
