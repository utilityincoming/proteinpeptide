import type { Compound } from "@/lib/compound";
import { compoundJsonLd } from "@/lib/structured-data";

export function CompoundJsonLd({ compound }: { compound: Compound }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(compoundJsonLd(compound)) }}
    />
  );
}
