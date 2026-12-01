import type { Compound } from "@/lib/compound";
import { compoundJsonLd } from "@/lib/structured-data";

export function CompoundJsonLd({ compound, comparison }: { compound: Compound; comparison?: Compound }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(compoundJsonLd(compound, comparison)).replace(/</g, "\\u003c") }}
    />
  );
}
