"use client";

import type { MouseEvent, ReactNode } from "react";
import { workspacePanels, workspaceHref, type WorkspacePanelId, type WorkspaceSection } from "@/lib/atlas-workspace";
import type { AtlasView } from "@/lib/atlas-view";

export type WorkspaceContents = Record<WorkspacePanelId, ReactNode>;

export function AtlasWorkspace({ contents, section, view, onSelect, onNavigate }: {
  contents: WorkspaceContents; section?: WorkspaceSection; view: AtlasView; onSelect: (target: WorkspaceSection, focusTarget?: string) => void;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, target: WorkspaceSection) => void;
}) {
  return <section id="atlas-workspace" tabIndex={-1} aria-labelledby="atlas-workspace-title" className="mt-6 scroll-mt-36">
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-rule pb-2">
      <h2 id="atlas-workspace-title" className="font-serif text-2xl text-ink">Research workspace</h2>
      <nav aria-label="Atlas workspace destinations" className="flex flex-wrap gap-x-4 text-sm">
        <a href={workspaceHref("atlas-search", view)} onClick={event => onNavigate(event, "atlas-search")} className="inline-flex min-h-11 items-center font-semibold text-nitrogen underline underline-offset-4">Search backbones ↓</a>
        <a href="/method#evidence-coverage" className="inline-flex min-h-11 items-center text-nitrogen underline underline-offset-4">Evidence coverage</a>
      </nav>
    </div>
    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" data-atlas-workspace="">
      {(Object.entries(workspacePanels) as [WorkspacePanelId, (typeof workspacePanels)[WorkspacePanelId]][]).map(([id, item]) => (
        <details key={id} id={id} data-workspace-panel={id} open={section === id}
          onKeyDown={event => {
            if (event.key === "Escape" && section === id && !event.defaultPrevented) {
              event.preventDefault();
              event.stopPropagation();
              onSelect("atlas-workspace", id + "-summary");
            }
          }}
          className="group min-w-0 scroll-mt-36 rounded-lg border border-rule bg-paper-raised sm:open:col-span-2 lg:open:col-span-3 open:border-nitrogen">
          <summary id={id + "-summary"} className="flex min-h-16 cursor-pointer scroll-mt-36 list-none items-start justify-between gap-3 rounded-lg p-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen [&::-webkit-details-marker]:hidden"
            onClick={event => {
              event.preventDefault();
              onSelect(section === id ? "atlas-workspace" : id, id + "-summary");
            }}>
            <span className="min-w-0"><span className="block font-semibold text-sm">{item.title}</span><span className="mt-1 block text-xs leading-relaxed text-muted">{item.description}</span></span>
            <span aria-hidden="true" className="mt-1 shrink-0 text-xs text-nitrogen motion-safe:transition-transform group-open:rotate-180">⌄</span>
          </summary>
          <div className="border-t border-rule px-3 pb-4 pt-3 sm:px-5">
            {contents[id]}
            <button type="button" onClick={() => onSelect("atlas-workspace", id + "-summary")}
              className="mt-3 inline-flex min-h-11 items-center rounded text-sm font-semibold text-nitrogen underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nitrogen">Close {item.title.toLowerCase()}</button>
          </div>
        </details>
      ))}
    </div>
  </section>;
}
