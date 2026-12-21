import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { Mark, Lockup } from "@/components/Mark";
import { Cited, EmptyMark } from "@/components/Cited";
import { ClassIcon } from "@/components/ClassIcon";
import { TierScale } from "@/components/HomeFigures";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Brand guidelines",
  "How to use the Protein Peptide evidence bracket, wordmark and share cards.",
  "/brand",
);

const sizes = [
  [16, "Below 20px", "The single tick stays distinct in a browser tab."],
  [24, "20–31px", "Use this drawing at 28px in the header and footer."],
  [32, "32px and above", "Use the full bracket for large displays and app tiles."],
] as const;

const colors = [
  ["Ink on paper", "ink", "bg-[#f5f8fc]", "32"],
  ["Paper on ink", "reverse", "bg-[#101d32]", "on-ink"],
  ["Single color", "mono", "bg-paper-raised text-ink", "mono"],
  ["Empty state", "theme", "bg-paper text-rule", null],
] as const;

const assets = [
  ["Catalog", "/opengraph-image"],
  ["Compound", "/compounds/semaglutide/opengraph-image"],
  ["Comparison", "/compare/semaglutide-vs-tirzepatide/opengraph-image"],
  ["Guide", "/topics/ferritin-subunits/opengraph-image"],
  ["Vertical card", "/brand/vertical.png"],
  ["Email header", "/brand/email.png"],
];

const section = "border-t border-rule py-10";
const title = "mb-5 font-serif text-3xl tracking-tight";
const link = "inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4";
const caption = "text-xs font-semibold uppercase tracking-[.12em] text-muted";

export default function Brand() {
  return (
    <article className="mx-auto max-w-5xl px-5 pb-8 sm:px-8">
      <EditorialJsonLd metadata={metadata} type="WebPage" />
      <header className="grid items-center gap-8 py-12 md:grid-cols-[1.3fr_1fr] md:py-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[.12em] text-reference">Brand guidelines</p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight sm:text-6xl">The evidence bracket</h1>
          <p className="mt-4 max-w-md text-lg text-ink-soft">
            The bracket points to a citation. Its ticks echo the evidence tiers that help readers trace a claim to its source.
          </p>
        </div>
        <div className="grid min-h-56 place-items-center rounded-xl bg-[#101d32] md:min-h-72">
          <Mark size={172} tone="reverse" />
        </div>
      </header>

      <section className={section}>
        <h2 className={title}>Choose the drawing by size</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {sizes.map(([size, usage, note]) => (
            <div key={size}>
              <div className="grid h-28 place-items-center rounded-lg border border-rule bg-paper-raised">
                <Mark size={size} />
              </div>
              <h3 className="mt-4 font-semibold">{usage}</h3>
              <p className="text-ink-soft">{note}</p>
              <a className={link} href={`/brand/mark-${size}.svg`} download>mark-{size}.svg ↓</a>
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <h2 className={title}>Color variants</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map(([label, tone, style, file]) => (
            <div key={label}>
              <div className={`grid h-28 place-items-center rounded-lg border border-rule ${style}`}>
                <Mark size={56} tone={tone} />
              </div>
              {file ? <a className={link} href={`/brand/mark-${file}.svg`} download>{label} ↓</a>
                : <p className="py-2.5 font-semibold">{label}</p>}
            </div>
          ))}
        </div>
        <p className="mt-3 max-w-2xl text-ink-soft">Use the reversed mark on ink. For a single ink, let every stroke inherit the text color. In empty states, keep the green tick visible against the pale bracket.</p>
      </section>

      <section className={section}>
        <h2 className={title}>Mark and wordmark</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="grid min-h-40 place-items-center rounded-lg bg-nitrogen-wash">
            <div className="border border-dashed border-nitrogen bg-paper-raised pl-3.5"><Lockup /></div>
          </div>
          <div className="space-y-3 text-ink-soft">
            <p>Leave half the mark height (0.5×) clear on every side. Set the gap to 0.4× the height. A 28px mark needs 14px of clear space and an 11.2px gap.</p>
            <p>Align the bracket ends optically with the capital letters and baseline of the 22px Source Serif 4 wordmark. Scale both together.</p>
            <p>Minimum mark height in the lockup is 18px on screen or 6mm in print.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <p><strong className="text-reference">Do</strong> use the single tick at 16px in tabs.</p>
          <p><strong className="text-amber">Don’t</strong> shrink the three-tick drawing to fit a tab or resize the bracket independently of the wordmark.</p>
        </div>
      </section>

      <section className={section}>
        <h2 className={title}>Six uses in the catalog</h2>
        <div className="grid gap-8 md:grid-cols-[1fr_15rem]">
          <div className="divide-y divide-rule [&>div]:space-y-3 [&>div]:py-5">
            <div>
              <h3 className={caption}>Cited claims</h3>
              <p><Cited><a className={link} href="https://pubchem.ncbi.nlm.nih.gov/compound/56843331">PubChem CID 56843331. Registry lookup.</a></Cited></p>
            </div>
            <div>
              <h3 className={caption}>Catalog headings</h3>
              <p className="font-serif text-3xl"><Mark size={12} tone="mono" className="mr-2 inline-block align-[0.13em] text-reference" />Proteins</p>
            </div>
            <div>
              <h3 className={caption}>Comparison columns</h3>
              <div className="flex flex-wrap gap-5 font-serif text-lg"><Cited>Semaglutide</Cited><Cited>Tirzepatide</Cited></div>
            </div>
            <div>
              <h3 className={caption}>Footer disclaimer</h3>
              <p className="text-sm"><Cited disclaimer>For reference and education. The catalog does not provide medical advice.</Cited></p>
            </div>
            <div>
              <h3 className={caption}>Missing pages and empty results</h3>
              <p className="flex items-center gap-3"><EmptyMark />No compounds match.</p>
            </div>
          </div>
          <div className="rounded-lg border border-rule bg-paper-raised p-5">
            <TierScale />
            <h3 className={`mt-8 border-t border-rule pt-6 ${caption}`}>Class icons</h3>
            <div className="mt-4 flex items-center gap-5 text-reference">
              <ClassIcon class="metabolic" size={16} />
              <ClassIcon class="metabolic" size={40} />
            </div>
            <p className="mt-4 text-sm text-muted">Below 20px, brackets frame the glyph. Larger icons stand alone.</p>
          </div>
        </div>
      </section>

      <section className={section}>
        <h2 className={title}>Share cards and email</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {assets.map(([label, href], i) => (
            <li key={href} className="flex items-center justify-between border-b border-rule py-1">
              <a href={href} download={label + ".png"} className={link}>{label} ↓</a>
              <span className="text-sm text-muted">{i < 4 ? "1200 × 630" : i === 4 ? "1080 × 1350" : "600 × 120"}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
