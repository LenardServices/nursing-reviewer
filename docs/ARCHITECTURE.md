# Wardnotes architecture

The application is a buildless, dependency-free static website. `dist/` is the complete deployable app; a Node.js 22+ development server is provided. It needs no runtime AI service, database server, account or paid API.

## Modules and content

- `dist/app.mjs`: routing, accessible response controls, study rendering, assessment setup, results, oral rehearsal and print views. All source/response strings are HTML-escaped before rendering. No untrusted HTML is evaluated.
- `dist/engine.mjs`: selection, stable-ID shuffling, grading, progress serialization, schema validation and summaries. The module has no DOM dependency and can be tested directly.
- `dist/data/topics.json`: all 39 topic parts, 46 condition identities, study sections, source map and source limits.
- `dist/data/questions.json`: reviewed written assessment items, stable family IDs, versions, supported answers, every-option rationale and PDF citations.
- `dist/data/oral.json`: guided oral prompts, models, checklists and follow-ups.
- `dist/data/coverage.json` and `audit.json`: actual bank availability, learning objectives and source-review limits.

## Retakes

Question selection uses source-reviewed items, not runtime clinical generation. Unseen-family mode excludes previously encountered families. Reuse is explicit. With reuse permitted, unseen families take priority, followed by least-used/least-recent families. The weak-area option prioritizes prior incorrect decisions within the same exposure tier. Selection balances available selected topics. Cases are atomic and retain step order; option shuffling never changes stable answer IDs. Finite pools and shortened sessions are disclosed before starting.

## Scoring and records

Single choice, multiple response, matching and ordering use exact-response scoring without negative marks. Numerical calculations use item-specific units and tolerance. Short answers and oral models use guided self-assessment and are not included in automatic scores. No school pass mark, psychometric validation or automatic mastery claim is made.

Each attempt saves the exact question versions and displayed answers as snapshots. Results separate previously unseen from reused question performance. A family is marked encountered when its question is displayed, not merely when selected. Local progress uses browser storage, with explicit save-failure messages and validated JSON export/import. Import replaces local progress after user confirmation. History remains associated with the saved content version. This is device-local storage, not cross-device synchronization.

## Source boundaries

All clinical content is original paraphrase grounded in the uploaded 2018 textbook. The original PDF and earlier source PDFs are excluded from the repository. Source contradictions are retained. Full Hodgkin stage-by-stage criteria and other unavailable drug/procedure details remain gaps; inclusion of a core review does not imply complete verification. A written objective can remain unassessed even when teaching content exists.

This is a personal study tool. Answers are delivered to the browser and are not secured as a proctored high-stakes examination. It does not claim automated speech scoring or reliable automatic free-text grading.

## Authoring and validation

Authoring scripts in `scripts/*.py` read private source-workspace files outside this repository; they are not required to run the delivered app. The committed JSON bank is the deployable source. Source extraction, research intermediates, textbook files, credentials, progress backups and screenshots remain excluded. `npm run validate` checks schema, classification/condition availability and restricted file types. `npm test` checks selection, cases, stable answers, grading, backup behavior and version snapshots.
