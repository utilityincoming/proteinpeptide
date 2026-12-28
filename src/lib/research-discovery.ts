import { indexableComparisonPairs } from "./compare-pairs";
import type { Compound } from "./compound";
import { featuredPairs } from "./featured-pairs";
import { guideCharts } from "./guide-charts";
import { guides } from "./guides";
import { trials, trialsFor } from "./trial-charts";

type Study = typeof trials[number];
type Guide = typeof guides[number];

export type DiscoveryLink = { href: string; title: string; context?: string };
export type DiscoveryGroup = { label: string; links: DiscoveryLink[] };

function guideLink(guide: Guide): DiscoveryLink {
  return { href: guide.path, title: guide.question, context: guide.description };
}

function trialLink(chart: Study): DiscoveryLink {
  return { href: chart.path, title: chart.trial, context: chart.title };
}

const indexedPairs = indexableComparisonPairs();

function pairLink(pair: typeof indexedPairs[number]): DiscoveryLink {
  const entry = featuredPairs[pair.slugs];
  return {
    href: `/compare/${pair.slugs}`,
    title: `${pair.first.name} vs ${pair.second.name}`,
    context: entry.question,
  };
}

export function studiesForGuide(guide: Guide): Study[] {
  return [...new Set(guideCharts.filter(item => item.guide === guide).map(item => item.chart))];
}

export function studiesForPair(first: Compound, second: Compound): Study[] {
  const other = new Set(trialsFor(second.slug, second.claims).map(item => item.chart));
  return trialsFor(first.slug, first.claims).map(item => item.chart).filter(chart => other.has(chart));
}

/** Only filed guide examples, reviewed comparisons, and checked clinical claims create links. */
export function recordDiscovery(record: Compound): DiscoveryGroup[] {
  const studies = trialsFor(record.slug, record.claims).map(item => item.chart);
  const score = (guide: Guide) =>
    Number(guide.examples.some(example => example.record.slug === record.slug)) * 2 +
    Number(studiesForGuide(guide).some(chart => studies.includes(chart)));
  const relatedGuides = guides.filter(guide => guide.records.some(item => item.slug === record.slug))
    .sort((a, b) => score(b) - score(a));
  const namedPairs = new Set(relatedGuides.flatMap(guide => guide.comparisons.map(pair => pair.key)));
  const comparisons = indexedPairs.filter(pair => namedPairs.has(pair.slugs) &&
    (pair.first.slug === record.slug || pair.second.slug === record.slug));
  return [
    { label: "Research questions", links: relatedGuides.map(guideLink) },
    { label: "Clinical trial records", links: studies.map(trialLink) },
    { label: "Related comparisons", links: comparisons.map(pairLink) },
  ].filter(group => group.links.length);
}

export function trialDiscovery(chart: Study): DiscoveryGroup[] {
  return [
    { label: "Research questions", links: guides.filter(guide => studiesForGuide(guide).includes(chart)).map(guideLink) },
    { label: "Compare compound records", links: indexedPairs.filter(pair =>
      chart.arms.includes(pair.first.slug) && chart.arms.includes(pair.second.slug) &&
      studiesForPair(pair.first, pair.second).includes(chart)).map(pairLink) },
  ].filter(group => group.links.length);
}
