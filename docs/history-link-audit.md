# Discovery audit after PR #204

The public sitemap matched the local production build at merge 49e361a byte for byte. The public robots file allowed crawling and referenced the HTTPS sitemap. Live requests for /story, /glossary, /compounds/insulin and /compounds/oxytocin returned HTTP 200 with matching canonical URLs.

## Local production build

The sitemap contained 1,008 unique URLs. The HTML inventory matched it after excluding the framework error pages. The HTTP tests checked canonical URLs, index directives, internal destinations and fragments. Of the 1,007 destinations beyond home, 45 were one link away and 962 were two links away. None were unreachable.

For shortest paths, count ordinary same-site anchors in initial HTML, including navigation. Ignore queries, downloads and nofollow links. For contextual referrals, count each distinct source page once per destination using only anchors inside main. Exclude self-links and collapse fragments to their destination page.

The history page had one contextual source, the homepage. Insulin and oxytocin records now link to their discovery and synthesis milestones. The glossary links to the insulin sequencing milestone. Each link uses the destination question as its label. This brings the history page to four contextual sources and leaves the sitemap and shortest paths unchanged.

These checks measure discovery paths in HTML. Google Search Console is needed to assess indexing and search traffic.
