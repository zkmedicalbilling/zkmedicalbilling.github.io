# Website maintenance and release policy

Established 2026-12-16. This is a maintainer checklist, not an automated publication service.

## Cadence
- Daily: inspect Website Health Monitor results (scheduled 03:17 UTC) and failures after changes.
- Monday: review CMS MLN, transmittals, Medicare/Medicaid NCCI, MAC notices, eMedNY, and relevant payer provider bulletins. Skip unchanged items.
- Weekly: triage public feedback and broken links; verify high-risk reported errors first.
- Monthly: manually review Search Console indexing, PageSpeed and real-device navigation; record evidence.
- Quarterly: review NCCI, HCPCS updates and revised payer policies, preserving service-date context.
- Annually: review CPT licensing and version changes, and ICD-10-CM fiscal-year releases; also check interim updates.

## Editorial gate
Record source URL, title, publication date, effective date, applicable product/jurisdiction, retrieval date, practical implication, and uncertainties. Never infer payer-specific deadlines or coverage from a general bulletin. Keep older applicable versions available. Use original educational summaries, not copied proprietary codebooks. No patient information, credentials, actual claim identifiers or employer-confidential material in repository or issues.

## Release gate
Review diff; preserve existing URLs; run health monitor; test affected tools in a browser with fictional data (including invalid/empty inputs); verify mobile layout, keyboard navigation, exports, and published page. Static audit success does not prove functionality, security, accessibility or clinical/coding accuracy. Record pending checks honestly. Roll back confirmed harmful changes.

## Baseline
Phase 28 static audit run 49678875676: 166 pages, 2827 local references, 199 JavaScript syntax checks, zero audit errors and warnings. Live deployment, full browser acceptance, external link checks, performance, indexing and comprehensive content/security review remain pending. Phase 29 verified the six existing payer update source pages; no universal payer rule matrix was validated.

## Official starting points
- https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits
- https://www.cms.gov/medicare/coding-billing/ncci-medicaid/medicaid-ncci-edit-files
- https://www.cms.gov/training-education/medicare-learning-network/newsletter
- https://www.uhcprovider.com/en/resource-library/news.html
- https://www.aetna.com/health-care-professionals/newsletters-news/office-link-updates-december-2026.html

Do not automatically publish policy changes without human/source review.
