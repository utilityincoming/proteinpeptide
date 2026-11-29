import { compounds } from "../src/lib/catalog";
import { citedClaims } from "../src/lib/compound";

const citations = new Map<string, string[]>();

for (const compound of compounds) {
  for (const claim of citedClaims(compound)) {
    const href = claim.locator?.url ?? claim.url;
    if (!href || claim.placeholder) continue;

    const url = new URL(href);
    // URL fragments are interpreted by the browser and are never sent to the server.
    url.hash = "";
    const key = url.href;
    const references = citations.get(key) ?? [];
    references.push(`/compounds/${compound.slug}#claim-${claim.id}`);
    citations.set(key, references);
  }
}

const remaining = [...citations.entries()];
let broken = 0;
let unconfirmed = 0;

async function checkCitations() {
  await Promise.all(Array.from({ length: Math.min(6, remaining.length) }, async () => {
    for (let entry = remaining.shift(); entry; entry = remaining.shift()) {
      const [url, references] = entry;
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(10_000),
          headers: { "User-Agent": "ProteinPeptide-LinkCheck/1.0 (+https://proteinpeptide.com/method)" },
        });
        await response.body?.cancel();
        if (response.ok) continue;
        if (response.status === 404 || response.status === 410) {
          broken++;
          console.error(`Broken citation (${response.status}): ${url} — ${references.join(", ")}`);
        } else {
          unconfirmed++;
          console.warn(`Citation needs manual review (${response.status}): ${url} — ${references.join(", ")}`);
        }
      } catch (error) {
        unconfirmed++;
        console.warn(`Citation could not be checked (${String(error)}): ${url} — ${references.join(", ")}`);
      }
    }
  }));
  
  console.log(`Checked ${citations.size} citation URLs. ${broken} broken. ${unconfirmed} unconfirmed.`);
  if (broken) process.exitCode = 1;
}
void checkCitations();
