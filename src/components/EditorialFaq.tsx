import { absoluteUrl } from "@/lib/site";

export type EditorialAnswer = { question: string; answer: string };

export function EditorialFaq({ path, entries }: { path: string; entries: readonly EditorialAnswer[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absoluteUrl(path),
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question", name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
