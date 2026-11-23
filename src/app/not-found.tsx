import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <h1 className="font-serif text-3xl text-ink">Page not found</h1>
      <p className="mt-3 text-ink-soft">
        Try searching the catalog by compound name or brand name.
      </p>
      <p className="mt-6">
        <Link href="/#record" className="underline decoration-rule underline-offset-2">
          Browse the compound catalog
        </Link>
      </p>
    </div>
  );
}
