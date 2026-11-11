# Decision review — v3.1

Updated 12 November 2026. This release improves the review process using each learner's saved first responses. Clinical questions, answer keys and textbook statements are unchanged: 470 written questions, 149 oral sets, 15 cases.

## Use

1. Complete a practice or examination session. Record confidence before feedback if you want correct-but-unsure responses identified.
2. Open Decision review, a result's Review my decision link, or the error notebook's cause-review link.
3. Compare the original response, confidence, any saved pre-feedback reasoning and the frozen question-version explanation.
4. Choose your own cause label: missing knowledge, missed cue, confused conditions, priority/timing, data/calculation interpretation, rushing/misreading, or not yet sure. Save a reflection and the cue/action you will use next time.
5. Rehearse the exact saved decision aloud. The comparison guide starts hidden. Reveal it to check the cited cues, mechanism, alternative and decision-change explanation. Save notes and a self-assessed rehearsal separately from scores.
6. Try a different unused related standalone question where available. Related practice is immediate; the existing scheduled understanding checks retain their own timing rules.

Related authored oral prompts are selected within the same condition and labelled according to whether they share an assessed objective. If no suitable prompt or unused question exists, the interface says so. It does not generate unverified clinical content or silently reuse an old item.

## Data and interpretation

Cause labels are self-assessment, not an automated diagnosis of a learner's thinking. Correct answers marked unsure are review targets, not scored mistakes. Legacy attempts without first-response evidence and guided answers are excluded from automatic decision classification. Related-practice outcomes and oral self-checks do not replace original scores or prove mastery.

The new optional mistakeAnalysis and decisionTeachbacks maps belong to the selected local learner. They are included in ordinary progress exports and validated before import. Historical attempts and the original v1 storage record remain intact. Draft rehearsal notes autosave; cause reflections use the explicit Save button. New records/rehearsals contribute to backup reminders. No exam-date planner, cloud account, paid service, speech recording or automatic speech grading was added.

## Verification

68 tests pass, including 20 added for this release. They cover frozen evidence despite corrections, correct-but-unsure classification, legacy/guided exclusion, cause validation, source-record references, fresh-item eligibility and exhaustion, matching oral objectives/conditions, immutable rehearsal history, malformed imports, backup reminders, separate learner namespaces, related outcomes, study-plan evidence, escaped component output, hidden comparison guides, read-only protection, review pagination, and the cause → rehearsal → related-practice control flow.

The existing content validator and v3 coverage checks pass with zero errors/warnings. Module syntax checks pass. Browser automation is not available in this session, so the new controls have component/logic verification but no new interactive browser or phone-layout verification. Deployment is verified separately using the GitHub Pages build status and exact public commit.

## Maintenance

repair-data.mjs defines self-report categories and validates extension records. repair.mjs computes decision evidence and practice eligibility. repair-ui.mjs renders the review/rehearsal screens. app.mjs connects routes, results, the notebook and persistence. Browser modules, styles and data requests carry a release version so the new UI does not depend on stale cached module exports.

The public copy remains a static GitHub Pages app. The original source book, private research, credentials and personal progress remain excluded from the public repository. No ChatGPT-hosted Site is republished by this release.
