"""Check the HTTP output of a local production build on port 3951."""
import json
import re
import unittest
from html import unescape
from html.parser import HTMLParser
from http.client import HTTPConnection
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
from urllib.request import urlopen
from xml.etree import ElementTree

ORIGIN = "https://proteinpeptide.com"
LOCAL = "http://127.0.0.1:3951"


SUMMARY_PAGES = (
    "semaglutide", "tirzepatide", "retatrutide", "liraglutide", "bpc-157", "tb-500", "ghk-cu",
    "cjc-1295", "ipamorelin", "tesamorelin", "sermorelin", "melanotan-ii", "bremelanotide",
    "semax", "selank", "mots-c", "thymosin-alpha-1", "hgh", "igf-1", "insulin",
)


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = []
        self.graph = []
        self.json_text = None
        with urlopen(LOCAL + path, timeout=15) as response:
            self.final_url = response.geturl()
            self.robots_headers = response.headers.get_all("X-Robots-Tag", [])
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
            data = json.loads("".join(self.json_text))
            self.graph.extend(data.get("@graph", [data]))
            self.json_text = None


class ProductionSEO(unittest.TestCase):
    def test_trial_metadata(self):
        titles, descriptions = set(), set()
        with urlopen(LOCAL + "/sitemap.xml") as response:
            urls = [n.text for n in ElementTree.parse(response).iterfind(".//{*}loc") if "/trials/" in n.text]
        self.assertTrue(urls)
        for url in urls:
            with self.subTest(url=url):
                page = Page(urlsplit(url).path)
                meta = {a.get("property", a.get("name")): a.get("content") for tag, a in page.tags if tag == "meta"}
                title, = re.findall(r"<title>(.*?)</title>", page.html)
                description = meta["description"]
                self.assertTrue(50 <= len(title) <= 60)
                self.assertTrue(140 <= len(description) <= 160)
                self.assertNotIn(title.casefold(), titles)
                self.assertNotIn(description.casefold(), descriptions)
                titles.add(title.casefold())
                descriptions.add(description.casefold())
                self.assertEqual([a["href"] for tag, a in page.tags if tag == "link" and a.get("rel") == "canonical"], [url])
                self.assertEqual(meta["og:url"], url)
                self.assertEqual(meta["twitter:card"], "summary_large_image")
                for prefix in ("og", "twitter"):
                    self.assertEqual(meta[prefix + ":title"], title)
                    self.assertEqual(meta[prefix + ":description"], description)
                    self.assertTrue(meta[prefix + ":image"].startswith("https://"))
                article, = [n for n in page.graph if n["@type"] == "Article"]
                self.assertEqual(article["headline"], title)
                if url.endswith("/trials/metaod006"):
                    self.assertEqual(article["citation"], "https://jofem.org/index.php/jofem/article/view/157/194")
                else:
                    self.assertRegex(article["citation"], r"^https://pubmed\.ncbi\.nlm\.nih\.gov/\d+/$")

    def test_homepage_controls(self):
        page = Page("/")
        header = page.html.split('<header id="site-header"', 1)[1].split("</header>", 1)[0]
        self.assertEqual(header.count('href="/compare"'), 1)
        by_id = {a["id"]: a for _, a in page.tags if "id" in a}
        search = by_id["home-search"]
        self.assertEqual(search["role"], "combobox")
        self.assertEqual(search["aria-expanded"], "false")
        options = by_id[search["aria-controls"]]
        self.assertEqual(options["role"], "listbox")
        self.assertIn("hidden", options)
        buttons = [a for tag, a in page.tags if tag == "button"]
        self.assertGreaterEqual(sum(a.get("aria-describedby") == "home-search" for a in buttons), 2)
        self.assertIn("catalog-results", by_id)
        self.assertEqual(sum(a.get("aria-controls") == "catalog-results" for a in buttons), 3)
        filters = next(group for group in re.findall(r"<fieldset\b.*?</fieldset>", page.html, re.S)
                       if "Catalog filters" in group)
        self.assertRegex(filters, r"<legend[^>]*>Catalog filters</legend>")
        checks = re.findall(r'<input[^>]*type="checkbox"[^>]*>', filters)
        self.assertEqual(len(checks), 2)
        for check in checks:
            self.assertIn('aria-controls="catalog-results"', check)
        advanced = page.html.split("Advanced filters</summary>", 1)[1].split("</details>", 1)[0]
        self.assertIn("<select", advanced)
        self.assertIn('value="clinical"', advanced)
        self.assertRegex(page.html, r'<p[^>]*role="status"[^>]*>\d+ compounds</p>')

    def test_responsive_hero(self):
        page = Page("/")
        hero = next(a for tag, a in page.tags if tag == "img" and "insulin" in a.get("src", ""))
        self.assertEqual(hero["loading"], "eager")
        self.assertEqual(hero["fetchpriority"], "high")
        self.assertTrue(hero["src"].endswith(".png"))
        sources = [a for tag, a in page.tags if tag == "source" and "insulin" in a.get("srcset", "")]
        for mobile in (False, True):
            variants = [a for a in sources if bool(a.get("media")) == mobile]
            self.assertEqual([a["type"] for a in variants],
                             ["image/avif", "image/webp"] + (["image/png"] if mobile else []))
            widths = {"335w", "704w"} if mobile else {"420w", "640w", "840w", "1260w"}
            for variant in variants if mobile else variants + [hero]:
                self.assertTrue(variant["sizes"])
                candidates = [item.split() for item in variant["srcset"].split(",")]
                self.assertTrue(widths <= {width for _, width in candidates})
                for path, width in candidates:
                    with self.subTest(path=path, width=width):
                        self.assertTrue(path.startswith("/figures/"))
                        with urlopen(LOCAL + path, timeout=10) as response:
                            self.assertEqual(response.headers.get_content_type(),
                                             variant.get("type", "image/png"))
                            self.assertEqual(response.headers.get("Cache-Control"), "public, max-age=86400")
                            self.assertTrue(response.read(1))

    def test_header_navigation(self):
        page = Page("/compounds/semaglutide")
        header = page.html.split('<header id="site-header"', 1)[1].split("</header>", 1)[0]
        destinations = set(re.findall(r'<a\b[^>]* href="([^"]+)"', header))
        self.assertTrue({"/", "/#record", "/tools", "/compare", "/basics", "/complete-proteins", "/story",
                         "/glossary", "/method", "/method#evidence-tiers", "/trust",
                         "/sources", "/topics", "/null-results"} <= destinations)
        for group in ("Menu", "Learn", "Evidence"):
            self.assertIn(f'aria-controls="nav-{group}"', header)
            self.assertIn(f'id="nav-{group}"', header)
        self.assertIn('aria-keyshortcuts="Control+K Meta+K /"', header)

    def test_footer_destinations(self):
        page = Page("/compounds/semaglutide")
        footer = page.html.rsplit("<footer", 1)[1].split("</footer>", 1)[0]
        self.assertIn("For scientific reference and education. Not medical advice.", footer)
        self.assertIn("Scientific Integrity", footer)
        self.assertNotIn("Evidence &amp; Trust", footer)
        self.assertRegex(footer.replace("<!-- -->", ""),
                         r"© [0-9]{4} Protein Peptide · Structure\. Function\. Evidence\.")
        links = re.findall(r'<a\b[^>]* href="([^"]+)"', footer)
        self.assertCountEqual(links, [
            "/", "/#record", "/classes", "/basics", "/complete-proteins", "/cinema", "/glossary", "/explore",
            "/compare", "/clinical-research", "/molecular-reference", "/method",
            "/method#evidence-tiers", "/sources", "/trust", "/story",
            "/trust#publication-history", "#content",
        ])
        for href in links:
            path, _, fragment = href.partition("#")
            target = Page(path) if path else page
            if fragment:
                self.assertIn(fragment, [attrs.get("id") for _, attrs in target.tags])

    def test_cinema_screening(self):
        path = "/cinema/protein-synthesis-1971"
        self.assertIn(f'href="{path}"', Page("/cinema").html)
        page = Page(path)
        self.assertNotIn("iframe", [tag for tag, _ in page.tags])
        self.assertNotIn("VideoObject", [n["@type"] for n in page.graph])
        self.assertIn('href="https://www.youtube.com/watch?v=u9dhO0iCLww"', page.html)
        for code in ("1ASZ", "4V51", "1IBM", "1VY4", "4V7B", "3JBU", "3JAG"):
            self.assertIn(f'href="https://www.rcsb.org/structure/{code}"', page.html)

    def test_footer_removed_pages_remain_available(self):
        # The method article retains a contextual route to null results,
        # independent of global navigation.
        method = Page("/method")
        article = method.html.split("<article", 1)[1].split("</article>", 1)[0]
        self.assertIn('href="/null-results"', article)
        Page("/null-results")
        Page("/brand")

    def test_comparative_molecular_architecture(self):
        for pair, method in (
            ("semaglutide-vs-tirzepatide", "global"),
            ("hgh-vs-hgh-fragment-176-191", "hgh_window"),
            ("igf-1-vs-igf-1-lr3", "igf_domain"),
            ("bremelanotide-vs-melanotan-ii", "global"),
            ("cagrilintide-vs-semaglutide", None),
            ("exenatide-vs-insulin", None),
            ("exenatide-vs-lixisenatide", "global"),
            ("parathyroid-hormone-vs-teriparatide", "pth_window"),
            ("bdnf-vs-ngf", "neurotrophin_cystines"),
            ("bdnf-vs-nt-3", "neurotrophin_cystines"),
            ("ferritin-heavy-vs-ferritin-light", "global"),
            ("sod1-vs-sod3", "global"),
            ("lactoferrin-vs-transferrin", "global"),
            ("apoa1-vs-apoe", None),
            ("tbg-vs-transthyretin", None),
            ("cardiac-troponin-i-vs-cardiac-troponin-t", None),
            ("hemoglobin-alpha-vs-hemoglobin-beta", "global"),
            ("igfbp-1-vs-igfbp-3", "global"),
            ("fgf1-vs-fgf2", "global"),
            ("bdnf-vs-nt-4", "neurotrophin_cystines"),
            ("ngf-vs-nt-3", "neurotrophin_cystines"),
            ("ngf-vs-nt-4", "neurotrophin_cystines"),
            ("nt-3-vs-nt-4", "neurotrophin_cystines"),
            ("insulin-vs-insulin-lispro", "insulin_chains"),
            ("insulin-vs-insulin-glargine", "insulin_chains"),
            ("ghrp-2-vs-ghrp-6", "global"),
            ("insulin-vs-insulin-detemir", "insulin_chains"),
            ("insulin-degludec-vs-insulin-detemir", "insulin_chains"),
            ("leuprolide-vs-triptorelin", "global"),
            ("lanreotide-vs-octreotide", "global"),
            ("cetrorelix-vs-ganirelix", "global"),
            ("goserelin-vs-nafarelin", "global"),
            ("octreotide-vs-pasireotide", None),
            ("selank-vs-semax", None),
        ):
            with self.subTest(pair=pair):
                page = Page("/compare/" + pair)
                block = page.html.split('data-comparative-architecture=""', 1)[1].split("</section>", 1)[0]
                self.assertIn("Comparative molecular architecture", block)
                self.assertIn("own residue scale", block)
                self.assertIn("not evidence of absence", block)
                slugs = pair.split("-vs-")
                self.assertCountEqual(re.findall(r'data-comparison-architecture-record="([^"]+)"', block), slugs)
                for slug in slugs:
                    self.assertIn(f'href="/compounds/{slug}#architecture"', block)
                    record = Page("/compounds/" + slug)
                    ids = {a.get("id") for _, a in record.tags}
                    for anchor in re.findall(r'href="/compounds/' + re.escape(slug) + r'#(claim-[^"]+)"', block):
                        self.assertIn(anchor, ids)
                if method:
                    self.assertIn(f'data-token-comparison="{method}"', block)
                else:
                    self.assertNotIn("data-token-comparison=", block)
                if pair == "bremelanotide-vs-melanotan-ii":
                    self.assertIn("All aligned residue tokens match.", block)
                    self.assertIn("Free C-terminal carboxyl group", block)
                    self.assertIn("C-terminal amide", block)
        self.assertIn("data-comparative-architecture=", Page("/compare/ferritin-heavy-vs-mitochondrial-ferritin").html)
        atlas = Page("/molecular-atlas")
        links = [a["href"] for tag, a in atlas.tags if tag == "a" and "data-atlas-comparison" in a]
        self.assertEqual(len(set(links)), 146)
        with urlopen(LOCAL + "/sitemap.xml") as response:
            urls = {node.text for node in ElementTree.parse(response).iterfind(".//{*}loc")}
        for link in links:
            path, anchor = link.split("#")
            self.assertIn(ORIGIN + path, urls)
            self.assertEqual(anchor, "comparative-architecture")

    def test_architecture_coverage(self):
        for slug in ("insulin-lispro", "insulin-aspart", "insulin-glargine", "ipamorelin",
                     "ghrp-2", "ghrp-6", "hexarelin", "kisspeptin-10"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-coverage="{slug}"', 1)[1].split("</figure>", 1)[0]
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                self.assertIn('data-architecture-reference="sequence"', figure)
        section = Page("/compare/insulin-vs-insulin-glargine").html.split('data-token-comparison="insulin_chains"', 1)[1]
        self.assertIn("Chain A · 21", section)
        self.assertIn("Chain B · 31–32", section)

    def test_structural_provenance(self):
        for slug in ("insulin-glulisine", "insulin-detemir", "insulin-degludec", "leuprolide",
                     "triptorelin", "octreotide", "lanreotide"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-provenance="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn("Structural provenance", figure)
                self.assertIn('data-structural-provenance=""', figure)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                self.assertIn('data-architecture-reference="sequence"', figure)
        self.assertIn("excluding pamoate", Page("/compounds/triptorelin").html)
        self.assertNotIn('data-architecture-provenance=', Page("/compounds/pasireotide").html)

    def test_advanced_peptide_chemistry(self):
        for slug in ("goserelin", "histrelin", "nafarelin", "cetrorelix", "ganirelix", "pasireotide"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-chemistry="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                self.assertIn('data-architecture-reference="sequence"', figure)
                if slug == "pasireotide":
                    self.assertIn('data-backbone-topology="head-to-tail"', figure)
                    self.assertEqual(figure.count('data-backbone-closure="true"'), 1)
                else:
                    self.assertNotIn('data-backbone-topology=', figure)

    def test_named_peptide_architecture(self):
        for slug in ("thymosin-alpha-1", "ll-37", "mots-c", "selank", "semax", "epitalon", "dsip"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-named="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertIn('data-architecture-reference="mass"', figure)
                self.assertNotIn('data-backbone-topology=', figure)
                if slug == "thymosin-alpha-1":
                    self.assertIn("Covalent N-terminal acetyl group", figure)
                else:
                    self.assertIn("free C-terminal carboxyl group", figure)
        for slug in ("adiponectin", "resistin"):
            self.assertIn("data-molecular-architecture=", Page("/compounds/" + slug).html)

    def test_therapeutic_peptide_architecture(self):
        for slug in ("abaloparatide", "cosyntropin", "desmopressin", "etelcalcetide",
                     "exenatide", "glucagon", "linaclotide", "lixisenatide", "plecanatide", "teduglutide", "teriparatide"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-therapeutic="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertIn('data-architecture-reference="mass"', figure)
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                if slug == "etelcalcetide":
                    self.assertIn('data-backbone-conjugate="disulfide"', figure)
                else:
                    self.assertNotIn('data-backbone-conjugate=', figure)

    def test_mature_protein_architecture(self):
        for slug in ("egf", "leptin", "parathyroid-hormone", "fgf21", "prolactin"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-mature="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn("Canonical mature chain with precursor boundaries", figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')

    def test_neurotrophic_architecture(self):
        for slug in ("bdnf", "ngf", "nt-3", "nt-4"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-neurotrophic="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn("Canonical mature chain with precursor boundaries", figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertRegex(figure, r'<time (?i:datetime)="2026-12-28">2026-12-28</time>')
                ids = {a.get("id") for _, a in page.tags}
                for anchor in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(anchor, ids)
                if slug == "nt-3":
                    self.assertIn("claim-nt-3-mature-disulfide", figure)
                    self.assertIn("claim-nt-3-assembly", figure)
                if slug == "nt-4":
                    self.assertIn("claim-nt-4-assembly", figure)

    def test_fgf_architecture(self):
        for slug in ("fgf1", "fgf2", "fgf23"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-fgf="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                if slug == "fgf23":
                    for label in ("Processing site after Arg155", "Cys71–Cys89", "Thr147 and Thr154", "Ser156"):
                        self.assertIn(label, figure)

    def test_igfbp_architecture(self):
        for slug in ("igfbp-1", "igfbp-3"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-igfbp="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertIn("thyroglobulin type-1", figure)
                self.assertEqual(figure.count('data-architecture-feature="bond"'), 9)
                if slug == "igfbp-1":
                    self.assertIn("Rule-based disulfide", figure)
                else:
                    self.assertNotIn("Rule-based disulfide", figure)
                    self.assertIn("Asn89", figure)

    def test_globin_architecture(self):
        for slug, proximal in (("hemoglobin-alpha", "His87"), ("hemoglobin-beta", "His92"), ("myoglobin", "His93"), ("neuroglobin", "His96")):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-globin="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertIn(proximal, figure)
                self.assertEqual(figure.count('data-architecture-feature="bond"'), 1 if slug == "neuroglobin" else 0)
                if slug == "neuroglobin":
                    self.assertIn("Cys46–Cys55", figure)

    def test_identity_architecture(self):
        for slug, bonds in (("calcitonin", 1), ("tb-500", 0), ("humanin", 0), ("shlp2", 0), ("filgrastim", 2), ("follistatin", 18), ("becaplermin", 8), ("dulaglutide", 6), ("epo", 2), ("adiponectin", 0), ("angiotensinogen", 1), ("mitochondrial-ferritin", 0), ("plgf", 3), ("resistin", 5), ("shbg", 2), ("vegf-b", 3), ("vitamin-d-binding-protein", 14), ("interferon-alfa", 2), ("interferon-beta", 1), ("darbepoetin", 2), ("pegfilgrastim", 2), ("palifermin", 0), ("relaxin-1", 3)):
            with self.subTest(slug=slug):
                figure = Page("/compounds/" + slug).html.split(f'data-architecture-identity="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertEqual(figure.count('data-backbone-link="bond"'), bonds)
                if slug in ("calcitonin", "tb-500"):
                    self.assertIn('data-architecture-reference="mass"', figure)
                else:
                    self.assertNotIn('data-architecture-reference="mass"', figure)

    def test_regulatory_architecture(self):
        for slug, markers in (("amh", 1), ("renin", 2)):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-regulatory="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertEqual(figure.count('data-backbone-link="bond"'), 3)
                self.assertEqual(figure.count('data-architecture-feature="marker"'), markers)
                if slug == "amh":
                    self.assertIn("Filed interchain site · Cys74", figure)
                    self.assertIn("prodomain", figure)
                else:
                    self.assertIn("renin-precursor-registry", page.html)
        for slug in ("adiponectin", "resistin"):
            self.assertIn('data-molecular-architecture=', Page("/compounds/" + slug).html)

    def test_cardiac_architecture(self):
        for slug in ("cardiac-troponin-i", "cardiac-troponin-t"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-cardiac="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertEqual(figure.count('data-architecture-feature="marker"'), 5)
                self.assertNotIn('data-backbone-link="bond"', figure)
                if slug.endswith("-i"):
                    self.assertIn("Phosphorylation site (experimental) · Ser22", figure)
                else:
                    self.assertIn("Phosphorylation annotation (by similarity) · Thr203", figure)
        guide = Page("/topics/cardiac-troponin-subunits")
        for term in ("based on similarity", "P19429.txt", "P45379.txt"):
            self.assertIn(term, guide.html)

    def test_hematopoietic_architecture(self):
        for slug, bonds in (("gm-csf", 2), ("il-3", 1), ("kit-ligand", 2), ("thrombopoietin", 2)):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-hematopoietic="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                self.assertEqual(figure.count('data-backbone-link="bond"'), bonds)
                if slug == "kit-ligand":
                    self.assertIn("Soluble chain: mature positions 1–165", figure)
                    self.assertIn("transmembrane 190–212", figure)
                if slug == "il-3":
                    self.assertIn("precision.fda.gov/ginas/app/ui/substances/", figure)
                    self.assertIn("il-3-precursor-registry", page.html)

    def test_carrier_architecture(self):
        for slug, bonds in (("albumin", 17), ("apoa1", 0), ("apoe", 0),
                            ("lactoferrin", 16), ("transferrin", 19), ("tbg", 0), ("transthyretin", 0)):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-carrier="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                paths = re.findall(r'data-backbone-link="bond" d="([^"]+)"', figure)
                self.assertEqual(len(paths), bonds)
                height = float(re.search(r'viewBox="0 0 300 ([\d.]+)"', figure).group(1))
                for path in paths:
                    coordinates = [float(v) for v in re.findall(r'-?\d+(?:\.\d+)?', path)]
                    self.assertTrue(all(0 <= y <= height for y in coordinates[1::2]), path)

    def test_parent_precursor_scope(self):
        for slug, label, count in (("palifermin", "Parent FGF7 precursor", 194), ("becaplermin", "Parent PDGF-B precursor", 241)):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                self.assertIn('data-precursor-scope="parent_protein"', page.html)
                self.assertIn(label, page.html)
                self.assertIn('#claim-' + slug + '-uniprot', page.html)
                self.assertRegex(page.html, rf'{count}(?:<!-- -->)? residues')
        self.assertIn('data-precursor-scope="mapped_precursor"', Page("/compounds/albumin").html)
        self.assertIn('data-precursor-scope="parent_protein"', Page("/molecular-atlas").html)

    def test_backbone_schematic_readability(self):
        albumin = Page("/compounds/albumin").html.split('data-architecture-carrier="albumin"', 1)[1].split("</figure>", 1)[0]
        self.assertEqual(re.findall(r'data-backbone-tick="(\d+)"', albumin), ["1", "200", "400", "585"])
        relaxin = Page("/compounds/relaxin-1").html.split('data-architecture-identity="relaxin-1"', 1)[1].split("</figure>", 1)[0]
        self.assertEqual(relaxin.count("data-backbone-track="), 2)
        self.assertEqual(relaxin.count('data-backbone-link="bond"'), 3)
        atlas = Page("/molecular-atlas").html
        self.assertIn('data-atlas-annotation-count="23"', atlas)
        self.assertIn("Filed annotations (23)", atlas)
        self.assertIn("data-backbone-tick=", atlas)

    def test_redox_architecture(self):
        for slug in ("catalase", "ferritin-heavy", "ferritin-light", "sod1", "sod2", "sod3"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-redox="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn('data-structural-provenance=""', figure)
                self.assertIn('data-architecture-reference="sequence"', figure)
                self.assertNotIn('data-architecture-reference="mass"', figure)
                if slug == "sod2":
                    self.assertIn("Mn-associated His26", figure)
                    self.assertIn("claim-sod2-manganese-sites", figure)

    def test_vascular_signaling_guide(self):
        page = Page("/topics/vascular-signaling-and-melanocortins")
        for term in ("L-citrulline", "15833522", "30770070", "39279185", "nitrates", "No evidence-supported sequence"):
            self.assertIn(term, page.html)

    def test_backbone_review_sources(self):
        for slug, source in (("hgh", "rest.uniprot.org"), ("igf-1-lr3", "files.rcsb.org"),
                             ("insulin-lispro", "dailymed.nlm.nih.gov"), ("tirzepatide", "gsrs.ncats.nih.gov"),
                             ("oxytocin", "pubchem.ncbi.nlm.nih.gov")):
            page = Page("/compounds/" + slug)
            block = page.html.split('data-backbone-review="' + slug + '"', 1)[1].split("</dd>", 1)[0]
            self.assertIn('href="https://' + source + '/', block)
            self.assertIn('dateTime="2026-12-29"'.lower(), block.lower())

    def test_molecular_atlas(self):
        page = Page("/molecular-atlas")
        cards = [a["data-atlas-record"] for tag, a in page.tags if tag == "article" and "data-atlas-record" in a]
        expected = {"hgh", "igf-1", "insulin", "oxytocin", "semaglutide", "tirzepatide", "bpc-157", "ghk-cu",
                    "liraglutide", "retatrutide", "mazdutide", "survodutide", "cagrilintide", "sermorelin",
                    "tesamorelin", "cjc-1295", "aod-9604", "hgh-fragment-176-191", "afamelanotide",
                    "setmelanotide", "bremelanotide", "melanotan-ii", "igf-1-lr3", "igf-1-des",
                    "insulin-lispro", "insulin-aspart", "insulin-glargine", "ipamorelin", "ghrp-2", "ghrp-6",
                    "hexarelin", "kisspeptin-10", "insulin-glulisine", "insulin-detemir", "insulin-degludec",
                    "leuprolide", "triptorelin", "octreotide", "lanreotide",
                    "goserelin", "histrelin", "nafarelin", "cetrorelix", "ganirelix", "pasireotide",
                    "thymosin-alpha-1", "ll-37", "mots-c", "selank", "semax", "epitalon", "dsip",
                    "abaloparatide", "cosyntropin", "desmopressin", "etelcalcetide", "exenatide", "glucagon",
                    "linaclotide", "lixisenatide", "plecanatide", "teduglutide", "teriparatide",
                    "egf", "leptin", "parathyroid-hormone", "fgf21", "prolactin",
                    "bdnf", "ngf", "nt-3", "nt-4", "fgf1", "fgf2", "fgf23", "igfbp-1", "igfbp-3", "hemoglobin-alpha", "hemoglobin-beta", "myoglobin", "neuroglobin", "catalase", "ferritin-heavy", "ferritin-light", "sod1", "sod2", "sod3", "albumin", "apoa1", "apoe", "lactoferrin", "tbg", "transferrin", "transthyretin", "gm-csf", "il-3", "kit-ligand", "thrombopoietin", "cardiac-troponin-i", "cardiac-troponin-t", "amh", "renin", "calcitonin", "tb-500", "humanin", "shlp2", "filgrastim", "follistatin", "becaplermin", "dulaglutide", "epo", "adiponectin", "angiotensinogen", "mitochondrial-ferritin", "plgf", "resistin", "shbg", "vegf-b", "vitamin-d-binding-protein", "interferon-alfa", "interferon-beta", "darbepoetin", "pegfilgrastim", "palifermin", "relaxin-1"}
        self.assertCountEqual(cards, expected)
        graph, = [n for n in page.graph if n["@type"] == "CollectionPage"]
        self.assertCountEqual([part["@id"] for part in graph["hasPart"]],
                              [ORIGIN + "/compounds/" + slug for slug in expected])
        # The initial cards include SVGs. Offscreen cards must still expose
        # their own diagram without JavaScript, independently of the title link.
        diagrams = []
        inline = 0
        current = None
        for tag, attrs in page.tags:
            if tag == "article" and "data-atlas-record" in attrs:
                current = attrs["data-atlas-record"]
            if tag == "svg" and attrs.get("role") == "img" and "backbone architecture" in attrs.get("aria-label", ""):
                diagrams.append(current)
                inline += 1
            if tag == "a" and "data-atlas-diagram" in attrs:
                self.assertEqual(attrs["href"], f"/compounds/{current}#architecture")
                diagrams.append(current)
        self.assertEqual(inline, 6)
        self.assertCountEqual(diagrams, expected)
        links = [a.get("href", "") for tag, a in page.tags if tag == "a" and "data-atlas-monograph" in a]
        self.assertCountEqual(links, ["/compounds/" + slug + "#architecture" for slug in expected])
        self.assertCountEqual([tag for tag, a in page.tags if a.get("aria-controls") == "atlas-results"],
                              ["input", "select", "select", "select", "select", "select", "input"])
        self.assertEqual(sum("data-atlas-topology" in a for _, a in page.tags), len(expected))
        self.assertEqual(sum("data-atlas-provenance" in a for _, a in page.tags), len(expected))
        self.assertEqual(sum(a.get("data-atlas-provenance") == "registry" for _, a in page.tags), 110)
        self.assertEqual(sum(a.get("data-atlas-topology") == "head_to_tail" for _, a in page.tags), 1)
        main_links = [a["href"] for tag, a in page.tags if tag == "a" and "data-atlas-comparison" in a]
        related_links = [a["href"] for tag, a in page.tags if tag == "a" and "data-atlas-related" in a]
        self.assertCountEqual(related_links, main_links * 2)
        self.assertIn("No filed closure annotation does not establish a linear structure.", page.html)
        self.assertIn("not a 3D conformation", page.html)
        for path in ("/molecular-reference", "/tools"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-atlas" for tag, a in Page(path).tags))
        with urlopen(LOCAL + "/llms.txt") as response:
            self.assertIn(ORIGIN + "/molecular-atlas", response.read().decode())

    def test_public_evidence_coverage(self):
        method = Page("/method")
        self.assertTrue(any(a.get("id") == "evidence-coverage" for _, a in method.tags))
        self.assertEqual(sum("data-evidence-coverage" in a for _, a in method.tags), 1)
        self.assertEqual(sum("data-coverage-class" in a for _, a in method.tags), 1)
        self.assertEqual({a["data-coverage-tier"] for _, a in method.tags if "data-coverage-tier" in a},
                         {"reference", "clinical", "preclinical", "third_party", "vendor_reported", "community"})
        self.assertEqual({a["data-coverage-provenance"] for _, a in method.tags if "data-coverage-provenance" in a},
                         {"versioned", "dated", "registry", "reference"})
        records = {a["data-coverage-record"] for _, a in method.tags if "data-coverage-record" in a}
        self.assertEqual(len(records), 125)
        for slug in records:
            self.assertTrue(any(tag == "a" and a.get("href") == "/compounds/" + slug + "#claims" for tag, a in method.tags))
        for path in ("/tools", "/molecular-atlas"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/method#evidence-coverage" for tag, a in Page(path).tags))

    def test_molecular_knowledge_graph(self):
        with urlopen(LOCAL + "/molecular-graph.json") as response:
            self.assertIn("application/json", response.headers.get("Content-Type", ""))
            self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
            graph = json.load(response)
        self.assertEqual(graph["schemaVersion"], 1)
        self.assertEqual(graph["datasetUrl"], ORIGIN + "/molecular-graph.json")
        self.assertEqual(len(graph["nodes"]), 537)
        self.assertEqual(len(graph["edges"]), 852)
        nodes = {node["id"]: node for node in graph["nodes"]}
        self.assertEqual(len(nodes), len(graph["nodes"]))
        self.assertEqual(len({edge["id"] for edge in graph["edges"]}), len(graph["edges"]))
        for edge in graph["edges"]:
            self.assertIn(edge["from"], nodes)
            self.assertIn(edge["to"], nodes)
            for evidence in edge.get("evidence", []):
                self.assertEqual(nodes[evidence]["type"], "reference_claim")
        self.assertEqual(sum(node["type"] == "compound" for node in nodes.values()), 125)
        self.assertEqual(sum(edge["type"] == "molecular_relationship" for edge in graph["edges"]), 19)
        atlas = Page("/molecular-atlas")
        self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-graph.json" and "download" in a for tag, a in atlas.tags))
        self.assertEqual(sum(tag == "button" and "data-graph-load" in a for tag, a in atlas.tags), 1)
        self.assertTrue(any("data-graph-explorer" in a for _, a in atlas.tags))
        self.assertFalse(any("data-graph-loaded" in a or "data-graph-connection" in a for _, a in atlas.tags))
        for path in ("/molecular-reference", "/tools"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-atlas#knowledge-graph" for tag, a in Page(path).tags))
        with urlopen(LOCAL + "/llms.txt") as response:
            self.assertIn(ORIGIN + "/molecular-graph.json", response.read().decode())
        with urlopen(LOCAL + "/sitemap.xml") as response:
            self.assertNotIn(ORIGIN + "/molecular-graph.json", response.read().decode())

    def test_atlas_workspace_navigation(self):
        atlas = Page("/molecular-atlas")
        panels = {"atlas-comparisons", "shared-motifs", "molecular-chemistry", "molecular-forms",
                  "molecular-relationships", "knowledge-graph"}
        details = [a for tag, a in atlas.tags if tag == "details" and "data-workspace-panel" in a]
        self.assertEqual(len(details), 6)
        self.assertEqual({a["data-workspace-panel"] for a in details}, panels)
        for a in details:
            self.assertEqual(a["id"], a["data-workspace-panel"])
            self.assertNotIn("open", a)
        for target in panels | {"atlas-workspace", "atlas-search", "atlas-results"}:
            self.assertEqual(sum(a.get("id") == target for _, a in atlas.tags), 1)
        self.assertLess(atlas.html.index('id="atlas-workspace"'), atlas.html.index('id="atlas-search"'))
        self.assertLess(atlas.html.index('id="atlas-search"'), atlas.html.index('id="atlas-results"'))
        self.assertTrue(any(tag == "a" and a.get("href") == "#atlas-results" for tag, a in atlas.tags))
        self.assertTrue(any(tag == "a" and a.get("href") == "/method#evidence-coverage" for tag, a in atlas.tags))
        for path in ("/tools", "/molecular-reference"):
            hrefs = {a.get("href") for tag, a in Page(path).tags if tag == "a"}
            for target in panels:
                self.assertIn("/molecular-atlas#" + target, hrefs)

    def test_molecular_form_explorer(self):
        with urlopen(LOCAL + "/molecular-forms.json") as response:
            self.assertIn("application/json", response.headers.get("Content-Type", ""))
            self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
            data = json.load(response)
        self.assertEqual(data["schemaVersion"], 1)
        self.assertEqual(data["recordCount"], 125)
        self.assertEqual(len(data["records"]), 125)
        self.assertEqual(sum("mapping" in row for row in data["records"]), 50)
        self.assertEqual(sum("mass" in row for row in data["records"]), 54)
        self.assertEqual(len(data["relationships"]), 19)
        records = {row["slug"]: row for row in data["records"]}
        self.assertEqual(records["hgh"]["residueCount"], 191)
        self.assertEqual(records["hgh-fragment-176-191"]["residueCount"], 16)
        self.assertEqual(records["palifermin"]["precursor"]["kind"], "parent_protein")
        self.assertNotIn("mapping", records["palifermin"])
        for row in records.values():
            self.assertEqual(row["residueCount"], sum(chain["residues"] for chain in row["chains"]))
            if "mapping" in row:
                mapping = row["mapping"]
                self.assertEqual(mapping["end"] - mapping["start"] + 1, row["residueCount"])
                self.assertEqual(mapping["precursorCount"], row["precursor"]["count"])
        atlas = Page("/molecular-atlas")
        self.assertTrue(any(a.get("id") == "molecular-forms" for _, a in atlas.tags))
        self.assertEqual(sum(tag == "button" and "data-form-explorer-open" in a for tag, a in atlas.tags), 1)
        self.assertFalse(any("data-form-explorer-loaded" in a for _, a in atlas.tags))
        self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-forms.json" and "download" in a for tag, a in atlas.tags))
        for path in ("/tools", "/molecular-reference"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-atlas#molecular-forms" for tag, a in Page(path).tags))
        with urlopen(LOCAL + "/llms.txt") as response:
            self.assertIn(ORIGIN + "/molecular-forms.json", response.read().decode())
        with urlopen(LOCAL + "/sitemap.xml") as response:
            self.assertNotIn(ORIGIN + "/molecular-forms.json", response.read().decode())

    def test_molecular_chemistry_explorer(self):
        with urlopen(LOCAL + "/molecular-chemistry.json") as response:
            self.assertIn("application/json", response.headers.get("Content-Type", ""))
            self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
            data = json.load(response)
        self.assertEqual(data["schemaVersion"], 1)
        self.assertEqual(data["recordCount"], 125)
        self.assertEqual(len(data["records"]), 125)
        categories = {item["category"]: item["records"] for item in data["categories"]}
        self.assertEqual(len(categories), 10)
        self.assertEqual(categories["head_to_tail"], 1)
        self.assertEqual(categories["nonstandard"], 27)
        for record in data["records"]:
            source_ids = {source["id"] for source in record["sources"]}
            for observation in record["observations"]:
                self.assertIn(observation["category"], categories)
                self.assertIn(observation["claimId"], source_ids)
        atlas = Page("/molecular-atlas")
        self.assertTrue(any(a.get("id") == "molecular-chemistry" for _, a in atlas.tags))
        self.assertEqual(sum(tag == "button" and "data-chemistry-open" in a for tag, a in atlas.tags), 1)
        self.assertFalse(any("data-chemistry-loaded" in a for _, a in atlas.tags))
        self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-chemistry.json" and "download" in a for tag, a in atlas.tags))
        for path in ("/tools", "/molecular-reference"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-atlas#molecular-chemistry" for tag, a in Page(path).tags))
        with urlopen(LOCAL + "/llms.txt") as response:
            self.assertIn(ORIGIN + "/molecular-chemistry.json", response.read().decode())
        with urlopen(LOCAL + "/sitemap.xml") as response:
            self.assertNotIn(ORIGIN + "/molecular-chemistry.json", response.read().decode())

    def test_shared_motif_explorer(self):
        atlas = Page("/molecular-atlas")
        self.assertTrue(any(a.get("id") == "shared-motifs" for _, a in atlas.tags))
        buttons = [a for tag, a in atlas.tags if tag == "button" and "data-motif-explorer-open" in a]
        self.assertEqual(len(buttons), 1)
        self.assertEqual(buttons[0].get("aria-expanded"), "false")
        self.assertEqual(buttons[0].get("aria-controls"), "shared-motifs-panel")
        self.assertFalse(any("data-motif-explorer-loaded" in a for _, a in atlas.tags))
        for path in ("/tools", "/molecular-reference"):
            self.assertTrue(any(tag == "a" and a.get("href") == "/molecular-atlas#shared-motifs" for tag, a in Page(path).tags))

    def test_atlas_discovery_links(self):
        atlas = Page("/molecular-atlas")
        self.assertTrue(any(a.get("id") == "atlas-search" for _, a in atlas.tags))
        traversal = [a for tag, a in atlas.tags if tag == "a" and "data-atlas-related-record" in a]
        self.assertEqual(len(traversal), 38)
        edge_ids = [a["data-atlas-relationship-edge"] for a in traversal]
        self.assertEqual(len(set(edge_ids)), 19)
        self.assertTrue(all(edge_ids.count(edge) == 2 for edge in set(edge_ids)))
        for a in traversal:
            self.assertEqual(a["href"], "/molecular-atlas#atlas-search?record=" + a["data-atlas-related-record"])
        hgh = Page("/compounds/hgh")
        self.assertTrue(any(a.get("data-atlas-focus") == "hgh" and a.get("href") == "/molecular-atlas#atlas-search?record=hgh" for tag, a in hgh.tags if tag == "a"))
        self.assertTrue(any(a.get("data-atlas-registry-lookup") == "uniprot:P01241" and a.get("href") == "/molecular-atlas#atlas-search?query=UniProtKB+P01241" for tag, a in hgh.tags if tag == "a"))

        comparison = Page("/compare/hgh-vs-hgh-fragment-176-191")
        focuses = {a["data-atlas-focus"]: a.get("href") for tag, a in comparison.tags if tag == "a" and "data-atlas-focus" in a}
        self.assertEqual(focuses, {"hgh":"/molecular-atlas#atlas-search?record=hgh", "hgh-fragment-176-191":"/molecular-atlas#atlas-search?record=hgh-fragment-176-191"})

    def test_registry_identifier_discovery(self):
        atlas = Page("/molecular-atlas")
        registry = [a["data-registry-identifier"] for tag, a in atlas.tags if tag == "a" and "data-registry-identifier" in a]
        self.assertEqual(len(registry), 136)
        self.assertIn("uniprot:P01241", registry)
        self.assertIn("cid:56843331", registry)
        self.assertIn("unii:839I73S42A", registry)
        self.assertIn("pdb:3LRI", registry)
        palifermin = Page("/compounds/palifermin")
        refs = {a["data-registry-identifier"]:a.get("href") for tag, a in palifermin.tags if tag == "a" and "data-registry-identifier" in a}
        self.assertEqual(refs, {"uniprot:P21781":"/compounds/palifermin#claim-palifermin-uniprot", "unii:QMS40680K6":"/compounds/palifermin#claim-palifermin-backbone"})
        self.assertIn("Parent protein reference", palifermin.html)

    def test_molecular_relationships(self):
        def edges(path):
            return [a["data-molecular-relationship"] for _, a in Page(path).tags if "data-molecular-relationship" in a]
        atlas = edges("/molecular-atlas")
        self.assertEqual(len(atlas), 19)
        self.assertEqual(len(set(atlas)), 19)
        self.assertEqual(len(edges("/compounds/insulin")), 6)
        self.assertIn("hgh--hgh-fragment-176-191", edges("/compounds/hgh"))
        self.assertIn("hgh--hgh-fragment-176-191", edges("/compounds/hgh-fragment-176-191"))
        self.assertEqual(edges("/compounds/abaloparatide"), [])
        sources = [a.get("href") for tag, a in Page("/compounds/pegfilgrastim").tags if tag == "a" and "data-relationship-source" in a]
        self.assertIn("/compounds/pegfilgrastim#claim-pegfilgrastim-attachment", sources)
        self.assertIn("/compounds/filgrastim#claim-filgrastim-backbone", sources)

    def test_research_tools_navigation(self):
        routes = {"/compare", "/explore", "/trials", "/clinical-research", "/regulatory",
                  "/molecular-reference", "/sources"}

        def links(page):
            return {a.get("href") for tag, a in page.tags if tag == "a"}

        self.assertIn("/tools", links(Page("/")))
        hub = links(Page("/tools"))
        self.assertTrue(routes <= hub)
        for route in routes:
            with self.subTest(route=route):
                page = Page(route)
                self.assertTrue((routes - {route}) | {"/tools"} <= links(page))
                self.assertTrue(any(a.get("aria-label") == "Research tools"
                                    for tag, a in page.tags if tag == "nav"))
        self.assertIn("/compare/ferritin-heavy-vs-ferritin-light", hub)
        Page("/compare/ferritin-heavy-vs-ferritin-light")
        source = "source-https://pubmed.ncbi.nlm.nih.gov/33567185/"
        self.assertIn("/sources#" + source, hub)
        self.assertIn(source, [a.get("id") for _, a in Page("/sources").tags])

    def test_homepage_molecular_discovery(self):
        html = Page("/").html
        start = html.index('aria-label="Molecular research"')
        self.assertLess(start, html.index('id="record"'))
        nav = html[start:html.index("</nav>", start)]
        self.assertEqual(re.findall(r'href="([^"]+)"', nav), [
            "/molecular-atlas", "/molecular-atlas#atlas-comparisons", "/molecular-atlas#knowledge-graph",
        ])

        atlas = Page("/molecular-atlas")
        ids = {attrs.get("id") for _, attrs in atlas.tags}
        self.assertTrue({"atlas-comparisons", "knowledge-graph"} <= ids)
        records = sum("data-atlas-record" in attrs for _, attrs in atlas.tags)
        pairs = sum("data-atlas-comparison" in attrs for _, attrs in atlas.tags)
        with urlopen(LOCAL + "/molecular-graph.json") as response:
            edges = json.load(response)["edges"]
        labels = re.sub(r"<[^>]+>", "", nav)
        self.assertIn(f"{records} compounds", labels)
        self.assertIn(f"{pairs} pairs", labels)
        self.assertIn(f"{len(edges)} links", labels)

    def test_homepage_discovery(self):
        html = Page("/").html
        self.assertLess(html.index('id="home-search"'), html.index("<h1"))
        self.assertLess(html.index('id="record"'), html.index('id="research-discovery"'))
        self.assertLess(html.index('id="research-discovery"'), html.index('id="tripeptide"'))
        page = Page("/")
        links = {attrs.get("href") for tag, attrs in page.tags if tag == "a"}
        ids = {attrs.get("id") for _, attrs in page.tags}
        self.assertTrue({"tripeptide", "molecular-figure", "record"} <= ids)
        self.assertTrue({"#record", "#molecular-figure", "/classes/metabolic",
                         "/classes/growth-factors", "/classes/endocrine", "/classes/globins",
                         "/compare/semaglutide-vs-tirzepatide", "/topics/glp-1-agonists"} <= links)
        self.assertTrue(any(tag == "form" and attrs.get("action") == "/#record"
                            for tag, attrs in page.tags))
        self.assertEqual(sum(tag == "h1" for tag, _ in page.tags), 1)

    def test_visible_item_lists(self):
        for path, title, size in [("/", "Browse by class", 4), ("/compare", "Clinical comparisons", 5),
                                  ("/compare/insulin-vs-liraglutide", "Compared compounds", 2)]:
            with self.subTest(path=path):
                page = Page(path)
                links = {urljoin(ORIGIN, a["href"]).split("#")[0] for tag, a in page.tags
                         if tag == "a" and "href" in a}
                listing, = [obj for node in page.graph for obj in node.values()
                            if isinstance(obj, dict) and obj.get("@type") == "ItemList" and obj.get("name") == title]
                self.assertEqual(listing["numberOfItems"], size)
                self.assertEqual(len(listing["itemListElement"]), size)
                for i, item in enumerate(listing["itemListElement"], 1):
                    self.assertEqual(item["position"], i)
                    self.assertIn(item["item"], links)

    def test_catalog_preview_evidence(self):
        page = Page("/")
        with urlopen(LOCAL + "/catalog-search") as response:
            records = {entry["slug"]: entry for entry in json.load(response)}
        results = page.html.split('id="catalog-results"', 1)[1].split("</aside>", 1)[0]
        links = re.findall(r'<a [^>]*href="/compounds/([^"/]+)"[^>]*>(.*?)</a>', results, re.S)
        self.assertEqual(len(links), 12)
        for slug, link in links:
            with self.subTest(slug=slug):
                record = records[slug]
                label = unescape(re.sub(r"<[^>]+>", "", link))
                self.assertIn(record["name"], label)
                self.assertIn("Catalog status " + record["market"].replace("_", " ").capitalize(), label)
                evidence = label.split("Evidence", 1)[1]
                expected = "".join(tier.replace("_", " ").capitalize() for tier in record["tiers"])
                self.assertEqual(evidence, expected or "Stub")

    def test_catalog_search_metadata(self):
        page = Page("/")
        self.assertIn("</span> evidence tiers defined", page.html)
        self.assertIn("<title>Protein and peptide catalog — sequences and evidence tiers</title>", page.html)
        site, = [n for n in page.graph if n["@type"] == "WebSite"]
        self.assertEqual(site["potentialAction"]["target"]["urlTemplate"], ORIGIN + "/?q={search_term_string}")

    def test_explorer_initial_results(self):
        with urlopen(LOCAL + "/catalog-search") as response:
            catalog = json.load(response)

        def records(page):
            return [a["data-explorer-record"] for tag, a in page.tags
                    if tag == "li" and "data-explorer-record" in a]

        page = Page("/explore")
        slugs = records(page)
        self.assertCountEqual(slugs, [row["slug"] for row in catalog])
        self.assertNotIn("Loading explorer", page.html)
        self.assertTrue(any(tag == "form" and a.get("action") == "/explore"
                            and a.get("method", "").lower() == "get" for tag, a in page.tags))
        node, = [n for n in page.graph if n.get("@id") == ORIGIN + "/explore"]
        listing = node["mainEntity"]
        self.assertEqual(listing["numberOfItems"], len(slugs))
        self.assertEqual([item["item"] for item in listing["itemListElement"]],
                         [ORIGIN + "/compounds/" + slug for slug in slugs])
        links = {a.get("href") for tag, a in page.tags if tag == "a"}
        self.assertTrue(all("/compounds/" + slug in links for slug in slugs))

        filtered = Page("/explore?kind=protein&tier=reference&tier=clinical&sort=mass")
        expected = [row for row in catalog if row["kind"] == "protein"
                    and {"reference", "clinical"}.issubset(row["tiers"])]
        self.assertTrue(expected)
        self.assertCountEqual(records(filtered), [row["slug"] for row in expected])
        masses = {row["slug"]: row.get("weight", float("inf")) for row in expected}
        self.assertEqual([masses[slug] for slug in records(filtered)], sorted(masses.values()))
        self.assertNotIn("mainEntity", next(n for n in filtered.graph if n.get("@id") == ORIGIN + "/explore"))
        self.assertCountEqual(records(Page("/explore?q=P01241")), ["hgh", "hgh-fragment-176-191"])
        invalid = Page("/explore?minResidues=15&maxResidues=10")
        self.assertFalse(records(invalid))
        self.assertIn("The minimum exceeds the maximum.", invalid.html)

    def test_tool_graphs(self):
        hub = ORIGIN + "/tools"
        routes = ["/tools", "/explore", "/compare", "/molecular-reference",
                  "/trials", "/clinical-research", "/regulatory", "/sources"]
        for path in routes:
            with self.subTest(path=path):
                page = Page(path)
                url = ORIGIN + path
                node, = [n for n in page.graph if n.get("@id") == url]
                self.assertEqual(node["url"], url)
                self.assertEqual(node["isPartOf"]["@id"], ORIGIN + "/#website" if url == hub else hub)
                self.assertEqual(node["publisher"]["@id"], ORIGIN + "/#organization")
                crumbs, = [n for n in page.graph if n.get("@id") == node["breadcrumb"]["@id"]]
                trail = crumbs["itemListElement"]
                self.assertEqual([c["item"] for c in trail], [ORIGIN + "/", hub] + ([] if url == hub else [url]))
                self.assertEqual([c["position"] for c in trail], list(range(1, len(trail) + 1)))
                if url == hub:
                    listing = node["mainEntity"]
                    self.assertEqual(listing["numberOfItems"], len(routes) - 1)
                    self.assertEqual([i["item"] for i in listing["itemListElement"]],
                                     [ORIGIN + route for route in routes[1:]])

    def test_journal_corrections(self):
        for path in ("/compounds/abaloparatide", "/compounds/teriparatide",
                     "/compare/abaloparatide-vs-teriparatide"):
            with self.subTest(path=path):
                page = Page(path)
                links = [a.get("href") for tag, a in page.tags if tag == "a"]
                self.assertIn("https://pubmed.ncbi.nlm.nih.gov/28118431/", links)
                self.assertIn("Figure 3C Kaplan–Meier markers", page.html)
                self.assertIn("new morphometric vertebral fracture counts", page.html)
                self.assertNotIn("whether this correction affects the cited finding", page.html)
        pasireotide = Page("/compounds/pasireotide")
        self.assertIn("https://www.nejm.org/doi/10.1056/NEJMx120051",
                      [a.get("href") for tag, a in pasireotide.tags if tag == "a"])
        self.assertIn("At month 6, 50 of 103 patients", pasireotide.html)
        self.assertIn("median change by month 2", pasireotide.html)
        for path in ("/compounds/thymosin-alpha-1", "/trials/tests"):
            html = Page(path).html
            self.assertIn("0.97 (95% confidence interval 0.76 to 1.24)", html)
            self.assertIn("PMC12123687", html)
        self.assertIn("Higher target (13.5 g/dL) vs Lower target (11.3 g/dL)", Page("/trials/choir").html)
        self.assertIn("Saline placebo spray", Page("/trials/egf-foot-ulcer").html)
        self.assertNotIn("Journal correction", Page("/compounds/insulin-lispro").html)

    def test_passage_disclosure(self):
        trust = Page("/trust")
        self.assertIn("passage-checks", [a.get("id") for _, a in trust.tags])
        self.assertIn("No individual medical reviewer is credited", trust.html)
        self.assertRegex(re.sub(r"<!--.*?-->", "", trust.html), r"\b[0-9]+ of [1-9][0-9]* cited claims")
        record = Page("/compounds/insulin")
        self.assertIn("/trust#passage-checks", [a.get("href") for tag, a in record.tags if tag == "a"])

    def test_profile_lessons(self):
        for slug, pmid, source, example in [
            ("lixisenatide", "27222510", "compound/90472060", "8.5% to 7.9%"),
            ("octreotide", "19704057", "setid=4e2c9856", "14.3 months"),
            ("oxytocin", "29949473", "setid=969d5b35", "14.4% met"),
            ("follistatin", "39895162", "P19883/entry", "31 people"),
            ("hgh-fragment-176-191", "645904", "compound/16131230", "15 + 1 = 16"),
            ("insulin-detemir", "18204830", "compound/16137271", "52% of participants"),
            ("interferon-beta", "9820297", "75483-0", "1.82 and 1.73"),
            ("leuprolide", "21300339", "PMC4271794/#T3", "23 of the 47"),
            ("semax", "32342318", "compound/9811102", "52 healthy volunteers"),
            ("cetrorelix", "16009165", "compound/25074887", "zero early LH surges"),
            ("epitalon", "33280326", "compound/219042", "70% increase"),
            ("thymosin-alpha-1", "39814420", "compound/16130571", "0.77 to 1.27"),
            ("ghrp-2", "15699539", "compound/6918245", "35.9% more"),
            ("semaglutide", "35546450", "compound/56843331", "insulin glargine and metformin"),
            ("teduglutide", "22982184", "compound/16139605", "27 of 43 people"),
            ("triptorelin", "26720025", "compound/25074470", "72.6%"),
            ("insulin-degludec", "28605603", "compound/118984462", "325 of 3,818"),
            ("bpc-157", "34324435", "compound/9941957", "11 of 12 people"),
            ("insulin-aspart", "35546450", "compound/16132418", "0.29 points"),
            ("pasireotide", "24423324", "setid=a0aad470", "31.3% met both"),
            ("hgh", "12679453", "P01241/entry", "6.0% increase"),
            ("insulin", "9000704", "P01308/entry", "two keyboards"),
            ("egf", "29902542", "P01133/entry", "saltwater spray"),
            ("epo", "17108343", "P01588/entry", "125 events"),
            ("interferon-alfa", "8558223", "PMC7428054", "Longer follow-up"),
            ("filgrastim", "1711156", "P09919/entry", "207 people"),
            ("tirzepatide", "34170647", "setid=0818426a", "2.01, 2.24 and 2.30"),
            ("darbepoetin", "19880844", "setid=0fd36cb9", "101 people"),
            ("hexarelin", "15177700", "compound/6918297", "stage 4"),
            ("ipamorelin", "25331030", "compound/9831659", "7.3 hours"),
            ("lanreotide", "25014687", "setid=6e4a41fd", "65.1%"),
            ("insulin-lispro", "9000704", "setid=c8ecbd7a", "32 by 5 gives 6.4"),
            ("dulaglutide", "31189511", "setid=463050bd", "594 of 4,949"),
            ("igf-1", "17192294", "P05019/entry", "5.2 centimeters per year"),
            ("igf-1-lr3", "7561636", "structure/3LRI", "20% to 30%"),
            ("dsip", "1299794", "compound/68816", "25 extra minutes"),
            ("liraglutide", "27295427", "setid=1d18f106", "19 fewer people per 1,000"),
            ("insulin-glargine", "16230722", "setid=3a97c40f", "1.11 percentage points"),
        ]:
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                self.assertIn('href="#lesson"', page.html)
                lesson = page.html.split('id="lesson"', 1)[1].split("</section>", 1)[0]
                self.assertIn(source, lesson)
                self.assertIn(f'https://pubmed.ncbi.nlm.nih.gov/{pmid}/', lesson)
                self.assertIn(f'href="#claim-pmid-{pmid}"', lesson)
                self.assertIn(example, lesson)
                self.assertEqual(lesson.count('name="lesson-choice"'), 2)
                self.assertIn("Put it in your own words", lesson)
        self.assertNotIn('href="#lesson"', Page("/compounds/calcitonin").html)

    def test_growth_hormone_and_insulin_paths(self):
        fragment = "/compare/hgh-vs-hgh-fragment-176-191"
        for path, target in [
            ("/", fragment), ("/", "/topics/insulin-analogs"),
            ("/compounds/hgh", fragment), ("/compounds/hgh-fragment-176-191", fragment),
            ("/compare/ghrp-6-vs-hgh-fragment-176-191", fragment),
            ("/compare/hgh-vs-igf-1-lr3", "/compare/igf-1-vs-igf-1-lr3"),
            ("/compare/insulin-aspart-vs-insulin-degludec", "/compare/insulin-degludec-vs-insulin-glargine"),
        ]:
            with self.subTest(path=path):
                self.assertIn(target, [a.get("href") for tag, a in Page(path).tags if tag == "a"])
        page = Page(fragment)
        self.assertIn("191 − 176 + 1 = 16", page.html)
        self.assertIn("Is HGH fragment 176–191 the same as HGH?", page.html)
        for path, phrase in [
            (fragment, "last 16 amino acids"),
            ("/compare/hgh-vs-igf-1-lr3", "191 amino acids"),
            ("/compare/insulin-aspart-vs-insulin-degludec", "DEVOTE"),
            ("/compare/insulin-degludec-vs-insulin-lispro", "low blood sugar"),
        ]:
            description, = [a["content"] for tag, a in Page(path).tags
                            if tag == "meta" and a.get("name") == "description"]
            self.assertIn(phrase, description)

    def test_editorial_history(self):
        sources = Page("/sources")
        links = {a.get("href") for tag, a in sources.tags if tag == "a"}
        self.assertIn("https://doi.org/10.1042/bj2510095", links)
        self.assertIn("https://pubmed.ncbi.nlm.nih.gov/3390164/#abstract", links)
        for path, anchor in [("/trust", "corrections"), ("/trust", "publication-history"),
                             ("/method", "regulatory")]:
            self.assertIn(anchor, [a.get("id") for _, a in Page(path).tags])
        record = Page("/compounds/hgh")
        self.assertIn("Review history and source checks", record.html)
        self.assertIn("2026-11-30", record.html)

    def test_protein_class_navigation(self):
        directory = {a.get("href") for tag, a in Page("/classes").tags if tag == "a"}
        for category, guide, pair in (
            ("ferritins", "ferritin-subunits", "ferritin-heavy-vs-ferritin-light"),
            ("transferrins", "iron-binding-capacity", "lactoferrin-vs-transferrin"),
            ("albumin-family", "albumin-and-vitamin-d", "albumin-vs-vitamin-d-binding-protein"),
            ("globins", "muscle-and-brain-globins", "myoglobin-vs-neuroglobin"),
            ("antioxidant-enzymes", "superoxide-and-peroxide", "catalase-vs-sod1"),
            ("cardiac-troponins", "cardiac-troponin-subunits", "cardiac-troponin-i-vs-cardiac-troponin-t"),
        ):
            with self.subTest(category=category):
                path = "/classes/" + category
                self.assertIn(path, directory)
                page = Page(path)
                links = [a.get("href") for tag, a in page.tags if tag == "a"]
                self.assertIn("/topics/" + guide, links)
                self.assertIn("/compare/" + pair, links)
                collection, = [n for n in page.graph if n["@type"] == "CollectionPage"]
                parts = {n["@id"] for n in collection["hasPart"]}
                for slug in pair.split("-vs-"):
                    self.assertIn(ORIGIN + "/compounds/" + slug, parts)
                if len(parts) == 2:
                    self.assertEqual(links.count("/compare/" + pair), 1)

    def test_research_analytics_markers(self):
        compound = Page("/compounds/semaglutide")
        markers = {(a.get("data-research-link"), a.get("href")) for tag, a in compound.tags if tag == "a"}
        self.assertTrue(any(placement in ("preview", "expanded") and href == "/trials/step-1"
                            for placement, href in markers))
        self.assertIn(("guide_index", "/topics"), markers)
        self.assertTrue(any(tag == "a" and "data-research-section" in a and a.get("href") == "#architecture"
                            for tag, a in compound.tags))
        self.assertTrue(any(tag == "a" and a.get("data-architecture-reference") == "feature"
                            for tag, a in compound.tags))
        self.assertTrue(any(tag == "details" and a.get("data-research-disclosure") == "architecture_sequence"
                            for tag, a in compound.tags))
        guide = Page("/topics/glp-1-agonists")
        self.assertTrue(any(tag == "a" and a.get("data-research-link") == "guide_trial"
                            and a.get("href", "").startswith("/trials/") for tag, a in guide.tags))
        trial = Page("/trials/surpass-2")
        self.assertTrue(any(tag == "a" and a.get("data-research-link") == "trial_record"
                            and a.get("href", "").startswith("/compounds/semaglutide#claim-") for tag, a in trial.tags))
        pair = Page("/compare/semaglutide-vs-tirzepatide")
        self.assertTrue(any(tag == "a" and a.get("data-research-link") == "preview"
                            and a.get("href") == "/trials/surpass-2" for tag, a in pair.tags))

    def test_research_discovery_paths(self):
        def discovery_links(path):
            html = Page(path).html
            self.assertIn('data-research-discovery=""', html, path)
            nav = html.split('data-research-discovery=""', 1)[1].split("</nav>", 1)[0]
            return set(re.findall(r'href="([^"]+)"', nav))

        compound = discovery_links("/compounds/semaglutide")
        self.assertTrue({"/topics/glp-1-agonists", "/trials/step-1", "/trials/surpass-2",
                         "/compare/semaglutide-vs-tirzepatide"} <= compound)
        shared = discovery_links("/compare/semaglutide-vs-tirzepatide")
        self.assertEqual(shared, {"/trials/surpass-2", "/trials/surmount-5"})
        trial = discovery_links("/trials/surpass-2")
        self.assertIn("/compare/semaglutide-vs-tirzepatide", trial)
        guide = Page("/topics/glp-1-agonists")
        self.assertIn('aria-label="Clinical trial records"', guide.html)
        guide_nav = guide.html.split('aria-label="Clinical trial records"', 1)[1].split("</nav>", 1)[0]
        self.assertTrue(re.findall(r'href="/trials/[^"]+"', guide_nav))
        with urlopen(LOCAL + "/sitemap.xml") as response:
            urls = {n.text for n in ElementTree.parse(response).iterfind(".//{*}loc")}
        for path in compound | shared | trial:
            self.assertIn(ORIGIN + path, urls)

    def test_evidence_guides(self):
        with urlopen(LOCAL + "/sitemap.xml") as response:
            urls = {n.text for n in ElementTree.parse(response).iterfind(".//{*}loc")}
        with urlopen(LOCAL + "/llms.txt") as response:
            topics = response.read().decode().split("## Topics", 1)[1].split("## Compounds", 1)[0]
        self.assertCountEqual(
            [line.split("](", 1)[1].split(")", 1)[0] for line in topics.splitlines() if line.startswith("- [")],
            [url for url in urls if url.startswith(ORIGIN + "/topics/")],
        )
        index = Page("/topics")
        self.assertIn(ORIGIN + "/topics", urls)
        collection, = [n for n in index.graph if n["@type"] == "CollectionPage"]
        guide_urls = [url for url in urls if url.startswith(ORIGIN + "/topics/")]
        self.assertCountEqual([part["@id"] for part in collection["hasPart"]], guide_urls)
        self.assertCountEqual(
            [ORIGIN + a["href"] for tag, a in index.tags
             if tag == "a" and a.get("href", "").startswith("/topics/")],
            guide_urls,
        )
        self.assertIn('id="guide-results"', index.html)
        self.assertCountEqual([tag for tag, a in index.tags if a.get("aria-controls") == "guide-results"],
                              ["input", "select"])
        claim_ids = {}
        directory = {a.get("href") for tag, a in Page("/compare").tags if tag == "a"}
        for slug, count in (("glp-1-agonists", 4), ("growth-hormone-secretagogues", 4),
                            ("research-peptides", 3), ("insulin-analogs", 5),
                            ("melanocortin-agonists", 4), ("mitochondrial-peptides", 3),
                            ("growth-factors", 4), ("reproductive-peptides", 3), ("immune-signaling", 2),
                            ("insulin-trial-endpoints", 2), ("incretin-sequences", 2),
                            ("metabolic-trial-design", 2), ("growth-hormone-sequences", 3),
                            ("fragments-and-variants", 2), ("endocrine-trial-definitions", 3),
                            ("insulin-time-action", 2),
                            ("ghrh-vs-ghrp", 2),
                            ("peptide-half-life", 2),
                            ("ferritin-subunits", 1),
                            ("mitochondrial-iron-storage", 1),
                            ("adult-hemoglobin", 1),
                            ("hemoglobin-and-myoglobin", 1),
                            ("superoxide-dismutase-locations", 1),
                            ("iron-binding-capacity", 1),
                            ("albumin-and-vitamin-d", 1),
                            ("muscle-and-brain-globins", 1),
                            ("superoxide-and-peroxide", 1),
                            ("cardiac-troponin-subunits", 1),
                            ("apolipoproteins", 1),
                            ("thyroid-hormone-carriers", 1),
                            ("blood-cell-colonies", 1),
                            ("nt3-and-nt4", 1),
                            ("vascular-growth-factor-isoforms", 1),
                            ("igf-binding-proteins", 1),
                            ("acidic-and-basic-fgf", 1),
                            ("glucose-uptake-and-tolerance", 1),
                            ("amh-and-shbg", 1),
                            ("renin-and-angiotensinogen", 1),
                            ("adipokines", 1),
                            ("blood-cell-development", 1),
                            ("neurotrophins", 1),
                            ("reproductive-hormone-precursors", 1),
                            ("phosphate-hormones", 1),
                            ("promid-and-clarinet", 1),
                            ("glucagon-crossover-trial", 1),
                            ("weekly-trial-measures", 1),
                            ("fractures-and-hormone-endpoints", 1),
                            ("predictors-and-outcomes", 1),
                            ("peptide-sequence-identity", 2),
                            ("blood-cell-protein-modifications", 2),
                            ("award-6-noninferiority", 1),
                            ("constipation-trial-endpoints", 1),
                            ("reproductive-study-timing", 2),
                            ("fragment-vs-analog", 2),
                            ("research-use-only", 2),
                            ("reading-registry-records", 2),
                            ("primary-endpoint-not-met", 1),
                            ("corrected-trial-reports", 1),
                            ("no-difference-vs-equivalence", 2)):
            with self.subTest(topic=slug):
                path = "/topics/" + slug
                self.assertIn(ORIGIN + path, urls)
                self.assertIn(path, directory)
                page = Page(path)
                collection, = [n for n in page.graph if n["@type"] == "CollectionPage"]
                self.assertEqual(collection["url"], ORIGIN + path)
                self.assertEqual(len(collection["hasPart"]), count)
                self.assertTrue(any(n["@type"] == "BreadcrumbList" for n in page.graph))
                links = [a.get("href", "") for tag, a in page.tags if tag == "a"]
                self.assertNotIn(path, links)
                # Each comparison cites two claims. Each worked example links to one more.
                examples = 3 if slug in ("primary-endpoint-not-met", "no-difference-vs-equivalence", "corrected-trial-reports") else 0
                self.assertEqual(sum("#claim-" in link for link in links), count * 2 + examples)
                for link in links:
                    if "#claim-" in link:
                        record, anchor = link.split("#")
                        if record not in claim_ids:
                            claim_ids[record] = {a.get("id") for _, a in Page(record).tags}
                        self.assertIn(anchor, claim_ids[record], link)
                for pair in collection["hasPart"]:
                    route = pair["@id"].removeprefix(ORIGIN)
                    self.assertIn(route, links)
                    self.assertIn(path, [a.get("href") for tag, a in Page(route).tags if tag == "a"])

    def test_history_milestones(self):
        story = Page("/story").html
        for path, year in [("/compounds/insulin", "1923"), ("/compounds/oxytocin", "1955"),
                           ("/glossary", "1958")]:
            target = f"milestone-{year}"
            section = story.split(f'id="{target}"', 1)[1].split("</li>", 1)[0]
            question = re.search(r"<h2[^>]*>(.*?)</h2>", section)[1]
            main = Page(path).html.split("<main", 1)[1].split("</main>", 1)[0]
            self.assertRegex(main, rf'href="/story#{target}"[^>]*>{re.escape(question)}</a>')

    def test_history_and_crawler_routes(self):
        connection = HTTPConnection("127.0.0.1", 3951, timeout=15)
        try:
            connection.request("GET", "/history")
            response = connection.getresponse()
            self.assertEqual(response.status, 308)
            self.assertEqual(urljoin(LOCAL, response.getheader("Location")), LOCAL + "/story")
        finally:
            connection.close()
        with urlopen(LOCAL + "/robots.txt") as response:
            robots = response.read().decode()
            self.assertIn("Allow: /", robots)
            self.assertIn("Sitemap: " + ORIGIN + "/sitemap.xml", robots)
        with urlopen(LOCAL + "/sitemap.xml") as response:
            root = ElementTree.parse(response).getroot()
            urls = [n.text for n in root.iterfind(".//{*}loc")]
            for entry in root:
                self.assertTrue(entry.findtext("{*}lastmod"), entry.findtext("{*}loc"))
                path = entry.findtext("{*}loc").removeprefix(ORIGIN)
                if not path.startswith(("/compare/", "/compounds/")):
                    self.assertRegex(entry.findtext("{*}lastmod"), r"^\d{4}-\d{2}-\d{2}$")
        self.assertEqual(len(urls), len(set(urls)))
        self.assertNotIn(ORIGIN + "/history", urls)
        self.assertIn(ORIGIN + "/story", urls)
        with urlopen(LOCAL + "/catalog-search") as response:
            catalog = json.load(response)
        self.assertEqual({u for u in urls if "/compounds/" in u},
                         {ORIGIN + "/compounds/" + c["slug"] for c in catalog if c["verified"]})

    def test_research_discovery(self):
        home = Page("/").html
        block, examples = home.split('id="research-discovery"', 1)[1].split("</nav>", 1)
        with urlopen(LOCAL + "/sitemap.xml") as response:
            charts = sum("/trials/" in node.text for node in ElementTree.parse(response).iterfind(".//{*}loc"))
        directory = Page("/clinical-research").html.split('id="clinical-charts"', 1)[1].split("</details>", 1)[0]
        profile_links = re.findall(r'href="(/compounds/[^"]+#clinical-chart)"', directory)
        self.assertEqual(len(set(profile_links)), 53)
        charts += len(profile_links)
        guides = sum(tag == "a" and attrs.get("href", "").startswith("/topics/")
                     for tag, attrs in Page("/topics").tags)
        text = re.sub(r"<[^>]*>", "", block)
        self.assertIn(f"Clinical charts ({charts})", text)
        self.assertIn(f"Evidence guides ({guides})", text)
        self.assertIn('href="/compounds/semaglutide#clinical-chart"', examples.split("</section>", 1)[0])
        self.assertEqual(re.findall(r'href="([^"]+)"', block), [
            "/clinical-research?chart=1", "/compare#clinical-comparisons", "/topics", "/tools",
        ])

    def test_basics_directory_and_terms(self):
        page = Page("/basics")

        def guide_links(document):
            return [attrs["href"] for tag, attrs in document.tags
                    if tag == "a" and attrs.get("href", "").startswith("/topics/")]

        self.assertCountEqual(guide_links(page), guide_links(Page("/topics")))
        terms, = [node for node in page.graph if node["@type"] == "DefinedTermSet"]
        self.assertCountEqual([term["name"] for term in terms["hasDefinedTerm"]], [
            "Amino acid", "Peptide bond", "Oligopeptide", "Polypeptide", "Protein",
            "N-terminus", "C-terminus", "Disulfide bridge", "Post-translational modification",
            "Tertiary structure",
        ])
        sections = [attrs["id"] for tag, attrs in page.tags if tag == "section" and "id" in attrs]
        for term in terms["hasDefinedTerm"]:
            self.assertEqual(term["@type"], "DefinedTerm")
            self.assertIn(term["url"], [ORIGIN + "/basics#" + section for section in sections])
            self.assertIn('href="#' + urlsplit(term["url"]).fragment + '"', page.html)
        crumbs, = [node for node in page.graph if node["@type"] == "BreadcrumbList"]
        self.assertEqual([item["name"] for item in crumbs["itemListElement"]],
                         ["Home", "Learn", "Protein and peptide basics"])
        faq, = [node for node in page.graph if node["@type"] == "FAQPage"]
        self.assertEqual(len(faq["mainEntity"]), 7)
        for question in faq["mainEntity"]:
            self.assertIn(">" + question["name"] + "</h2>", page.html)
            self.assertIn(">" + question["acceptedAnswer"]["text"] + "</p>", page.html)

    def test_basics_catalog_links(self):
        page = Page("/basics")
        links = [urlsplit(a["href"]) for tag, a in page.tags if tag == "a" and "href" in a]
        filters = [parse_qs(link.query) for link in links if link.path == "/" and link.fragment == "record" and link.query]
        self.assertCountEqual(filters, [
            {"maxResidues": ["10"]}, {"minResidues": ["11"], "maxResidues": ["50"]}, {"minResidues": ["51"]},
        ])
        for link in links:
            if link.path.startswith("/compounds/") and link.fragment:
                self.assertIn(link.fragment, [a.get("id") for _, a in Page(link.path).tags], link.path)
        with urlopen(LOCAL + "/catalog-search") as response:
            records = {record["slug"]: record for record in json.load(response)}
        scale = page.html.split('id="chain-length"', 1)[1].split("</figure>", 1)[0]
        scale = unescape(re.sub(r"<[^>]*>", "", scale))
        for slug in ("oxytocin", "exenatide", "insulin", "hgh"):
            record = records[slug]
            self.assertIn(str(record["count"]) + " residues", scale)
            if "weight" in record:
                self.assertIn(f'{record["weight"]:,} g/mol', scale)

    def test_comparison_guide_preview(self):
        nav = Page("/compare").html.split('<nav aria-label="Evidence guides"', 1)[1].split("</nav>", 1)[0]
        preview, more = nav.split("<details", 1)
        self.assertIn('href="/topics"', preview)
        self.assertNotIn("open", more.split(">", 1)[0])
        self.assertEqual(len(re.findall(r'href="/topics/', preview)), 3)
        self.assertCountEqual(
            re.findall(r'href="(/topics/[^"]+)"', nav),
            [a["href"] for tag, a in Page("/topics").tags
             if tag == "a" and a.get("href", "").startswith("/topics/")],
        )

    def test_trial_charts(self):
        for slug, trial, pmid, values in (
            ("abaloparatide", "ACTIVE", "27533157", ["0.6%", "4.2%"]),
            ("calcitonin", "PROOF", "10996576", ["17.8%", "25.9%"]),
            ("plecanatide", "CIC3", "28169285", ["21.0%", "19.5%", "10.2%"]),
            ("goserelin", "POEMS", "25738668", ["8%", "22%"]),
            ("teriparatide", "Vertebral fracture trial", "11346808", ["5%", "4%", "14%"]),
            ("lanreotide", "CLARINET", "25014687", ["65.1%", "33.0%"]),
            ("palifermin", "Transplant trial", "15602019", ["63%", "98%"]),
            ("pegfilgrastim", "Docetaxel trial", "15718314", ["1%", "17%"]),
            ("octreotide", "PROMID", "19704057", ["14.3 months", "6 months"]),
            ("pasireotide", "Acromegaly trial", "24423324", ["31.3%", "19.2%"]),
            ("filgrastim", "G-CSF trial", "1711156", ["40%", "77%"]),
            ("insulin-degludec", "DEVOTE", "28605603", ["8.5%", "9.3%"]),
            ("insulin-detemir", "52-week trial", "18204830", ["7.2%", "7.1%"]),
            ("insulin-glulisine", "GetGoal Duo-2", "27222510", ["7.2%", "7.2%", "7.0%"]),
            ("dulaglutide", "REWIND", "31189511", ["12.0%", "13.4%"]),
            ("exenatide", "EXSCEL", "28910237", ["11.4%", "12.2%"]),
            ("lixisenatide", "ELIXA", "26630143", ["13.4%", "13.2%"]),
            ("semaglutide", "STEP 1", "33567185", ["−14.9%", "−2.4%"]),
            ("tirzepatide", "SURPASS-2", "34170647", ["−2.01 pp", "−2.24 pp", "−2.30 pp", "−1.86 pp"]),
            ("liraglutide", "LEADER", "27295427", ["13.0%", "14.9%"]),
        ):
            with self.subTest(slug=slug):
                html = Page("/compounds/" + slug).html
                figure = html.split(f'data-trial="{trial}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn(f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/", figure)
                self.assertEqual(re.findall(r"<strong[^>]*>([^<]+)</strong>", figure), values)

    def test_clinical_chart_destinations(self):
        with urlopen(LOCAL + "/catalog-search") as response:
            catalog = json.load(response)
        for row in catalog:
            with self.subTest(slug=row["slug"]):
                self.assertEqual(row["hasChart"], bool(row.get("chartTrial")))
                if row["hasChart"]:
                    page = Page("/compounds/" + row["slug"])
                    targets = [tag for tag, attrs in page.tags if attrs.get("id") == "clinical-chart"]
                    self.assertEqual(targets, ["section"])
                    self.assertIn(f'data-trial="{row["chartTrial"]}"', page.html)
        self.assertNotIn('id="clinical-chart"', Page("/compounds/tb-500").html)

    def test_study_disclosures(self):
        with urlopen(LOCAL + "/catalog-search") as response:
            chart_slugs = [row["slug"] for row in json.load(response) if row["hasChart"]]
        self.assertTrue(chart_slugs)
        for slug in chart_slugs:
            with self.subTest(slug=slug):
                html = Page("/compounds/" + slug).html.replace("<!-- -->", "")
                card = html.split('aria-labelledby="summary-title"', 1)[1].split("</section>", 1)[0]
                before, disclosure = card.split("<details", 1)
                self.assertIn("Limits of the evidence", before)
                self.assertNotIn(" open", disclosure.split(">", 1)[0])
                summary, body = disclosure.split("</summary>", 1)
                self.assertIn("Study details", summary)
                if slug in ("ghk-cu", "semax", "sod1", "tbg"):
                    self.assertIn("Sample size unavailable in abstract", summary)
                    self.assertNotRegex(summary, r"[0-9,]+ participants")
                else:
                    self.assertRegex(summary, r"[0-9,]+ participants")
                body = body.split("</details>", 1)[0]
                self.assertEqual(re.findall(r"<dt[^>]*>([^<]+)</dt>", body),
                                 ["Population", "Study design", "Endpoint", "Chart limits"])
                if slug == "insulin-glulisine":
                    self.assertIn("https://clinicaltrials.gov/study/NCT01768559#results", body)
        self.assertNotIn("Study details", Page("/compounds/tb-500").html)

    def test_trial_endpoints_and_group_order(self):
        for slug, endpoint, groups in (
            ("lanreotide", "alive without tumor progression at 24 months", ["Lanreotide", "Placebo"]),
            ("palifermin", "grade 3 or 4 oral mucositis within 28 days", ["Palifermin", "Placebo"]),
            ("pegfilgrastim", "febrile neutropenia during docetaxel", ["Pegfilgrastim", "Placebo"]),
            ("octreotide", "Median time to tumor progression", ["Long-acting octreotide", "Placebo"]),
            ("pasireotide", "normal IGF-1 and growth hormone below 2.5 μg/L",
             ["Long-acting pasireotide", "Long-acting octreotide"]),
            ("filgrastim", "at least one episode", ["Recombinant methionyl G-CSF", "Placebo"]),
            ("insulin-degludec", "Only the first event counted", ["Insulin degludec", "Insulin glargine U100"]),
            ("insulin-detemir", "Mean HbA1c at the end", ["Insulin detemir", "Insulin glargine"]),
            ("insulin-glulisine", "26 weeks after randomization",
             ["Lixisenatide", "Insulin glulisine (once daily)", "Insulin glulisine (three times daily)"]),
        ):
            with self.subTest(slug=slug):
                html = Page("/compounds/" + slug).html
                figure = html.split("data-trial=", 1)[1].split("</figure>", 1)[0]
                self.assertIn(endpoint, figure)
                rows = figure.split("<strong")
                for group, row in zip(groups, rows[:-1], strict=True):
                    self.assertIn(group, row)

    def test_cardiovascular_chart_context(self):
        for slug, group, endpoint, follow_up in (
            ("dulaglutide", "Dulaglutide", "unknown cause", "5.4 years"),
            ("exenatide", "Extended-release exenatide", "nonfatal stroke", "3.2 years"),
            ("lixisenatide", "Lixisenatide", "hospitalization for unstable angina", "25 months"),
        ):
            with self.subTest(slug=slug):
                html = Page("/compounds/" + slug).html
                figure = html.split("data-trial=", 1)[1].split("</figure>", 1)[0]
                self.assertIn(endpoint, figure)
                self.assertIn(follow_up, figure)
                self.assertLess(figure.index(group), figure.index("Placebo"))

    def test_ferritin_chains_and_evidence_gaps(self):
        for chain, values in (("heavy", ("534.2", "336.9", "374.8")),
                              ("light", ("52.5", "50.6", "97.9"))):
            page = Page("/compounds/ferritin-" + chain)
            chart = page.html.split('id="clinical-chart"', 1)[1].split("</figure>", 1)[0]
            for value in values:
                self.assertIn(value + " ng/mg", chart)
            self.assertIn("17275395", chart)
            self.assertIn("25599955", page.html)
        for slug, pmid in (("igf-1-des", "7536201"), ("igf-1-lr3", "33587816"),
                           ("tb-500", "42876687"), ("hgh-fragment-176-191", "35783198")):
            page = Page("/compounds/" + slug)
            self.assertIn(f'href="https://pubmed.ncbi.nlm.nih.gov/{pmid}/"', page.html)
            self.assertNotIn('id="clinical-chart"', page.html)
            self.assertNotIn('id="tier-clinical"', page.html)

    def test_null_results(self):
        page = Page("/null-results")
        links = {a.get("href") for tag, a in page.tags if tag == "a"}
        for slug, pmid in (("thymosin-alpha-1", "23327199"), ("thymosin-alpha-1", "39814420"),
                           ("darbepoetin", "19880844"), ("exenatide", "28910237"),
                           ("ipamorelin", "25331030"), ("ll-37", "34687253"),
                           ("desmopressin", "31397969"), ("ghk-cu", "16847171")):
            self.assertIn(f"/compounds/{slug}#claim-pmid-{pmid}", links)
        self.assertIn("Journal correction", page.html)
        self.assertIn("Corrected hazard ratio 0.97", page.html)

    def test_molecular_architecture_pilot(self):
        for slug in ("hgh", "igf-1", "insulin", "oxytocin", "semaglutide",
                     "tirzepatide", "bpc-157", "ghk-cu"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                figure = page.html.split(f'data-architecture-pilot="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn("Molecular architecture", figure)
                self.assertIn("not a 3D conformation", figure)
                self.assertIn("Inspect backbone sequence by chain", figure)
                ids = {attrs.get("id") for _, attrs in page.tags}
                for frag in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(frag, ids)
                self.assertIn("Not filed for this molecular form." if slug == "ghk-cu" else "g/mol", figure)
        self.assertNotIn("data-architecture-pilot=", Page("/compounds/retatrutide").html)

    def test_molecular_architecture_expansion(self):
        with_mass = ("sermorelin", "cjc-1295", "aod-9604", "hgh-fragment-176-191",
                     "afamelanotide", "setmelanotide", "bremelanotide", "melanotan-ii")
        without_mass = ("liraglutide", "retatrutide", "mazdutide", "survodutide", "cagrilintide",
                        "tesamorelin", "igf-1-lr3", "igf-1-des")
        for slug in with_mass + without_mass:
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                self.assertNotIn("data-architecture-pilot=", page.html)
                self.assertIn(f'data-molecular-architecture="{slug}"', page.html)
                figure = page.html.split(f'data-architecture-expansion="{slug}"', 1)[1].split("</figure>", 1)[0]
                self.assertIn("not a 3D conformation", figure)
                self.assertIn("Inspect backbone sequence by chain", figure)
                self.assertIn("g/mol" if slug in with_mass else "Not filed for this molecular form.", figure)
                ids = {attrs.get("id") for _, attrs in page.tags}
                for frag in re.findall(r'href="#(claim-[^"]+)"', figure):
                    self.assertIn(frag, ids)
                if slug in ("bremelanotide", "melanotan-ii"):
                    self.assertIn('data-architecture-feature="ring"', figure)
                    self.assertIn("Solid arcs denote cited cyclic links.", figure)
                    self.assertNotIn("Dashed lines denote cited disulfide links.", figure)
        self.assertIn("data-molecular-architecture=", Page("/compounds/mitochondrial-ferritin").html)

    def test_mass_caveats_are_visible(self):
        for slug, claim, note in (("insulin-aspart", "insulin-aspart-pubchem", "takes its mass from the label"),
                                  ("leuprolide", "leuprolide-identity", "describe the free base")):
            with self.subTest(slug=slug):
                item = Page("/compounds/" + slug).html.split(f'<li id="claim-{claim}"', 1)[1].split("</li>", 1)[0]
                self.assertIn(note, item)

    def test_adaptive_profiles(self):
        for slug, lead in (("semaglutide", "clinical"), ("bpc-157", "structure"), ("ghrp-6", "structure"),
                           ("ferritin-heavy", "structure"), ("igf-1-des", "structure")):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                self.assertIn(f'data-profile-layout="{lead}"', page.html)
                ids = {attrs.get("id") for _, attrs in page.tags}
                self.assertTrue({"overview", "architecture", "claims", "sources", "related"} <= ids)
                # Pages with a summary always lead with the chart, so BPC-157 no longer fits here.
                if slug in ("semaglutide", "ghrp-6"):
                    self.assertEqual(page.html.index('id="summary-title"') <
                                     page.html.index('id="architecture"'), lead == "clinical")
                if slug == "semaglutide":
                    chart = page.html.split("<figure", 1)[1].split("</figure>", 1)[0]
                    self.assertIn("−14.9%", chart.replace("<!-- -->", ""))
                    self.assertIn("−2.4%", chart.replace("<!-- -->", ""))

    def test_summary_pages(self):
        titles, descriptions = set(), set()
        for slug in SUMMARY_PAGES:
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                titles.add(re.search(r"<title>(.*?)</title>", page.html)[1])
                descriptions.add(re.search(r'<meta name="description" content="([^"]*)"', page.html)[1])
                # TB-500 has no human result to chart, and some records have no lesson.
                finding = "evidence-summary" if slug == "tb-500" else "clinical-chart"
                order = ["compound-opening", finding, "architecture", "claims",
                         *(["lesson"] if 'id="lesson"' in page.html else []), "sources", "related"]
                places = [page.html.index(f'id="{anchor}"') for anchor in order]
                self.assertEqual(places, sorted(places))
                nav = page.html.split('aria-label="On this record"', 1)[1].split("</nav>", 1)[0]
                self.assertEqual(re.findall(r'href="#([^"]+)"', nav), order * 2)
                ids = [attrs.get("id") for _, attrs in page.tags]
                self.assertEqual(ids.count("compound-opening"), 1)
                summary = page.html.split('id="compound-opening"', 1)[1].split("</section>", 1)[0]
                for label in ("What it is", "U.S. status", "Best human evidence", "What’s unknown"):
                    self.assertIn(label, summary)
                cited = re.findall(r'href="#(claim-[^"]+)"', summary)
                self.assertTrue(cited)
                self.assertTrue(set(cited) <= set(ids))
        self.assertEqual((len(titles), len(descriptions)), (20, 20))
        # Other records keep the lesson first and the opening paragraph.
        other = Page("/compounds/octreotide").html
        self.assertLess(other.index('id="lesson"'), other.index('id="clinical-chart"'))
        self.assertIn('<p id="compound-opening"', other)

    def test_review_and_empty_tiers(self):
        for slug in ("tb-500", "bpc-157", "semaglutide", "ghk-cu", "retatrutide"):
            with self.subTest(slug=slug):
                page = Page("/compounds/" + slug)
                medical, = [n for n in page.graph if n["@type"] == "MedicalWebPage"]
                self.assertIn(medical["lastReviewed"], [a.get("datetime") for t, a in page.tags if t == "time"])
                # A lesson or summary edit changes the page without renewing the clinical review.
                reviewed = {"tb-500": "2026-12-28", "retatrutide": "2026-12-14", "bpc-157": "2026-12-16",
                            "ghk-cu": "2026-12-16", "semaglutide": "2026-12-27"}
                self.assertEqual(medical["lastReviewed"], reviewed[slug])
                modified = {"semaglutide": "2026-12-27", "retatrutide": "2026-12-28", "tb-500": "2026-12-28"}
                self.assertEqual(medical["dateModified"], modified.get(slug, "2026-12-26"))
                self.assertIn("Evidence summary", page.html)
                ids = {attrs.get("id") for tag, attrs in page.tags}
                self.assertEqual("tier-clinical" in ids, slug != "tb-500")
                self.assertIn("tier-preclinical", ids)
                self.assertIn("tier-reference", ids)
                for tier in ["REF", "CLIN", "PRE", "3P", "VEN", "COMM"]:
                    self.assertIn(">" + tier + "<", page.html)
                self.assertNotIn("Placeholder citation", page.html)

    def test_residue_titles_render_on_server(self):
        for path in ("/compounds/bpc-157", "/compare/ghrp-2-vs-ghrp-6"):
            html = Page(path).html
            self.assertNotIn("<title></title>", html)
            self.assertIn(" · 1 · ", html)

    def test_closed_search(self):
        for path in ("/story", "/trust", "/compare/insulin-vs-liraglutide"):
            with self.subTest(path=path):
                page = Page(path)
                self.assertFalse(any(attrs.get("id") == "palette-title" for _, attrs in page.tags))
                for text in ("Loading catalog…", "Open catalog filters"):
                    self.assertNotIn(text, page.html)

    def test_cited_targets(self):
        label = "Primary mechanism / target"
        self.assertNotIn(label, Page("/compare/insulin-vs-liraglutide").html)
        for pair, sources in (
            ("egf-vs-follistatin", ["follistatin#claim-fst-uniprot"]),
            ("cagrilintide-vs-semaglutide", ["cagrilintide#claim-pmid-40609154"]),
            ("retatrutide-vs-tirzepatide", ["retatrutide#claim-pmid-35985340",
                                           "tirzepatide#claim-tirzepatide-mounjaro"]),
        ):
            row = Page("/compare/" + pair).html.split(label, 1)[1].split("</tr>", 1)[0]
            self.assertEqual(row.count("Not recorded"), 2 - len(sources))
            for source in sources:
                self.assertIn('href="/compounds/' + source + '"', row)

    def test_editorial_graphs(self):
        for path in ("/", "/classes", "/glossary", "/method", "/trust", "/basics", "/story", "/complete-proteins", "/null-results"):
            with self.subTest(path=path):
                page = Page(path)
                node, = [n for n in page.graph if n.get("@id") == ORIGIN + path]
                if path in ("/basics", "/story"):
                    self.assertEqual(node["@type"], "FAQPage")
                    self.assertTrue(node["mainEntity"])
                    for question in node["mainEntity"]:
                        self.assertEqual(question["@type"], "Question")
                        self.assertTrue(question["name"].strip())
                        self.assertEqual(question["acceptedAnswer"]["@type"], "Answer")
                        self.assertTrue(question["acceptedAnswer"]["text"].strip())
                elif path in ("/method", "/trust", "/complete-proteins", "/null-results"):
                    self.assertEqual(node["@type"], "WebPage")
                else:
                    self.assertEqual(node["@type"], "CollectionPage")
                if path == "/classes":
                    links = {ORIGIN + a["href"] for tag, a in page.tags
                             if tag == "a" and a.get("href", "").startswith("/classes/")}
                    self.assertCountEqual([part["@id"] for part in node["hasPart"]], links)

    def test_sitemap_metadata(self):
        with urlopen(LOCAL + "/sitemap.xml") as response:
            entries = ElementTree.parse(response).getroot()
        # Reuse the metadata requests to audit links in the initial HTML.
        class_comparisons = []
        record_links = {}
        destinations = set()
        edges = {}
        targets = {}
        fragments = set()
        atlas_records = set()
        atlas_queries = set()
        registry_labels = {"uniprot": "UniProtKB", "cid": "PubChem CID", "unii": "GSRS UNII", "pdb": "PDB"}
        pair_headings = set()
        titles = set()
        descriptions = set()
        for entry in entries:
            url = entry.findtext("{*}loc")
            path = url.removeprefix(ORIGIN) or "/"
            with self.subTest(path=path):
                page = Page(path)
                for host in ("americanpeptide.org", "americanpeptide.com", "melanocortin.com"):
                    self.assertNotIn(host, page.html)
                meta = {a.get("property") or a.get("name"): a.get("content")
                        for tag, a in page.tags if tag == "meta"}
                self.assertEqual(url, ORIGIN + path)
                self.assertEqual(page.final_url, LOCAL + path)
                canonical = [a["href"] for tag, a in page.tags
                             if tag == "link" and a.get("rel") == "canonical"]
                self.assertEqual(canonical, [ORIGIN if path == "/" else url])
                node, = [n for n in page.graph if n.get("@id") == url]
                self.assertEqual(node["url"], url)
                self.assertEqual(node["description"], meta["description"])
                self.assertEqual(node["dateModified"], entry.findtext("{*}lastmod"))
                self.assertEqual(node["publisher"]["@id"], ORIGIN + "/#organization")
                self.assertEqual(node["inLanguage"], "en")
                if path != "/":
                    crumbs, = [n for n in page.graph if n["@type"] == "BreadcrumbList"]
                    self.assertEqual(node["breadcrumb"]["@id"], crumbs["@id"])
                    trail = crumbs["itemListElement"]
                    self.assertGreaterEqual(len(trail), 2)
                    self.assertEqual(trail[-1]["item"], url)
                    for position, step in enumerate(trail, 1):
                        self.assertEqual(step["position"], position)
                        self.assertTrue(step["name"].strip())
                        link = urlsplit(step["item"])
                        self.assertEqual(link.scheme + "://" + link.netloc, ORIGIN)
                        destinations.add((path, link.path))
                        if link.fragment:
                            fragments.add((path, link.path, link.fragment))
                directives = page.robots_headers + [
                    a.get("content", "") for tag, a in page.tags
                    if tag == "meta" and a.get("name", "").lower() in ("robots", "googlebot")
                ]
                for directive in directives:
                    self.assertNotRegex(directive.lower(), r"\b(noindex|nofollow|none)\b")
                self.assertEqual(sum(tag == "h1" for tag, _ in page.tags), 1, path)
                ids = [a["id"] for _, a in page.tags if a.get("id")]
                targets[path] = set(ids)
                self.assertEqual(len(ids), len(targets[path]), "Repeated HTML id")
                if path == "/molecular-atlas":
                    atlas_records.update(a["data-atlas-record"] for tag, a in page.tags if tag == "article" and "data-atlas-record" in a)
                    for tag, a in page.tags:
                        if tag == "a" and "data-registry-identifier" in a:
                            kind, value = a["data-registry-identifier"].split(":", 1)
                            atlas_queries.add(registry_labels[kind] + " " + value)
                if path.startswith("/compare/"):
                    heading, = re.findall(r"<h1[^>]*>(.*?)</h1>", page.html, re.S)
                    self.assertNotIn(heading, pair_headings)
                    pair_headings.add(heading)
                    pair = path.removeprefix("/compare/").replace("-vs-", ",")
                    nav = page.html.split('aria-label="Comparison sections"', 1)[1].split("</nav>", 1)[0]
                    sections = ("clinical-studies", "comparative-architecture", "attributes", "structural-comparison")
                    self.assertEqual(re.findall(r'href="#([^"]+)"', nav), [key for key in sections if key in ids])
                    for row, target in (("claims", "claims"), ("residues", "architecture")):
                        cells = page.html.split(f'id="attribute-{row}"', 1)[1].split("</tr>", 1)[0]
                        values = re.findall(r"<td\b[^>]*>(.*?)</td>", cells, re.S)
                        self.assertEqual(len(values), 2)
                        for slug, value in zip(pair.split(","), values):
                            if "Not recorded" not in value:
                                self.assertIn(f'href="/compounds/{slug}#{target}"', value)
                    self.assertTrue(any(tag == "form" and attrs.get("action") == "/compare"
                                        and attrs.get("method", "").lower() == "get" for tag, attrs in page.tags))
                    self.assertEqual([attrs.get("value") for tag, attrs in page.tags
                                      if tag == "input" and attrs.get("name") == "compounds"], [pair])
                edges[path] = set()
                for tag, attrs in page.tags:
                    if tag != "a" or not attrs.get("href") or "download" in attrs:
                        continue
                    link = urlsplit(urljoin(url, attrs["href"]))
                    if link.netloc != urlsplit(ORIGIN).netloc:
                        continue
                    destination = link.path or "/"
                    if destination == "/compare":
                        self.assertNotIn("compounds", parse_qs(link.query, keep_blank_values=True), path)
                    destinations.add((path, destination))
                    if path.startswith("/classes/") and destination.startswith("/compare/"):
                        class_comparisons.append(destination)
                    if link.fragment:
                        fragments.add((path, destination, link.fragment))
                    if not link.query and "nofollow" not in attrs.get("rel", "").lower().split():
                        edges[path].add(destination)
                self.assertEqual(meta["og:url"].rstrip("/"), url.rstrip("/"))
                self.assertNotEqual(meta["og:title"], "Protein Peptide")
                self.assertEqual(meta["og:site_name"], "Protein Peptide")
                self.assertTrue(meta["og:type"])
                self.assertEqual(meta["twitter:card"], "summary_large_image")
                title, = re.findall(r"<title>(.*?)</title>", page.html.partition("</head>")[0])
                self.assertTrue(title.strip())
                self.assertLessEqual(len(unescape(title)), 60, title)
                self.assertLessEqual(len(meta["description"]), 160, meta["description"])
                self.assertNotIn(unescape(title).casefold(), titles)
                titles.add(unescape(title).casefold())
                self.assertTrue(meta["description"])
                self.assertNotIn(meta["description"].casefold(), descriptions)
                descriptions.add(meta["description"].casefold())
                if path.startswith(("/compare/", "/compounds/")):
                    medical, = [n for n in page.graph if n["@type"] == "MedicalWebPage"]
                    entities = [n for n in page.graph if n.get("@id", "").endswith("#entity")]
                    self.assertEqual(len(entities), 2 if path.startswith("/compare/") else 1)
                    for entity in entities:
                        kind = entity["@type"]
                        types = kind if isinstance(kind, list) else [kind]
                        self.assertIn("MolecularEntity", types)
                        self.assertFalse({"Drug", "Product"}.intersection(types), entity["@id"])
                        for key in ("offers", "review", "aggregateRating"):
                            self.assertNotIn(key, entity)
                    self.assertEqual(medical["description"], meta["description"])
                    self.assertEqual(medical["image"], meta["og:image"].split("?")[0])
                    self.assertEqual(medical["dateModified"], entry.findtext("{*}lastmod"))
                if path.startswith("/compare/"):
                    self.assertEqual(meta["og:description"], meta["description"])
                    self.assertEqual(meta["twitter:description"], meta["description"])
                    self.assertTrue(any(href.startswith("/classes/") for href in edges[path]))
                    # The tier row names a source type. Keep that caveat beside it.
                    table = page.html.split('id="attributes"', 1)[1].split("</section>", 1)[0]
                    self.assertIn("Highest evidence tier", table)
                    self.assertIn("The highest tier says nothing about how well a compound works.", table)
                    self.assertNotIn("weight not recorded", page.html)
                    article, = [n for n in page.graph if n["@type"] == "Article"]
                    for key in ("publisher", "description", "image", "inLanguage"):
                        self.assertEqual(article[key], medical[key])
                    self.assertEqual(article["dateModified"], entry.findtext("{*}lastmod"))
                    self.assertIn("<title>" + meta["og:title"] + "</title>", page.html)
                elif not path.startswith("/compounds/"):
                    self.assertEqual(meta["og:description"], meta["description"])
                    self.assertEqual(meta["twitter:title"], meta["og:title"])
                    self.assertTrue(meta["og:image"])
                    self.assertTrue(meta["twitter:image"])

                if path.startswith("/classes/"):
                    self.assertIn(">" + meta["og:title"] + "</h1>", unescape(page.html))
                if path.startswith("/compounds/"):
                    self.assertIn("record-backbone", ids)
                    self.assertEqual([a.get("href") for tag, a in page.tags
                                      if tag == "use" and a.get("href") == "#record-backbone"], ["#record-backbone"])
                    # Compare the header with the evidence actually rendered on each record.
                    summary = page.html.split('aria-label="Cited claims by evidence tier"', 1)[1].split("</nav>", 1)[0]
                    counts = {}
                    for tag, attrs in page.tags:
                        key = attrs.get("id", "")
                        if tag == "li" and key.startswith("tier-"):
                            current_tier = key
                            counts[current_tier] = 0
                        if tag == "li" and key.startswith("claim-"):
                            counts[current_tier] += 1
                    self.assertEqual(re.findall(r'href="#(tier-[^"]+)"', summary), list(counts))
                    for tier, count in counts.items():
                        link = summary.split(f'href="#{tier}"', 1)[1].split("</a>", 1)[0]
                        self.assertIn(f">{count}</span>", link)
                    self.assertIn(f'>{sum(counts.values())} cited claim', summary.replace("<!-- -->", ""))
                    self.assertGreaterEqual(len(meta["description"]), 100)
                    section = page.html.split('id="related"', 1)[1].split("</section>", 1)[0]
                    links = re.findall(r'href="(/compounds/[^"#?]+)"', section)
                    self.assertNotIn(path, links)
                    self.assertEqual(len(links), len(set(links)))
                    self.assertLessEqual(len(links), 6)
                    record_links[path] = links

        records = {path for path in targets if path.startswith("/compounds/")}
        self.assertEqual(set(record_links), records)
        self.assertEqual({link for links in record_links.values() for link in links}, records)
        self.assertIn("/compounds/tirzepatide", record_links["/compounds/semaglutide"][:3])
        self.assertIn("/compounds/igf-1-lr3", record_links["/compounds/igf-1-des"][:3])

        # Each pair belongs to one class and should appear there exactly once.
        self.assertCountEqual(class_comparisons, [p for p in targets if p.startswith("/compare/")])

        # Each record should lead directly to every comparison that includes it.
        for path in targets:
            if path.startswith("/compare/"):
                for slug in path.removeprefix("/compare/").split("-vs-"):
                    source = "/compounds/" + slug
                    self.assertIn(path, edges[source], (source, path))

        # Guides may cite a reviewed pair that stays out of search. Nothing else may link to one.
        unindexed = {(source, destination) for source, destination in destinations
                     if source.startswith("/topics/") and destination.startswith("/compare/")
                     and destination not in targets}
        for path in sorted({destination for _, destination in unindexed}):
            with self.subTest(path=path):
                self.assertUnindexedComparison(path)
        for source, destination in sorted(destinations - unindexed):
            self.assertIn(destination, targets, (source, destination))
        for source, destination in unindexed:
            edges[source].discard(destination)
        for source, destination, fragment in sorted(fragments):
            # The atlas has a single client-side view namespace. Generated deep links
            # must name exactly one filed record or checked registry query, and the
            # actual search region must exist. Other fragments remain literal IDs.
            if destination == "/molecular-atlas" and fragment.startswith("atlas-search?"):
                self.assertIn("atlas-search", targets[destination])
                params = parse_qs(fragment.partition("?")[2], keep_blank_values=True, strict_parsing=True)
                self.assertIn(set(params), ({"record"}, {"query"}), (source, destination, fragment))
                key, = params
                value, = params[key]
                self.assertIn(value, atlas_records if key == "record" else atlas_queries, (source, destination, fragment))
            else:
                self.assertIn(unquote(fragment), targets.get(destination, set()), (source, destination, fragment))
        for path in ("/clinical-research", "/explore", "/regulatory", "/molecular-reference"):
            self.assertTrue(any(link.startswith("/compounds/") for link in edges[path]), path)

        topics = {path for path in edges if path.startswith("/topics/")}
        for record in records:
            self.assertTrue(edges[record] & topics, record)
        for path in topics:
            self.assertIn("/topics", edges[path])
            for record in edges[path] & records:
                self.assertIn(path, edges[record], (record, path))
            # Fragment links such as the skip link also resolve to this path.
            related = (edges[path] & topics) - {path}
            self.assertTrue(related, path)
            for other in related:
                self.assertIn(path, edges[other], (other, path))

        # Verify discovery from the homepage without relying on JS or query URLs.
        reached = {"/"}
        for _ in range(2):
            reached |= {link for path in reached for link in edges[path]}
        self.assertEqual(reached, set(targets))

    def test_comparison_payload(self):
        # Leave room for directory growth while preventing full catalog hydration.
        with urlopen(LOCAL + "/compare") as response:
            self.assertLess(len(response.read()), 450_000)
        with urlopen(LOCAL + "/catalog-search") as response:
            catalog = json.load(response)
        for item in catalog:
            path = "/comparison-data/" + item["slug"]
            with self.subTest(path=path), urlopen(LOCAL + path) as response:
                self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
                self.assertEqual(json.load(response)["slug"], item["slug"])

    def test_step_and_surpass_comparison(self):
        page = Page("/compare/semaglutide-vs-tirzepatide")
        section = page.html.split('id="clinical-studies"', 1)[1].split("</section>", 1)[0]
        for term in ("SURMOUNT-5", "40353578", "NCT05822830", "week 72", "−20.2%", "−13.7%"):
            self.assertIn(term, section)
        self.assertIn("only <strong>SURPASS-2</strong> directly compared", section)
        self.assertLess(section.index("Placebo-controlled"), section.index("Head-to-head"))
        rows = re.findall(r"<tbody>(.*?)</tbody>", section, re.S)
        for row, expected in zip(rows, [
            ("Comparison", "Semaglutide vs placebo", "tirzepatide groups"),
            ("Population", "1,961", "1,879"),
            ("Duration", "68 weeks", "40 weeks"),
            ("Primary endpoints", "at least 5%", "change in HbA1c"),
            ("Limitations", "did not include tirzepatide", "knew the assignments"),
        ], strict=True):
            label, left, right = expected
            self.assertIn(label, row)
            a, b = re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)
            self.assertIn(left, a)
            self.assertIn(right, b)
        for slug, pmid in (("semaglutide", "33567185"), ("tirzepatide", "34170647")):
            self.assertIn(f'/compounds/{slug}#clinical-chart', section)
            self.assertIn(f'https://pubmed.ncbi.nlm.nih.gov/{pmid}/', section)
        self.assertNotIn('id="clinical-studies"', Page("/compare/insulin-vs-liraglutide").html)

    def test_rewind_and_leader_comparison(self):
        page = Page("/compare/dulaglutide-vs-liraglutide")
        section = page.html.split('id="clinical-studies"', 1)[1].split("</section>", 1)[0]
        self.assertIn("prevent a direct ranking", section)
        self.assertIn("AWARD-6", section)
        self.assertEqual(section.count("Placebo-controlled"), 2)
        self.assertLess(section.index("REWIND"), section.index("LEADER"))
        rows = re.findall(r"<tbody>(.*?)</tbody>", section, re.S)
        for row, (left, right) in zip(rows, [
            ("Dulaglutide vs placebo", "Liraglutide vs placebo"),
            ("9,901", "9,340"),
            ("5.4 years", "3.8 years"),
            ("unknown cause", "Time to the first"),
            ("annual event rates", "each type of event"),
        ], strict=True):
            a, b = re.findall(r"<td[^>]*>(.*?)</td>", row, re.S)
            self.assertIn(left, a)
            self.assertIn(right, b)
        for slug, pmid in (("dulaglutide", "31189511"), ("liraglutide", "27295427")):
            self.assertIn(f'/compounds/{slug}#clinical-chart', section)
            self.assertIn(f'https://pubmed.ncbi.nlm.nih.gov/{pmid}/', section)
            self.assertIn(f'/compounds/{slug}#claim-pmid-25018121', page.html)

    def test_clinical_comparison_directory(self):
        html = Page("/compare").html.split('id="clinical-comparisons"', 1)[1].split("</section>", 1)[0]
        links = re.findall(r'href="/compare/([^"]+)#clinical-studies"', html)
        pairs = {
            "exenatide-vs-lixisenatide": ("28910237", "26630143", "3.2 years", "25 months", "GetGoal-X"),
            "insulin-degludec-vs-insulin-detemir": ("28605603", "18204830", "Event-driven", "52 weeks", "Neither directly"),
            "octreotide-vs-pasireotide": ("19704057", "24423324", "67 progressions", "12 months", "acromegaly trial"),
        }
        self.assertCountEqual(links, [*pairs, "semaglutide-vs-tirzepatide", "dulaglutide-vs-liraglutide"])
        for pair, (a, b, left, right, context) in pairs.items():
            with self.subTest(pair=pair):
                section = Page("/compare/" + pair).html.split('id="clinical-studies"', 1)[1].split("</section>", 1)[0]
                self.assertIn(context, section)
                rows = re.findall(r"<tbody>(.*?)</tbody>", section, re.S)
                self.assertEqual(len(rows), 5)
                self.assertLess(rows[2].index(left), rows[2].index(right))
                for slug, pmid in zip(pair.split("-vs-"), (a, b), strict=True):
                    self.assertIn(f"/compounds/{slug}#clinical-chart", section)
                    card = Page("/compounds/" + slug).html.split('id="clinical-chart"', 1)[1].split("</section>", 1)[0]
                    self.assertIn(f'href="/compare/{pair}#clinical-studies"', card)
                    self.assertIn(f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/", section)

    def test_comparison_cards(self):
        page = Page("/compare/insulin-vs-liraglutide")
        meta = {a.get("property") or a.get("name"): a.get("content")
                for tag, a in page.tags if tag == "meta"}
        self.assertEqual(meta["og:type"], "article")
        for key in ("og:title", "twitter:title"):
            self.assertEqual(meta[key], "Insulin vs Liraglutide · Protein Peptide")
        self.assertIn("?", meta["og:description"])
        self.assertIn('href="/classes/metabolic"', page.html)
        self.assertIn('href="/method#evidence-tiers"', page.html)

    def assertUnindexedComparison(self, path):
        page = Page(path)
        self.assertEqual(page.final_url, LOCAL + path)
        self.assertEqual([a["content"] for tag, a in page.tags
                          if tag == "meta" and a.get("name") == "robots"], ["noindex, follow"])
        self.assertEqual([a["href"] for tag, a in page.tags
                          if tag == "link" and a.get("rel") == "canonical"], [ORIGIN + path])
        return page

    def test_comparison_indexation(self):
        with urlopen(LOCAL + "/sitemap.xml", timeout=15) as response:
            urls = {node.text for node in ElementTree.parse(response).iterfind(".//{*}loc")}
        for first, second, reviewed, indexable in (
            ("semaglutide", "tirzepatide", True, True),
            ("apoa1", "insulin-lispro", True, False),
            ("insulin", "liraglutide", True, False),
            ("insulin", "oxytocin", False, False),
        ):
            path = f"/compare/{first}-vs-{second}"
            with self.subTest(path=path):
                page = Page(path)
                robots = [attrs["content"] for tag, attrs in page.tags
                          if tag == "meta" and attrs.get("name") == "robots"]
                self.assertEqual(robots, ["index, follow" if indexable else "noindex, follow"])
                canonicals = [attrs["href"] for tag, attrs in page.tags
                              if tag == "link" and attrs.get("rel") == "canonical"]
                self.assertEqual(canonicals, [ORIGIN + path])
                self.assertEqual(ORIGIN + path in urls, indexable)
                # Every reviewed pair keeps its visual comparison and guide links.
                self.assertEqual("Structure and evidence coverage" in page.html, reviewed)
                self.assertEqual('aria-label="Evidence guides"' in page.html, reviewed)
                for slug in (first, second):
                    self.assertIn(f'href="/compounds/{slug}"', page.html)
                self.assertNotIn(ORIGIN + f"/compare/{second}-vs-{first}", urls)

    def test_unindexed_comparison_keeps_its_answer(self):
        path = "/compare/apoa1-vs-insulin-lispro"
        with urlopen(LOCAL + path) as response:
            self.assertEqual(response.status, 200)
        page = self.assertUnindexedComparison(path)
        with urlopen(LOCAL + "/sitemap.xml") as response:
            self.assertNotIn(ORIGIN + path, response.read().decode())
        html = unescape(page.html)
        self.assertIn("What does the number two count in the gene study and the lispro description?", html)
        self.assertIn("In lispro, two amino acids exchange positions at B28 and B29 relative to human insulin.", html)
        with urlopen(LOCAL + "/robots.txt") as response:
            self.assertNotIn("Disallow", response.read().decode())

    def test_filtered_urls_stay_out_of_search(self):
        for path, query in (("/", "tier=clinical"), ("/", "q=insulin"), ("/", "massBasis=chain&maxWeight=1000"),
                            ("/explore", "kind=protein&sort=mass"), ("/compare", "compounds=insulin,hgh"),
                            ("/clinical-research", "chart=1"), ("/regulatory", "market=approved"),
                            ("/topics", "area=Blood+and+immunity"), ("/molecular-reference", "compound=insulin")):
            with self.subTest(path=path, query=query):
                page = Page(path + "?" + query)
                self.assertEqual(page.robots_headers, ["noindex, follow"])
                canonical, = [a["href"] for tag, a in page.tags if tag == "link" and a.get("rel") == "canonical"]
                self.assertEqual(canonical, ORIGIN if path == "/" else ORIGIN + path)
                self.assertEqual(Page(path).robots_headers, [])
        # Campaign parameters rely on the canonical alone.
        self.assertEqual(Page("/?utm_source=newsletter").robots_headers, [])

    def test_evidence_exports_and_changelogs(self):
        for slug in ("insulin", "bpc-157"):
            page = Page("/compounds/" + slug)
            downloads = {a["href"] for tag, a in page.tags if tag == "a" and "download" in a}
            self.assertEqual(downloads, {f"/compounds/{slug}/evidence.{kind}" for kind in ("csv", "json")})
            with urlopen(LOCAL + f"/compounds/{slug}/evidence.json") as response:
                self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
                data = json.load(response)
            ids = {a.get("id") for _, a in page.tags}
            for claim in data["claims"]:
                self.assertIn(urlsplit(claim["claimUrl"]).fragment, ids)
            with urlopen(LOCAL + f"/compounds/{slug}/evidence.csv") as response:
                self.assertEqual(response.headers.get_content_type(), "text/csv")
                self.assertEqual(response.headers.get("X-Robots-Tag"), "noindex")
        for path in ("/compounds/insulin", "/topics/insulin-analogs"):
            page = Page(path)
            self.assertIn("evidence-changelog", [a.get("id") for _, a in page.tags])
            self.assertIn("Tier schema", page.html)
            self.assertIn("/method#version", [a.get("href") for tag, a in page.tags if tag == "a"])

    def test_comparison_builder_and_story(self):
        page = Page("/compare")
        by_id = {attrs["id"]: attrs for _, attrs in page.tags if "id" in attrs}
        self.assertEqual(by_id["compare-search"]["role"], "combobox")
        self.assertEqual(by_id["compare-search"]["aria-controls"], "compare-options")
        self.assertEqual(by_id["compare-options"]["role"], "listbox")
        story = page.html.split('id="signal-story"', 1)[1].split("</details>", 1)[0]
        for slug in ("ll-37", "afamelanotide"):
            self.assertIn(f'href="/compounds/{slug}"', story)
        for pmid in ("11015447", "6777774"):
            self.assertIn(f'href="https://pubmed.ncbi.nlm.nih.gov/{pmid}/"', story)
        with urlopen(LOCAL + "/signal-pass.svg", timeout=15) as response:
            self.assertEqual(ElementTree.parse(response).getroot().tag, "{http://www.w3.org/2000/svg}svg")

    def test_comparison_table(self):
        html = Page("/compare/semaglutide-vs-tirzepatide").html
        for row in ("class", "status", "highest-tier", "residues", "sequence", "mass-basis", "endpoints", "caveats"):
            self.assertIn(f'id="attribute-{row}"', html)
        endpoints = html.split('id="attribute-endpoints"', 1)[1].split("</tr>", 1)[0]
        self.assertIn("STEP 1", endpoints)
        self.assertIn("SURPASS-2", endpoints)
        self.assertIn("Differs", endpoints)

    def test_shared_editor_urls(self):
        for comma in (",", "%2C"):
            path = f"/compare?compounds=ghrp-2{comma}pasireotide"
            with self.subTest(path=path):
                page = Page(path)
                self.assertEqual(page.final_url, LOCAL + path)
                self.assertEqual([attrs["href"] for tag, attrs in page.tags
                                  if tag == "link" and attrs.get("rel") == "canonical"], [ORIGIN + "/compare"])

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

    def test_comparison_evidence_depth(self):
        for pair, anchors, phrase in [
            ("mazdutide-vs-retatrutide", ["pmid-38092790", "pmid-37366315"], "week 24 endpoint"),
            ("apoa1-vs-insulin-aspart", ["apoa1-uniprot", "aspart-b28"], "fourth residue"),
            ("apoa1-vs-insulin-glulisine", ["apoa1-uniprot", "insulin-glulisine-pubchem"], "5,823"),
            ("insulin-aspart-vs-leptin", ["pmid-21593292", "pmid-21593292"], "aspart in both periods"),
            ("insulin-glulisine-vs-leptin", ["pmid-21457066", "pmid-21593292"], "changed basal insulin"),
            ("dulaglutide-vs-liraglutide", ["pmid-25018121", "pmid-25018121"], "AWARD-6"),
            ("insulin-aspart-vs-liraglutide", ["pmid-24443830", "pmid-24443830"], "177 participants"),
            ("insulin-glulisine-vs-liraglutide", ["pmid-21457066", "pmid-24443830"], "crossover design"),
        ]:
            with self.subTest(pair=pair):
                page = Page("/compare/" + pair)
                links = [a.get("href", "") for tag, a in page.tags if tag == "a"]
                for slug, anchor in zip(pair.split("-vs-"), anchors, strict=True):
                    self.assertIn(f"/compounds/{slug}#claim-{anchor}", links)
                self.assertIn(phrase, page.html)
                article, = [n for n in page.graph if n["@type"] == "Article"]
                self.assertGreaterEqual(article["dateModified"], "2026-12-14")

    def test_comparison_identity_fallback(self):
        for pair, anchors, phrase in [
            ("insulin-aspart-vs-oxytocin", ["pmid-21457066", "aspart-b28"], "B28-Asp"),
            ("insulin-glulisine-vs-oxytocin", ["pmid-21457066", "insulin-glulisine-pubchem"], "168324398"),
        ]:
            with self.subTest(pair=pair):
                page = Page("/compare/" + pair)
                links = [a.get("href", "") for tag, a in page.tags if tag == "a"]
                for anchor in anchors:
                    self.assertTrue(any(link.endswith("#claim-" + anchor) for link in links), anchor)
                self.assertIn(phrase, page.html)
                article, = [n for n in page.graph if n["@type"] == "Article"]
                self.assertGreaterEqual(article["dateModified"], "2026-12-14")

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
                if len(slugs) == 2:
                    article, = [n for n in nodes if n["@type"] == "Article"]
                    self.assertEqual(article["about"], medical["about"])
                    for key in ("publisher", "description", "image", "inLanguage"):
                        self.assertEqual(article[key], medical[key])
                    self.assertEqual(article["dateModified"], medical["dateModified"])
                    self.assertEqual(article["dateModified"], max("2026-12-28", medical["lastReviewed"]))


if __name__ == "__main__":
    unittest.main()
