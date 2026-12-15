import unittest
import xml.etree.ElementTree as ET

from check_pubmed import audit


def record(doi="", citation=""):
    return ET.fromstring(f"""
        <PubmedArticle>
          <MedlineCitation><PMID>1</PMID>{citation}</MedlineCitation>
          <PubmedData>
            <ArticleIdList>{doi}</ArticleIdList>
            <ReferenceList><Reference><ArticleIdList>
              <ArticleId IdType="doi">unrelated</ArticleId>
            </ArticleIdList></Reference></ReferenceList>
          </PubmedData>
        </PubmedArticle>""")


class PubMedTests(unittest.TestCase):
    def test_article_doi_only(self):
        article = record('<ArticleId IdType="doi">10.1/ABC</ArticleId>')
        self.assertEqual(audit({"1": "10.1/abc"}, [article]), ([], []))
        self.assertEqual(audit({"1": None}, [record()]), ([], []))
        self.assertTrue(audit({"1": None}, [article])[0])
        self.assertTrue(audit({"1": "unrelated"}, [article])[0])
        self.assertTrue(audit({"1": "10.1/abc"}, [record()])[0])

    def test_incomplete_or_duplicate_response(self):
        errors, _ = audit({"1": None, "2": None}, [record(), record()])
        self.assertEqual(len(errors), 2)
        self.assertIn("Missing PMID 2", errors)

    def test_editorial_notices(self):
        article = record(citation="""
          <CommentsCorrectionsList>
            <CommentsCorrections RefType="ErratumIn"><RefSource>Journal</RefSource></CommentsCorrections>
            <CommentsCorrections RefType="RetractionIn"><PMID>2</PMID></CommentsCorrections>
            <CommentsCorrections RefType="ExpressionOfConcernIn"><PMID>3</PMID></CommentsCorrections>
          </CommentsCorrectionsList>""")
        errors, queue = audit({"1": None}, [article])
        self.assertEqual(queue, ["PMID 1 ErratumIn Journal"])
        self.assertEqual(errors, ["PMID 1 RetractionIn 2", "PMID 1 ExpressionOfConcernIn 3"])

    def test_retraction_without_link(self):
        article = record(citation="""
          <Article><PublicationTypeList>
            <PublicationType>Retracted Publication</PublicationType>
          </PublicationTypeList></Article>""")
        self.assertIn("PMID 1 Retracted Publication", audit({"1": None}, [article])[0])
