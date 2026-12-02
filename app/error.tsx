"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <section className="mx-auto max-w-lg px-6 py-16 text-center">
      <h1 className="text-2xl font-bold">This page couldn’t load</h1>
      <p className="my-4">Try again in a moment.</p>
      <div className="flex justify-center gap-4">
        <Button onClick={reset}>Try again</Button>
        <Button variant="outline" asChild><Link href="/">Go home</Link></Button>
      </div>
    </section>
  );
}
