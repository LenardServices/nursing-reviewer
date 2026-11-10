# Wardnotes v2 verification

Checked 10 November 2026. Baseline: feat/app commit c38d743. Upgrade: feat/reviewer-learning-upgrade.

## Automated checks

All 32 engine/learning regression tests pass. They exercise stable answers after shuffling, six grading formats, seeded selection, exposure and exhaustion, family deduplication, related variants, condition and format filtering, weak-objective selection, whole ordered cases, immutable pre-feedback answers and separate corrections, linked-case capture, editable pre-submission Exam answers, absolute deadlines and idempotent completion, v1/v2 migration, versioned snapshots, stale-save rejection, invalid backups and attribute/route injection rejection, oral draft/rubric/history, scheduling and limited-evidence summaries.

Content validation reports zero errors and zero warnings for 39 parts, 46 conditions, 343 written items, 267 families, 149 oral sets, 308 objectives and 9 linked cases. Every one of the 259 original written items has a review disposition. Checks include IDs, answers/options, citations, classifications, condition/objective/lesson mappings, version increments, rationale fields, oral follow-ups, case order and restricted deployment/source files. Full Hodgkin stage-by-stage assignment remains the single unassessed objective. Other textbook disagreements and unavailable protocol details remain explicit limits; structural validation does not establish clinical accuracy.

## Observed browser checks

- A wrong Practice answer was checked, changed to the supported answer, saved/reloaded and submitted. The first-response score remained 0%.
- A real one-minute examination expired while the final review screen was open and reported Deadline reached.
- A disposable v1 backup retained its original question snapshot and 100% historical reported score while missing unaided evidence was labelled unavailable and excluded from new performance summaries. Real user records were not replaced for this test.
- An additional tab opened read-only while the original held the editing lock. Revision-conflict preservation is also tested independently.
- A three-step clinical case blocked skipping unanswered earlier steps and disabled early feedback. All three responses were captured together. Correcting the first answer after feedback left the result at 2/3, not 3/3.
- A different item in that encountered family was offered from the error notebook and explicitly labelled related practice. Its completed result reported 0 new-family and 1 encountered-family items.
- Error notes survived reload; a self-reported review event changed the due date without changing the original score.
- Oral notes and checked essential points survived reload. Draft notes were not labelled completed. Recording a rehearsal retained missed points/history. Another oral prompt and its notes resumed at the same stable route after reload.
- Written rubric checks survived reload and stayed outside automatic scoring. Duplicate model text was removed from the rendered feedback.
- Exact teaching links and bookmarks returned to the relevant section. Outdated thyroid PDF-production instructions were removed.
- Printable student questions contained case context and source qualifications with no feedback. Separate rationale keys expanded all option explanations and included objectives/citations.
- Keyboard focus remained on the selected response after rendering. Navigation highlights distinguished Practice from Exam.
- Phone 390x844 checks had zero document overflow for dashboard, exam builder, oral practice, coverage and notebook. Desktop 1280x900 had zero document overflow. Wide tables/navigation scroll within their containers. Temporary viewport overrides were reset.

Browser regression work used isolated local origins and disposable copies. A separate saved local exam was preserved when encountered; subsequent tests moved to a fresh origin.

## Limits and delivery checks

Source audits are educational authoring records based on relevant uploaded-textbook passages and necessary tables/images. They are not independent professional or psychometric validation. Difficulty labels, evidence thresholds and review intervals are transparent editorial rules, not validated predictions of examination success. No automatic speech/free-text grading, unlimited scenario generation or cross-device synchronization is claimed.

Actual print-to-PDF output depends on the browser; same-tab print views were inspected. The owner-private deployment result is verified through Sites at delivery. Source synchronization and packaging use the checked static assets; publication does not change the repository's default branch or Site audience.
