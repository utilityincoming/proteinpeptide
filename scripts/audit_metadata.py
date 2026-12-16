"""Run after npm run build. Write sitemap metadata to stdout as CSV."""
import csv
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree


class Head(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.titles = []
        self.descriptions = []
        self.in_title = False
        self.feed(html.partition("</head>")[0])
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "title":
            self.in_title = True
            self.titles.append("")
        if tag == "meta" and dict(attrs).get("name") == "description":
            self.descriptions.append(dict(attrs).get("content", ""))

    def handle_data(self, data):
        if self.in_title:
            self.titles[-1] += data

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False


root = Path(".next/server/app")
rows = []
for loc in ElementTree.parse(root / "sitemap.xml.body").iterfind(".//{*}loc"):
    path = urlsplit(loc.text).path.strip("/") or "index"
    head = Head((root / (path + ".html")).read_text(encoding="utf-8"))
    if len(head.titles) != 1 or len(head.descriptions) != 1:
        raise ValueError(f"Expected one title and description for {loc.text}")
    rows.append((loc.text, head.titles[0].strip(), head.descriptions[0].strip()))

titles = Counter(title.casefold() for _, title, _ in rows)
descriptions = Counter(desc.casefold() for _, _, desc in rows)
writer = csv.writer(sys.stdout)
writer.writerow(["url", "title", "description", "title_chars", "description_chars", "review"])
counts = Counter()
for url, title, desc in rows:
    checks = {
        "missing text": not title or not desc,
        "duplicate title": titles[title.casefold()] > 1,
        "duplicate description": descriptions[desc.casefold()] > 1,
        "trial title under 50": "/trials/" in url and len(title) < 50,
        "trial description under 140": "/trials/" in url and len(desc) < 140,
        "title over 60": len(title) > 60,
        "description over 160": len(desc) > 160,
    }
    flags = [label for label, applies in checks.items() if applies]
    counts.update(flags)
    writer.writerow([url, title, desc, len(title), len(desc), " | ".join(flags)])
print(len(rows), "pages", dict(counts), file=sys.stderr)
