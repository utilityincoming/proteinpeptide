import Link from "next/link";
import type { DiscoveryGroup, DiscoveryLink } from "@/lib/research-discovery";

function DiscoveryList({ links, placement }: { links: DiscoveryLink[]; placement: "preview" | "expanded" }) {
  return (
    <ul className="space-y-3">
      {links.map(({ href, title, context }) => (
        <li key={href}>
          <Link href={href} data-research-link={placement} prefetch={false} className="block py-1 font-semibold text-nitrogen underline underline-offset-4">
            {title}
          </Link>
          {context && <p className="text-sm leading-relaxed text-ink-soft">{context}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ResearchDiscovery({ groups, title = "Explore the research" }: { groups: DiscoveryGroup[]; title?: string }) {
  const populated = groups.filter(group => group.links.length);
  if (!populated.length) return null;
  return (
    <nav aria-label={title} data-research-discovery="" className="my-8 border-y border-rule py-5">
      <h2 className="font-serif text-2xl">{title}</h2>
      <div className={`mt-4 grid gap-6${populated.length > 1 ? " sm:grid-cols-2" : ""}`}>
        {populated.map(({ label, links }) => (
          <section key={label}>
            <h3 className="mb-3 text-sm font-semibold text-ink">{label}</h3>
            <DiscoveryList links={links.slice(0, 3)} placement="preview" />
            {links.length > 3 && (
              <details data-research-disclosure="discovery_more" className="mt-3 border-t border-rule">
                <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-nitrogen">
                  More {label.toLowerCase()} ({links.length - 3})
                </summary>
                <DiscoveryList links={links.slice(3)} placement="expanded" />
              </details>
            )}
            {label === "Research questions" && <Link href="/topics" data-research-link="guide_index" prefetch={false} className="mt-2 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Browse all evidence guides</Link>}
          </section>
        ))}
      </div>
    </nav>
  );
}
