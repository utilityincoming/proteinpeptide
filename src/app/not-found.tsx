import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <h1 className="font-serif text-3xl text-ink">No such compound</h1>
      <p className="mt-3 text-ink-soft">
        That slug is not in the catalog.
      </p>
      <p className="mt-6">
        <Link href="/" className="underline decoration-rule underline-offset-2">
          Return to the record
        </Link>
      </p>
    </div>
  );
}
