import { getCompound } from "./catalog";
import { featuredPairs } from "./featured-pairs";
import { isIndexablePair } from "./compare-pairs";

type Guide = {
  slug: string;
  title: string;
  description: string;
  question: string;
  reading: string;
  pairs: string[];
};

const topics: Guide[] = [
  {
    slug: "glp-1-agonists",
    title: "GLP-1 agonists and related peptides",
    description: "Compare semaglutide, tirzepatide, retatrutide, mazdutide and survodutide by trial comparator, endpoint and follow-up.",
    question: "Which trials allow a direct comparison?",
    reading: "Start with the comparator. In the first example both records point to the same trial. For the weight studies, check who received placebo and when investigators measured weight. A matching percentage across trials can conceal different follow-up periods and analysis methods.",
    pairs: ["semaglutide-vs-tirzepatide", "semaglutide-vs-survodutide", "mazdutide-vs-semaglutide", "retatrutide-vs-semaglutide"],
  },
  {
    slug: "growth-hormone-secretagogues",
    title: "Growth hormone secretagogues",
    description: "Compare GHRP-2, GHRP-6, hexarelin, ipamorelin and CJC-1295 by sequence, study population and measured outcome.",
    question: "What did the investigators measure?",
    reading: "Follow the sequence comparisons first, then check the population in each clinical paper. A peak hormone concentration and the duration of a hormone response answer different questions. Neither measure alone tells us whether symptoms changed.",
    pairs: ["ghrp-2-vs-ghrp-6", "ghrp-6-vs-hexarelin", "cjc-1295-vs-ghrp-6", "ghrp-6-vs-ipamorelin"],
  },
  {
    slug: "research-peptides",
    title: "Research peptides and tissue repair",
    description: "Compare BPC-157, TB-500 and GHK-Cu evidence from molecular identification, fibroblast assays and human studies.",
    question: "What counts as evidence of tissue repair?",
    reading: "Check the molecule tested, the model and the endpoint in that order. Cell migration, collagen synthesis and self-reported pain are distinct observations. To evaluate a claim about healing in people, look for a human study that measured healing in the tissue of interest.",
    pairs: ["bpc-157-vs-tb-500", "ghk-cu-vs-tb-500", "bpc-157-vs-ghk-cu"],
  },
];

export const guides = topics.map(topic => ({
  ...topic,
  path: `/topics/${topic.slug}`,
  comparisons: topic.pairs.map(key => {
    const [first, second] = key.split("-vs-").map(getCompound);
    if (!first || !second || !isIndexablePair(first, second) || !featuredPairs[key]) {
      throw new Error(`Missing guide comparison: ${key}`);
    }
    return { key, first, second };
  }),
}));
