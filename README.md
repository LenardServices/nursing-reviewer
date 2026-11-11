# Wardnotes

Medical-surgical nursing study desk, version 3.1.0.

**Live reviewer:** https://lenardservices.github.io/wardnotes-web/

## Included

- 39 parts, 46 conditions, 308 measurable objectives, 470 written questions and 149 oral sets.
- 352 question families, 118 additional within-family items and 15 progressive cases.
- Written practice for every part and condition; original assessment W/O classification is retained separately.
- Source-linked explanations, every-option rationales, oral rehearsal, bookmarks and printable questions/keys.
- First-response Practice evidence, editable pre-submission Exam responses, global deadlines and immutable historical snapshots.
- A daily study plan, reasoning-task evidence, original-mistake notebook and delayed checks using different unused related questions.
- Saved exam blueprints with topic/condition/format/skill filters, relative topic emphasis, length and time settings.
- Optional pre-feedback explanations with self-assessed reasoning rubrics, condition-context comparisons and local quality reports.
- Separate local learner profiles, progress backup/import and backup reminders.
- Decision review of actual saved answers: self-reported causes, correct-but-unsure targets, next-step cues, source-linked spoken rehearsals and unused related practice.

## Run and check

Requires Node.js 22+. No dependency installation or runtime API key is needed.

```sh
npm start
npm test
npm run validate
```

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

- docs/DECISION_REVIEW.md: v3.1 use, data safeguards, 68 passing tests and browser verification limits.
- docs/V3_BEFORE_AFTER.json: actual bank growth, expanded condition coverage and an editorial option-length screen.
- docs/V3_TEST_REPORT.md: regression and observed browser verification.
- docs/COVERAGE_REPORT.json and docs/ITEM_REVIEW_REPORT.json: objective/mode availability, source limits and item reviews.
- docs/TEST_REPORT.md: historical v2 verification.
- scripts/prepare-public-copy.mjs: verifies the authorized public remote and copies an explicit asset allowlist into the separate clean public checkout. Commit/push remains deliberate.

Canonical content is dist/data/. Historical authoring helpers must not be rerun against the current bank. scripts/upgrade-v3.mjs requires the immutable v2 Git baseline and ignored, separately reviewed authoring inputs; it is not required to run the app or validate an exported source bundle.
