# Architecture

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

## V3 extensions

insights.mjs computes delayed checks, study priorities, task evidence, sanitized presets and backup/report records. profiles.mjs wraps the existing storage interface with separate local learner namespaces while preserving the default v2/v1 keys. features-ui.mjs supplies the new screens and hooks. Reasoning is captured alongside first-response evidence; optional extension data is validated during import. Selection accepts editorial task filters and relative topic emphasis without splitting cases or bypassing exposure tiers. The original lifetime editor lock and revision checks remain.

## V3.1 decision review

repair-data.mjs validates optional cause and teach-back records against completed scored snapshots. repair.mjs derives actual first-response targets, distinguishes correct-but-unsure answers, selects unused related standalone items and links same-condition oral prompts. repair-ui.mjs supplies review and self-assessed spoken-rehearsal screens. Original attempts are not rewritten. New records remain in the selected profile and ordinary backup; recorded review activity contributes to backup reminders. Browser assets use release-version URLs. No exam-date planner or additional service is introduced.
