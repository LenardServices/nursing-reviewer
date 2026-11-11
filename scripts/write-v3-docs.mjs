import fs from 'node:fs';
const fence=String.fromCharCode(96).repeat(3);
const c=JSON.parse(fs.readFileSync('dist/data/coverage.json','utf8')),r=JSON.parse(fs.readFileSync('docs/V3_BEFORE_AFTER.json','utf8'));
fs.writeFileSync('README.md',`# Wardnotes

Medical-surgical nursing study desk, version 3.0.0.

**Live reviewer:** https://lenardservices.github.io/wardnotes-web/

## Included

- 39 parts, 46 conditions, ${c.objectives} measurable objectives, ${c.questions} written questions and ${c.oral} oral sets.
- ${c.families} question families, ${c.variantItems} additional within-family items and ${c.cases} progressive cases.
- Written practice for every part and condition; original assessment W/O classification is retained separately.
- Source-linked explanations, every-option rationales, oral rehearsal, bookmarks and printable questions/keys.
- First-response Practice evidence, editable pre-submission Exam responses, global deadlines and immutable historical snapshots.
- A daily study plan, reasoning-task evidence, original-mistake notebook and delayed checks using different unused related questions.
- Saved exam blueprints with topic/condition/format/skill filters, relative topic emphasis, length and time settings.
- Optional pre-feedback explanations with self-assessed reasoning rubrics, condition-context comparisons and local quality reports.
- Separate local learner profiles, progress backup/import and backup reminders.

## Run and check

Requires Node.js 22+. No dependency installation or runtime API key is needed.

${fence}sh
npm start
npm test
npm run validate
${fence}

Open the printed HTTP URL. The complete deployable app is dist/. The public copy contains only explicit static app files and five runtime data files; dist/data/audit.json remains in this private authoring repository and is excluded from the public copy.

## Progress and interpretation

The default learner continues using wardnotes.progress.v2 and can read the original v1 record without changing it. Version 3 adds optional records without rewriting old attempts. Historical question snapshots retain their own wording, answers, versions and scores; missing first-response evidence is not reconstructed. Practice feedback freezes the first answer and reasoning, including all linked case steps together. Corrections and self-assessment never replace that evidence.

Additional learner profiles use separate browser-storage namespaces. Profiles are not password-protected accounts. A Web Lock permits one editing tab per origin, with revision checks against stale writes. Finish an active session before changing learners. Import validates and replaces only the selected learner after confirmation. Export before clearing browser data or moving between devices/addresses. There is no cloud synchronization.

Delayed checks become due three days after an original mistake or a manual reschedule. They require a different, unencountered standalone automatic item in the same family or sharing an objective within the same condition. A failed check waits two more days. If no unused suitable item exists, this is shown rather than rebranding a repeated question as fresh. A correct delayed check is practice evidence, not a mastery diagnosis. Review intervals and limited-evidence thresholds are editorial study rules.

## Clinical source and boundaries

Only the uploaded Brunner & Suddarth’s Textbook of Medical-Surgical Nursing, 14th edition (2018), is used clinically. Original paraphrases cite one-based positions in the 6,112-page PDF. Relevant passages were checked; the entire textbook was not read. Source conflicts, unverified protocols and the incomplete full Hodgkin stage criteria remain visible. Added written practice does not change an instructor’s original assessment scope.

Difficulty/skill labels and the study plan are editorial, not independently validated clinical or psychometric measures. There is no official pass mark, guaranteed exam result, live AI question generation, automatic free-text/speech grading or secured proctoring. Written/oral/defended answers use self-assessment rubrics outside automatic scoring.

Textbook PDFs, private source extracts/images, credentials and personal progress are excluded from Git/deployment. Quality reports stay local unless you export and share them. No paid AI service, payment processor, server database or custom domain is configured for the public copy.

## Maintenance and reports

- docs/V3_BEFORE_AFTER.json: actual bank growth, expanded condition coverage and an editorial option-length screen.
- docs/V3_TEST_REPORT.md: regression and observed browser verification.
- docs/COVERAGE_REPORT.json and docs/ITEM_REVIEW_REPORT.json: objective/mode availability, source limits and item reviews.
- docs/TEST_REPORT.md: historical v2 verification.
- scripts/prepare-public-copy.mjs: verifies the authorized public remote and copies an explicit asset allowlist into the separate clean public checkout. Commit/push remains deliberate.

Canonical content is dist/data/. Historical authoring helpers must not be rerun against the current bank. scripts/upgrade-v3.mjs requires the immutable v2 Git baseline and ignored, separately reviewed authoring inputs; it is not required to run the app or validate an exported source bundle.
`);
fs.writeFileSync('docs/V3_TEST_REPORT.md',`# Wardnotes v3 verification

Checked 11 November 2026. Authoring baseline: 0d663a8 (v2). Public baseline: 595cd17. Public hosting target: LenardServices/wardnotes-web on GitHub Pages. The separate ChatGPT-hosted Site is not republished by this upgrade.

## Content

Written questions: 343 → ${c.questions}; families: 267 → ${c.families}; additional within-family items: 76 → ${c.variantItems}; families with variants: 54 → ${c.familiesWithVariants}; linked cases: 9 → ${c.cases}. Oral sets remain149. There are127 additions and60 targeted revisions, with original IDs/families retained and revised versions incremented. Every one of39 parts and46 conditions now has written practice. Original oral-only scope is retained separately from the added practice classification.

All newly required written modes are covered except the explicitly unverified full Hodgkin staging objective. Other clinical source disputes and incomplete protocol details remain in topic limits; this is not a claim that only one clinical gap exists. New source checks and item review reasons/pages are recorded under audit.v3. Exact duplicate stems: zero. Of60 revised single-answer items, ${r.lengthCueAudit.revised.correctUniquelyLongest} have a uniquely longest correct option; option length is only an editorial screen, not a validated quality score.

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
`);
if(!fs.readFileSync('docs/ARCHITECTURE.md','utf8').includes('## V3 extensions'))fs.appendFileSync('docs/ARCHITECTURE.md',`\n## V3 extensions\n\ninsights.mjs computes delayed checks, study priorities, task evidence, sanitized presets and backup/report records. profiles.mjs wraps the existing storage interface with separate local learner namespaces while preserving the default v2/v1 keys. features-ui.mjs supplies the new screens and hooks. Reasoning is captured alongside first-response evidence; optional extension data is validated during import. Selection accepts editorial task filters and relative topic emphasis without splitting cases or bypassing exposure tiers. The original lifetime editor lock and revision checks remain.\n`);
console.log('Wrote current v3 documentation.');
