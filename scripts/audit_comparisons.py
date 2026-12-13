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
    article = article.split(">", 1)[1]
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
            "Residue alignment needs" not in text, len(words))


data = {slug: inspect(slug) for slug in paths}
nearest = dict.fromkeys(paths, (0, ""))
for a, b in combinations(paths, 2):
    x, y = data[a][0], data[b][0]
    common = len(x & y)
    score = common / (len(x) + len(y) - common)
    nearest[a] = max(nearest[a], (score, b))
    nearest[b] = max(nearest[b], (score, a))

writer = csv.writer(sys.stdout)
writer.writerow(["path", "words", "both_claim_links", "alignment", "nearest", "similarity", "review"])
counts = Counter()
for slug, (_, _, links, alignment, words) in data.items():
    score, other = nearest[slug]
    flags = []
    if not links and not alignment:
        flags.append("no linked pair evidence or alignment")
    if score >= 0.80:
        flags.append("high overlap")
    counts.update(flags)
    counts["both linked"] += int(links)
    counts["alignment"] += int(alignment)
    writer.writerow(["/compare/" + slug, words, links, alignment, other, round(score, 4), " | ".join(flags)])
print(len(paths), "pages", len({v[1] for v in data.values()}), "description patterns",
      dict(counts), "max overlap", max(nearest.values()), file=sys.stderr)
