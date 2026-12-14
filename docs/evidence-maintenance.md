# Phase 13 evidence maintenance

The Citation links workflow runs Mondays at 13:23 UTC and supports manual runs. Its two jobs check link availability and evidence maintenance independently. The jobs have read-only repository access.

Run `npm run --silent check:freshness` for today's UTC report. Append `-- 2027-12-14` to simulate a later date. GitHub Actions displays a summary and retains the passage-review JSON artifact for 30 days. Each queued item includes the claim path and source URL. The report covers cited compound claims and excludes placeholders.

- **Due** means at least 180 days have elapsed since the recorded check. This scheduling reminder leaves the claim in the checked count and the job can pass. Review changed labels, corrections and retractions as soon as they come to attention.
- **Missing or invalid** dates fail the check. Look for missing dates, impossible dates, future dates, checks before publication or checks after the record's last review.
- **PubChem failures** require checking the service response and linked CID. Retry transient network failures. Investigate differences against the source before changing any claim. See [the fifth review](phase-12-coverage.md#fifth-review-december-14-2026) for coverage and the local command.

Open the claim and compare its wording with the exact passage and version. Record a new check date only after completing that comparison. Update the record review date as appropriate and submit any changes for review. Neither a successful link request nor a property match renews a passage check or establishes medical approval.
