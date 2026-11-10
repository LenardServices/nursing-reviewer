import fs from'node:fs';
const c=JSON.parse(fs.readFileSync('dist/data/coverage.json','utf8'));if(c.version!==2)throw Error('Integrate reviewed v2 content before writing delivery documentation.');
const v=JSON.parse(fs.readFileSync('docs/VALIDATION.json','utf8'));if(v.errors.length)throw Error('Resolve validation errors before final documentation.');
const readme=`# Wardnotes

A personal medical-surgical nursing study desk, with source-cited teaching, varied examinations, oral appraisal and an error notebook.

## Included in v2

- 39 study parts, 46 conditions and ${c.objectives} measurable objectives.
- ${c.questions} written items in six response formats; ${c.families} families, ${c.variantItems} additional within-family items and ${c.cases} linked progressive cases.
- ${c.oral} oral sets with concise models, fuller explanations, saved essential-point rubrics and examiner follow-ups.
- Topic and individual-condition selection, difficulty, optional timing, exposure-aware retakes and explicit reuse.
- First-response scoring, separate corrections, optional confidence, an original-mistake notebook and a review queue.
- Stable teaching-section links, bookmarks, separate printable questions and keys, and validated progress backup/import.

The bank is finite. A new item in an encountered family is related practice, not previously unseen knowledge. Clinical source-review records are educational authoring records, not independent clinical or psychometric validation. The coverage report retains source gaps and unassessed objectives.

## Open and run

Private hosted Site: https://wardnotes-nursing-reviewer-lenard.congenialmixer2.chatgpt.site/

The hosted gate requires the owner's ChatGPT sign-in. The application requires no GitHub login, paid API or runtime AI service. Hosting identity does not synchronize progress.

Requires Node.js 22+. No external packages are needed.

\`\`\`sh
npm start
npm test
npm run validate
\`\`\`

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
`;
fs.writeFileSync('README.md',readme);
fs.writeFileSync('docs/ARCHITECTURE.md',`# Architecture

Wardnotes remains a buildless static app with no runtime dependencies, database or AI generation. dist/ is the complete deployable site.

- app.mjs: routing, study/exam/oral/notebook interfaces, safe text rendering, backup/print and browser edit ownership.
- engine.mjs: stable-ID grading, seeded family/case selection, exposure tracking and structural question validation.
- learning.mjs: schema migration, revision-checked persistence, immutable pre-feedback evidence, deadlines/finalization, error records, review scheduling and oral histories.
- data/: teaching, written and oral items, measurable objectives, actual coverage and item/source audits.

## Evidence and history

Question snapshots retain original versions. Practice feedback captures the first response and confidence before models are exposed; a linked case captures all steps together. Subsequent responses are corrections. Exam evidence is the final response before submission. Legacy scores remain historically reported; absent first-response data are unavailable, not inferred.

Selection distinguishes objective, family and item identity. Unseen mode excludes encountered families. Variant mode requires an encountered family and an unseen individual item. Weak mode prioritizes actual missed objectives and prefers less-exposed variants. One family appears at most once within a session, and linked cases remain whole and ordered. The interface gates later case steps until earlier responses exist and delays feedback until all case responses exist.

## Persistence and concurrency

The v1 localStorage record is a read-only migration source. V2 uses a separate key and retains original snapshots. A lifetime Web Lock permits one editing tab per origin; read-only tabs can inspect the same data. Revision comparison rejects stale commits. No cloud sync is claimed. Storage/import errors are visible and do not trigger a blank-record overwrite. Backup inputs validate ID syntax, response shapes, rubrics and schedules before replacement.

Review records reference immutable attempt/item snapshots. Self-reported review intervals are transparent: mistakes start due in 1 day; Again resets to 1 day; a first Understood schedules 3 days, later intervals double to a 30-day cap. Objective evidence is labelled limited below 3 scored responses or 2 families, and older after 14 days. These display rules are not validated mastery thresholds.

## Content boundaries

Original paraphrases cite one-based PDF pages from the uploaded 2018 textbook. Required W/O modes are tracked independently for specific condition objectives. Source verification, teaching presence, assessment presence and learner evidence remain separate. Retained disputes and incomplete Hodgkin staging are visible. No unchecked live clinical generation is available.

Historical authoring helpers are separate from the runnable app. The validator works without Git using the committed baseline manifest, so an extracted source bundle can run its checks. Source and deploy checks exclude restricted files and potential embedded secrets. This is a personal educational tool, not a secured high-stakes assessment service.
`);
fs.writeFileSync('docs/DEPLOYMENT.md',`# Local preview and owner-private hosting

Use Node.js 22+ and run npm start. No installation of packages is required. Open the exact loopback URL printed by the server. localhost and 127.0.0.1, different ports, different devices and different hosted domains have distinct browser progress.

Run npm test and npm run validate before packaging. The latter checks current content against docs/BASELINE_ITEMS.json and does not require Git history. Serve dist/ over HTTPS with correct JavaScript/JSON MIME types. The app needs Web Locks to allow editing safely.

The existing Site is bound in .openai/hosting.json. Preserve its project_id, static directory and owner-only access. The GitHub repository is private; repository privacy and hosting audience are separate. The owner-private Site may require ChatGPT email verification; GitHub login is not needed to study.

For an authorized Site update, use the Sites source helper with credentials in memory/stdin only, push the exact source, package unchanged checked assets and deploy the saved version through the owner-private operation. Never upload the textbook, source PDFs, research images/extracts, progress backups or credentials. Never merge the default branch, change visibility or deploy publicly without explicit approval.

Before moving origins or clearing data, export progress. Import validates both v1 and v2 backups, confirms replacement, preserves snapshots and labels missing historical evidence. The original v1 browser key is retained during automatic migration. Only one tab per origin edits progress at a time; close it and claim editing in another tab when needed.

Print / save PDF opens a same-tab document that survives reload. Student questions and rationale keys are separate; case context and source qualifications are included. Actual PDF export uses the browser's Print command.
`);
console.log('Updated delivery documentation for '+c.questions+' written items.');
