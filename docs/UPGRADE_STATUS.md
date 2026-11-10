# Upgrade implementation record

The attached upgrade brief is implemented in the feature branch based on c38d743. The scope remains 39 parts and 46 conditions, with textbook-only clinical authority and original paraphrases.

- Assessment evidence: immutable Practice first responses, separate corrections/confidence, final pre-submission Exam scoring, absolute deadlines and idempotent completion.
- Records: separate v2 storage with v1 retained, historical scores/snapshots, explicit unavailable evidence, editing-tab ownership, validated backup/import and visible save failures.
- Content: 343 written items, 267 families, 76 additional within-family items, 149 oral sets, 308 objectives and nine linked cases. All259 original written items reviewed. Required modes are covered for every verified objective; full Hodgkin staging remains explicitly unverified/unassessed.
- Learning loop: original-mistake notebook, notes, transparent due scheduling, related variants, saved written/oral rubrics, missed-point follow-up, exact lesson links, bookmarks and oral resume routes.
- Verification: 32 regression tests pass; full content validator has zero errors/warnings; desktop/phone and selected rendered learning flows checked. See TEST_REPORT.md for evidence and limits.

The existing owner-private Site identity is preserved. No default-branch merge, public release, visibility change, paid service, runtime AI dependency or cross-device synchronization is introduced. Final repository and private-deployment links are provided in the delivery message.

Review dispositions and before/after metrics are in ITEM_REVIEW_REPORT.json and UPGRADE_BEFORE_AFTER.json. Private source extracts/images and intermediate builders remain excluded from Git/deployment. Historical v1 authoring generators must not be rerun on the upgraded canonical bank.
