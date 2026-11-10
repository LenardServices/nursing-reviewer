# Wardnotes

A personal medical-surgical nursing study desk, with source-cited teaching, varied examinations, oral appraisal and an error notebook.

## Included in v2

- 39 study parts, 46 conditions and 308 measurable objectives.
- 343 written items in six response formats; 267 families, 76 additional within-family items and 9 linked progressive cases.
- 149 oral sets with concise models, fuller explanations, saved essential-point rubrics and examiner follow-ups.
- Topic and individual-condition selection, difficulty, optional timing, exposure-aware retakes and explicit reuse.
- First-response scoring, separate corrections, optional confidence, an original-mistake notebook and a review queue.
- Stable teaching-section links, bookmarks, separate printable questions and keys, and validated progress backup/import.

The bank is finite. A new item in an encountered family is related practice, not previously unseen knowledge. Clinical source-review records are educational authoring records, not independent clinical or psychometric validation. The coverage report retains source gaps and unassessed objectives.

## Open and run

Private hosted Site: https://wardnotes-nursing-reviewer-lenard.congenialmixer2.chatgpt.site/

The hosted gate requires the owner's ChatGPT sign-in. The application requires no GitHub login, paid API or runtime AI service. Hosting identity does not synchronize progress.

Requires Node.js 22+. No external packages are needed.

```sh
npm start
npm test
npm run validate
```

Open the printed Local URL. Serve the app over HTTP(S); double-clicking index.html is unsupported. The complete deployable app is dist/.

## Scores that preserve the evidence

Practice freezes the first response when feedback is requested, including all steps of a linked case before revealing any model. Later corrections remain visible but do not replace the score. Exam responses can be revised until final submission; answers remain hidden beforehand. Deadlines apply on every screen and after reload/resume. Finalization is idempotent.

Single choice, multiple response, matching and ordering use exact-response scoring without negative marks. Numeric tolerance is item-specific. Written/oral rubrics are guided self-assessment outside automatic scoring. There is no official pass mark, automated speech grading, mastery diagnosis or guaranteed examination result.

## Migration and local data

V2 reads the prior wardnotes.progress.v1 record when no v2 record exists, then saves separately under wardnotes.progress.v2. The original browser record remains untouched. Historical item versions and reported scores remain visible. Missing legacy first-response evidence is labelled unavailable and excluded from new unaided-performance summaries; it is never reconstructed.

An origin-scoped Web Lock allows one editing tab; other tabs can read and can claim editing after the first closes. Revision checks also reject stale saves. Editing requires a modern browser with Web Locks on HTTPS or loopback. Backups validate content and data shapes before a confirmed replacement. Invalid records are surfaced without silently replacing them with empty progress.

Progress stays in this browser/device and origin. Export before clearing data, switching domains or moving devices. The error notebook preserves original mistakes; review scheduling never changes an examination score.

## Clinical authority and privacy

Only the uploaded Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 14th edition (2018), is used clinically. Citations use one-based positions in the 6,112-page PDF, not printed pagination. Content and scenarios are original paraphrases. Relevant passages and necessary tables were checked; the entire textbook was not read. Source disagreements, unavailable drug/procedure details, missing scope-image cross-check and incomplete full Hodgkin staging remain explicit.

Textbook files, source PDFs, research extracts/images, personal progress and credentials are excluded from Git and deployment. This personal study app delivers answers to the browser and is not a secured proctored examination system.

## Reports and maintenance

- docs/COVERAGE_REPORT.json: actual objective/mode coverage and source limits.
- docs/ITEM_REVIEW_REPORT.json: dispositions and source-review records.
- docs/UPGRADE_BEFORE_AFTER.json: actual growth from v1.
- docs/TEST_REPORT.md and docs/VALIDATION.json: software checks and verification limits.
- docs/ARCHITECTURE.md and docs/DEPLOYMENT.md: implementation, storage and hosting.

Canonical content is the validated JSON in dist/data. scripts/upgrade-content.mjs integrates separately reviewed authoring inputs; it is not required to run the app. The older Python scripts are historical v1 authoring helpers, dependent on the private source workspace; do not run them against the v2 bank.

Changes remain on a feature branch and draft PR. Public release, visibility changes and default-branch merge require explicit owner approval.
