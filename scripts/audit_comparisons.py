"""Run after npm run build. Write a per-URL comparison review queue to stdout."""
import csv
import re
import sys
from collections import Counter
from dataclasses import dataclass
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


@dataclass
class Comparison:
    words: int
    linked: bool
    alignment: bool
    description: str
    question: str
    answer: str
    article_grams: set
    answer_grams: set


def shingles(text, names, size):
    for name in sorted(names, key=len, reverse=True):
        text = re.sub(r"(?<!\w)" + re.escape(name) + r"(?!\w)", "compound", text, flags=re.I)
    words = re.findall(r"\w+", text.lower())
    return set(zip(*(words[i:] for i in range(size))))


def inspect(slug):
    html = (root / "compare" / (slug + ".html")).read_text()
    article = html.split("<article data-research-pair=", 1)[1].split("</article>", 1)[0]
    article = article.split(">", 1)[1]
    names = visible(re.search(r"<h1.*?</h1>", article, re.S).group()).split(" vs ", 1)
    description = unescape(re.search(r'<meta name="description" content="([^"]*)"', html).group(1))
    text = visible(article)
    # The first question and adjacent paragraph carry the pair-specific explanation.
    summary = re.search(r"<h2\b[^>]*>(.*?)</h2>\s*<p\b[^>]*>(.*?)</p>", article, re.S)
    if not summary:
        raise ValueError(f"Missing comparison question and answer on {slug}")
    question, answer = map(visible, summary.groups())
    for name in sorted(names, key=len, reverse=True):
        description = description.replace(name, "{name}")
    links = set(re.findall(r'href="/compounds/([^"#]+)#claim-', article))
    return Comparison(len(re.findall(r"\w+", text)), set(slug.split("-vs-")) <= links,
                      "Residue alignment needs" not in text, description, question, answer,
                      shingles(text, names, 5), shingles(answer, names, 3))


def nearest_matches(data, attribute):
    nearest = dict.fromkeys(data, (0, ""))
    for a, b in combinations(data, 2):
        x, y = getattr(data[a], attribute), getattr(data[b], attribute)
        common = len(x & y)
        score = common / (len(x) + len(y) - common) if common else 0
        nearest[a] = max(nearest[a], (score, b))
        nearest[b] = max(nearest[b], (score, a))
    return nearest


data = {slug: inspect(slug) for slug in paths}
nearest = nearest_matches(data, "article_grams")
answers = nearest_matches(data, "answer_grams")
questions = Counter(row.question.casefold() for row in data.values())
writer = csv.writer(sys.stdout)
writer.writerow(["path", "words", "both_claim_links", "alignment", "nearest", "similarity", "review",
                 "question", "answer", "nearest_answer", "answer_similarity"])
counts = Counter()
for slug, row in data.items():
    score, other = nearest[slug]
    answer_score, peer = answers[slug]
    flags = []
    if not row.linked:
        flags.append("missing claim link")
    if score >= 0.80:
        flags.append("high article overlap")
    if questions[row.question.casefold()] > 1:
        flags.append("repeated question")
    if answer_score >= 0.50:
        flags.append("shared answer phrasing")
    counts.update(flags)
    counts["both linked"] += int(row.linked)
    counts["alignment"] += int(row.alignment)
    writer.writerow(["/compare/" + slug, row.words, row.linked, row.alignment, other, round(score, 4),
                     " | ".join(flags), row.question, row.answer, peer, round(answer_score, 4)])
print(len(paths), "pages", len({v.description for v in data.values()}), "description patterns",
      len(questions), "distinct questions", dict(counts), "max article overlap", max(nearest.values()),
      "max answer overlap", max(answers.values()), file=sys.stderr)
