"""Check the HTTP output of a local production build on port 3951."""
import json
import unittest
from html.parser import HTMLParser
from http.client import HTTPConnection
from urllib.parse import urljoin
from urllib.request import urlopen
from xml.etree import ElementTree

ORIGIN = "https://proteinpeptide.com"
LOCAL = "http://127.0.0.1:3951"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.graph = []
        self.json_text = None
        with urlopen(LOCAL + path, timeout=15) as response:
            self.html = response.read().decode()
        self.feed(self.html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.json_text = []

    def handle_data(self, data):
        if self.json_text is not None:
            self.json_text.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.json_text is not None:
            self.graph.extend(json.loads("".join(self.json_text)).get("@graph", []))
            self.json_text = None


class ProductionSEO(unittest.TestCase):
    def test_closed_search(self):
        for path in ("/story", "/trust", "/compare/insulin-vs-liraglutide"):
            with self.subTest(path=path):
                page = Page(path)
                self.assertFalse(any(attrs.get("id") == "palette-title" for _, attrs in page.tags))
                for text in ("Loading catalog…", "Open catalog filters"):
                    self.assertNotIn(text, page.html)

    def test_comparison_indexation(self):
        with urlopen(LOCAL + "/sitemap.xml", timeout=15) as response:
            urls = {node.text for node in ElementTree.parse(response).iterfind(".//{*}loc")}
        for second, indexable in (("liraglutide", True), ("oxytocin", False)):
            path = "/compare/insulin-vs-" + second
            with self.subTest(path=path):
                page = Page(path)
                robots = [attrs["content"] for tag, attrs in page.tags
                          if tag == "meta" and attrs.get("name") == "robots"]
                self.assertEqual(robots, ["index, follow" if indexable else "noindex, follow"])
                canonicals = [attrs["href"] for tag, attrs in page.tags
                              if tag == "link" and attrs.get("rel") == "canonical"]
                self.assertEqual(canonicals, [ORIGIN + path])
                self.assertEqual(ORIGIN + path in urls, indexable)
                self.assertNotIn(ORIGIN + "/compare/" + second + "-vs-insulin", urls)

    def test_reverse_pair_redirects_permanently(self):
        path = "/compare/liraglutide-vs-insulin"
        connection = HTTPConnection("127.0.0.1", 3951, timeout=15)
        try:
            connection.request("GET", path)
            response = connection.getresponse()
            self.assertIn(response.status, (301, 308))
            self.assertEqual(urljoin(LOCAL + path, response.getheader("Location")),
                             LOCAL + "/compare/insulin-vs-liraglutide")
        finally:
            connection.close()

    def test_medical_page_graph(self):
        for path, slugs in (("/compounds/insulin", ["insulin"]),
                            ("/compare/insulin-vs-liraglutide", ["insulin", "liraglutide"])):
            with self.subTest(path=path):
                nodes = Page(path).graph
                medical, = [n for n in nodes if n["@type"] == "MedicalWebPage"]
                publisher, = [n for n in nodes if n["@type"] == "Organization"]
                for node in (medical, publisher):
                    for key in ("publishingPrinciples", "ethicsPolicy"):
                        self.assertEqual(node[key], ORIGIN + "/trust")
                self.assertIn(ORIGIN + "/method", [c.get("url") for c in medical["citation"]])
                entities = medical["mainEntity"]
                refs = entities if isinstance(entities, list) else [entities]
                expected = {urljoin(ORIGIN, "/compounds/" + slug + "#entity") for slug in slugs}
                self.assertEqual({ref["@id"] for ref in refs}, expected)
                self.assertTrue(expected <= {n.get("@id") for n in nodes})


if __name__ == "__main__":
    unittest.main()
