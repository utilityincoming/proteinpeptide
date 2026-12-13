"""Run after npm run build. Write a per-URL comparison review queue to stdout."""
import csv
import re
import sys
from collections import Counter
from html import unescape
from itertools import combinations
from pathlib import Path
from xml.etree import ElementTree

root = Path(".next/server/app")
paths = [n.text.split("/compare/")[1] for n in
         ElementTree.parse(root / "sitemap.xml.body").iterfind(".//{*}loc")
         if "/compare/" in n.text]


def visible(html):
    html = re.sub(r"<(script|svg|style)\b.*?</\1>", " ", html, flags=re.S)
    return " ".join(unescape(re.sub("<[^>]+>", " ", html)).split())


def inspect(slug):
    html = (root / "compare" / (slug + ".html")).read_text()
    article = html.split("<article data-research-pair=", 1)[1].split("</article>", 1)[0]
    attrs, article = article.split(">", 1)
    coverage = int(re.search(r'data-sequence-coverage="(\d)"', attrs).group(1))
    dedicated = 'data-editorial-answer="true"' in attrs
    alignment = 'aria-label="Alignment of ' in article
    if alignment != ('data-alignment="true"' in attrs):
        raise ValueError(f"Alignment marker does not match rendered viewer for {slug}")
    names = visible(re.search(r"<h1.*?</h1>", article, re.S).group()).split(" vs ", 1)
    description = unescape(re.search(r'<meta name="description" content="([^"]*)"', html).group(1))
    text = visible(article)
    for name in sorted(names, key=len, reverse=True):
        description = description.replace(name, "{name}")
        text = text.replace(name, "compound")
    words = re.findall(r"\w+", text.lower())
    grams = set(zip(*(words[i:] for i in range(5))))
    links = set(re.findall(r'href="/compounds/([^"#]+)#claim-', article))
    return (grams, description, set(slug.split("-vs-")) <= links,
            alignment, len(words), coverage, dedicated)


data = {slug: inspect(slug) for slug in paths}
nearest = dict.fromkeys(paths, (0, ""))
for a, b in combinations(paths, 2):
    x, y = data[a][0], data[b][0]
    common = len(x & y)
    score = common / (len(x) + len(y) - common)
    nearest[a] = max(nearest[a], (score, b))
    nearest[b] = max(nearest[b], (score, a))

# Keep the pre-review cohort fixed so changes in either direction stay visible.
with Path("comparison-audit.csv").open() as baseline:
    previous = {r["Path"]: r for r in csv.DictReader(baseline)}

writer = csv.writer(sys.stdout, lineterminator="\n")
writer.writerow(["path", "class", "previous_review", "previous_similarity", "similarity",
                 "nearest", "words", "both_claim_links", "sequences", "alignment",
                 "dedicated_answer", "review"])
counts = Counter()
for slug, (_, _, links, alignment, words, coverage, dedicated) in data.items():
    score, other = nearest[slug]
    flags = []
    if not links:
        flags.append("missing claim links")
    if coverage < 2:
        flags.append("missing sequence")
    if score >= 0.80:
        flags.append("high overlap")
    counts.update(flags)
    counts["both linked"] += int(links)
    counts["both sequences"] += int(coverage == 2)
    counts["alignment"] += int(alignment)
    counts["dedicated answer"] += int(dedicated)
    path = "/compare/" + slug
    prior = previous.get(path, {})
    if not flags:
        if dedicated:
            flags.append("cited answer")
        elif prior.get("Review group") == "Review relevance and missing structures":
            flags.append("structure and separate studies · check search intent")
        else:
            flags.append("separate source excerpts")
    writer.writerow([path, prior.get("Class"), prior.get("Review group"), prior.get("Overlap after"),
                     round(score, 4), "/compare/" + other, words, links, coverage,
                     alignment, dedicated, " | ".join(flags)])
print(len(paths), "pages", len({v[1] for v in data.values()}), "description patterns",
      dict(counts), "max overlap", max(nearest.values()), file=sys.stderr)
