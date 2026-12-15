"""Check catalog identifiers and editorial notices against NCBI EFetch."""
import json
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.request import urlopen

INDEX = Path(__file__).resolve().parents[1] / "src/lib/pubmed-dois.json"
EFETCH = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id="


def fetch(ids):
    for start in range(0, len(ids), 175):
        if start:
            time.sleep(0.4)
        with urlopen(EFETCH + ",".join(ids[start:start + 175]), timeout=80) as response:
            yield from ET.parse(response).getroot().findall("PubmedArticle")


def audit(expected, articles):
    errors, reviews = [], []
    seen = set()
    for article in articles:
        pmid = article.findtext("MedlineCitation/PMID")
        if pmid not in expected or pmid in seen:
            errors.append(f"Unexpected or duplicate PMID {pmid}")
            continue
        seen.add(pmid)
        # ReferenceList contains DOIs for other papers.
        dois = {(node.text or "").strip().lower() for node in article.findall(
            "PubmedData/ArticleIdList/ArticleId[@IdType='doi']"
        )}
        doi = expected[pmid]
        if dois != ({doi.lower()} if doi else set()):
            errors.append(f"PMID {pmid} expected DOI {doi}, found {sorted(dois)}")
        for kind in article.findall("MedlineCitation/Article/PublicationTypeList/PublicationType"):
            if kind.text in ("Retracted Publication", "Expression of Concern"):
                errors.append(f"PMID {pmid} {kind.text}")
        for notice in article.findall("MedlineCitation/CommentsCorrectionsList/CommentsCorrections"):
            relation = notice.get("RefType")
            source = notice.findtext("PMID") or notice.findtext("RefSource") or "no identifier"
            message = f"PMID {pmid} {relation} {source}"
            if relation in ("RetractionIn", "ExpressionOfConcernIn"):
                errors.append(message)
            elif relation in ("ErratumIn", "UpdateIn", "CorrectedandRepublishedIn"):
                reviews.append(message)
    errors.extend(f"Missing PMID {pmid}" for pmid in sorted(expected.keys() - seen))
    return errors, reviews


if __name__ == "__main__":
    index = json.loads(INDEX.read_text())
    failures, queue = audit(index, fetch(list(index)))
    for item in queue:
        print(f"::warning::{item}")
    for item in failures:
        print(f"::error::{item}")
    print(f"{len(index)} expected records, {len(queue)} notices for review, {len(failures)} errors")
    sys.exit(bool(failures))
