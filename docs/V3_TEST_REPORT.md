# Wardnotes v3 verification

Checked 11 November 2026. Authoring baseline: 0d663a8 (v2). Public baseline: 595cd17. Public hosting target: LenardServices/wardnotes-web on GitHub Pages. The separate ChatGPT-hosted Site is not republished by this upgrade.

## Content

Written questions: 343 → 470; families: 267 → 352; additional within-family items: 76 → 118; families with variants: 54 → 96; linked cases: 9 → 15. Oral sets remain149. There are127 additions and60 targeted revisions, with original IDs/families retained and revised versions incremented. Every one of39 parts and46 conditions now has written practice. Original oral-only scope is retained separately from the added practice classification.

All newly required written modes are covered except the explicitly unverified full Hodgkin staging objective. Other clinical source disputes and incomplete protocol details remain in topic limits; this is not a claim that only one clinical gap exists. New source checks and item review reasons/pages are recorded under audit.v3. Exact duplicate stems: zero. Of60 revised single-answer items, 11 have a uniquely longest correct option; option length is only an editorial screen, not a validated quality score.

## Automated checks

48 regression tests pass. The16 added tests cover delayed-check timing, fresh-item/condition/objective eligibility, exclusion of early or legacy evidence, first-response preservation, failed-check delay, explicit rescheduling, pre-feedback reasoning capture, skill evidence, study-plan priority, preset sanitization, whole-case skill filtering, relative topic emphasis, malformed reasoning import, profile namespace isolation, backup reminders and versioned quality reports.

The base validator reports zero errors and warnings. V3 validation also checks written coverage of every condition, preserved original scope and historical family IDs, question skill tags, versioned review records, variant descriptions, absence of duplicate stems and current objective counts. Source-bundle validation uses committed baseline manifests and does not require Git.

## Observed browser checks

Tests ran at isolated loopback origin127.0.0.1:4190 with disposable learner profiles and generated fixture data, separate from real hosted progress.

- Created a learner; saved a focused preset; switched to the default learner and observed zero history; switched back and observed the original preset.
- Required reasoning before Practice feedback; captured the original reasoning; disabled edits after feedback; saved a rubric check and confirmed it survived reload.
- Changed a wrong checked answer to correct, submitted, and observed0/1 rather than1/1.
- Saved a question-quality report tied to the original question version and observed it after reload.
- Observed an original mistake scheduled for later with no early start action.
- Imported a generated four-day-old mistake into a separate disposable learner; observed a due check using an unused variant; completed it correctly and observed one qualifying check without replacing the original mistake.
- Applied the priority preset and observed the matching reviewed pool. Saved a preset with topic emphasis3 and verified both skill and emphasis survived reload/reapplication.
- Opened source-linked comparison cards for both thyroid conditions.
- At390×844, waited for each heading and confirmed no document horizontal overflow in Compare, Study plan, Learners & tools and Examinations; viewport override reset afterward.
- Browser console error log inspected: no captured application errors.

The preview initially needed ordinary network permission; after the isolated server was restarted with access, it loaded normally. Live GitHub Pages verification is recorded in the delivery note after deployment.

## Limits

Clinical reviews are educational authoring checks against the uploaded2018 textbook, not independent nursing-faculty or psychometric validation. Skill/difficulty labels, weighting, review delays and study-plan ranking are transparent editorial rules. Profiles are local namespaces, not secure accounts or cloud sync. Reports are local exports; no automatic reporting service or background reminder was configured.
