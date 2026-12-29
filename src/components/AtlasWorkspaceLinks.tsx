import Link from "next/link";
import { workspacePanels } from "@/lib/atlas-workspace";

export function AtlasWorkspaceLinks() {
  return <div className="rounded-lg border border-rule bg-paper-raised p-3 sm:p-4">
    <Link href="/molecular-atlas" prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Open molecular atlas →</Link>
    <ul className="grid gap-x-4 sm:grid-cols-2">
      {Object.entries(workspacePanels).map(([id, item]) => <li key={id}>
        <Link href={"/molecular-atlas#" + id} prefetch={false} className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">{item.title}</Link>
      </li>)}
    </ul>
  </div>;
}
