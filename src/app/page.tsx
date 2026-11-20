import Link from "next/link";
import { catalogByClass, compoundStatus } from "@/lib/catalog";
import { TIER_META, tiersPresent } from "@/lib/compound";

export default function HomePage() {
  const sections = catalogByClass();

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
      <header className="border-b border-stone-300 pb-6">
        <h1 className="font-serif text-4xl text-stone-950">Compounds</h1>
        <p className="mt-3 max-w-2xl text-[1.05rem] leading-relaxed text-stone-700">
          A reference for peptides and the bioactive proteins recorded beside
          them. A page is a monograph only when its claims cite a source.
          Entries without citations are stubs.
        </p>
      </header>

      <div className="mt-8 space-y-10">
        {sections.map((section) => (
          <section key={section.meta.id} aria-labelledby={section.meta.id}>
            <h2
              id={section.meta.id}
              className="font-serif text-2xl text-stone-950"
            >
              {section.meta.label}
            </h2>
            <p className="mt-1 font-sans text-sm text-stone-600">
              {section.meta.description}
            </p>
            <ul className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
              {section.compounds.map((compound) => {
                const status = compoundStatus(compound);
                const tiers = tiersPresent(compound);
                return (
                  <li key={compound.slug}>
                    <Link
                      href={`/compounds/${compound.slug}`}
                      className="flex flex-col gap-1 py-3 hover:bg-stone-100 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span>
                        <span className="font-serif text-xl text-stone-950">
                          {compound.name}
                        </span>
                        {compound.aliases.length > 0 && (
                          <span className="mt-0.5 block font-sans text-sm text-stone-500 sm:mt-0 sm:ml-2 sm:inline">
                            {compound.aliases.slice(0, 3).join(", ")}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 font-sans text-xs tracking-wide text-stone-600 uppercase">
                        {status === "stub"
                          ? "Stub"
                          : tiers.map((tier) => TIER_META[tier].label).join(" · ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
