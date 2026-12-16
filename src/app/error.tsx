"use client";

import Link from "next/link";

export default function PageError({ retry }: { retry: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-16" role="alert">
      <h1 className="font-serif text-3xl">This page couldn’t load</h1>
      <p className="mt-3 text-ink-soft">Try again or return to the compound catalog.</p>
      <div className="mt-5 flex flex-wrap items-center gap-6">
        <button type="button" onClick={retry} className="min-h-11 rounded-lg bg-nitrogen px-4 text-paper">
          Try again
        </button>
        <Link href="/#record" className="inline-flex min-h-11 items-center text-nitrogen underline">Compound catalog</Link>
      </div>
    </section>
  );
}
