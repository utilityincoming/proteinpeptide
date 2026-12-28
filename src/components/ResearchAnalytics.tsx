"use client";

import { track } from "@vercel/analytics";
import { architectureReference, discoveryClick, disclosureOpen, sectionJump } from "@/lib/research-analytics";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Visit = { organic: boolean; engaged: boolean; landing: string; last: number };
const key = "proteinpeptide.research-visit.v1";
const timeout = 30 * 60 * 1000;
let visit: Visit | undefined;

function pageType(path: string) {
  if (path.startsWith("/compounds/")) return "compound";
  if (path.startsWith("/compare/")) return "pair";
  if (path === "/compare") return "selector";
  if (path === "/") return "catalog";
  return ["/basics", "/complete-proteins", "/null-results", "/story", "/method", "/glossary", "/trust"].includes(path) ? path.slice(1) : "other";
}

function save(current: Visit) {
  try { sessionStorage.setItem(key, JSON.stringify(current)); } catch { /* Memory lasts for this document. */ }
}

function session(path: string): Visit {
  // Next's Analytics component can suspend during hydration. Use the SDK's
  // command queue until its script installs the live dispatcher.
  window.va ??= (...command) => { (window.vaq ??= []).push(command); };
  const first = !visit;
  if (first) {
    try { visit = JSON.parse(sessionStorage.getItem(key) ?? "null") ?? undefined; } catch {}
  }
  const ref = first && document.referrer ? new URL(document.referrer) : undefined;
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const arrival = first && navigation?.type === "navigate" && ref?.origin !== location.origin;
  if (!visit || Date.now() - visit.last >= timeout || arrival) {
    const params = new URLSearchParams(location.search);
    const paid = ["gclid", "msclkid", "gbraid", "wbraid"].some((tag) => params.has(tag));
    const medium = params.get("utm_medium")?.toLowerCase();
    const searchHost = /^(?:www\.)?(?:google\.(?:com|ca|co\.uk|com\.au|de|fr|co\.in|co\.jp)|bing\.com|duckduckgo\.com|search\.yahoo\.com|ecosia\.org|search\.brave\.com)$/i;
    const organic = Boolean(arrival && !paid && (medium ? medium === "organic" : ref && searchHost.test(ref.hostname)));
    visit = { organic, engaged: false, landing: pageType(path), last: Date.now() };
    if (organic) track("organic_landing", { landing_page_type: visit.landing });
  }
  visit.last = Date.now();
  save(visit);
  return visit;
}

export function ResearchAnalytics() {
  const path = usePathname();
  useEffect(() => {
    session(path);

    function emit(event: ReturnType<typeof discoveryClick>) {
      if (event) track(event.name, { ...event.properties, organic: session(path).organic });
    }

    function clicked(event: MouseEvent) {
      if (event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a") : null;
      if (!link) return;
      if (link.dataset.researchLink) emit(discoveryClick(path, location.origin, link.href, link.dataset.researchLink));
      if (link.hasAttribute("data-research-section")) emit(sectionJump(path, location.origin, link.href));
      if (link.dataset.architectureReference) emit(architectureReference(path, location.origin, link.href, link.dataset.architectureReference));
      if (!link.hasAttribute("data-primary-source") || link.origin === location.origin || !/^https?:$/.test(link.protocol)) return;
      const pair = link.closest<HTMLElement>("[data-research-pair]")?.dataset.researchPair;
      const active = session(path);
      const first = !active.engaged;
      active.engaged = true;
      save(active);
      track("primary_source_click", {
        page_type: pageType(path), landing_page_type: active.landing, organic: active.organic,
        first_in_session: first, source_domain: link.hostname,
        ...(pair ? { pair } : {}),
        compound: link.closest<HTMLElement>("[data-research-compound]")?.dataset.researchCompound ?? null,
      });
    }
    function toggled(event: Event) {
      const details = event.target;
      if (details instanceof HTMLDetailsElement && details.dataset.researchDisclosure) {
        emit(disclosureOpen(path, details.dataset.researchDisclosure, details.open));
      }
    }
    document.addEventListener("toggle", toggled, true);
    document.addEventListener("click", clicked, true);
    document.addEventListener("auxclick", clicked, true);
    return () => {
      document.removeEventListener("toggle", toggled, true);
      document.removeEventListener("click", clicked, true);
      document.removeEventListener("auxclick", clicked, true);
    };
  }, [path]);
  return null;
}

export function ComparisonOpen({ pair }: { pair: string }) {
  const previous = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (previous.current === pair) return;
    const current = session(window.location.pathname);
    track("comparison_open", { pair, page_type: "pair", organic: current.organic, landing_page_type: current.landing });
    previous.current = pair;
  }, [pair]);
  return null;
}
