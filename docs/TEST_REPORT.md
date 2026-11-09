# Verification report

Final delivery checks, 10 November 2026.

## Automated

The 14 engine tests pass. They cover stable answer IDs after option shuffling, selection without bank mutation, unseen retakes and exhaustion, explicit reuse, family deduplication, topic balance and difficulty, linked-case sequencing, all automatic response formats, guided responses outside automatic scoring, versioned snapshots, backup validation and malformed question rejection.

The content validator reports zero errors for 39 parts, 46 conditions, 259 written questions/families and 129 oral prompts. It checks assessment classifications, required metadata, option/answer references, citations, rationale completeness and forbidden deployment files. This checks structure and consistency; it does not establish independent clinical validity.

## Observed browser behavior

- Desktop dashboard and source-cited study reader rendered, including tables and topic navigation.
- Selected-topic examination saved an answer across reload, withheld feedback before submission and separated one guided response from the automatic score.
- A subsequent unseen-only examination used different stems from both prior questions. The builder displayed the remaining finite pool.
- A 40-question practice session exercised single choice, multiple response, matching, ordering, numeric and written response controls with feedback and unanswered review.
- Oral practice accepted notes, revealed its model/checklist, recorded rehearsal and retained notes after reload.
- Progress backup export produced a JSON download. Backup data validation and historical versions are covered by engine tests; replacing a user's real browser progress was not performed.
- Separate printable student and rationale views rendered in the same tab and survived reload. The student paper contains response instructions and no feedback; the key expands every option rationale. This avoids dependence on popup permission.
- Phone viewport 390 × 844 was checked. A grid minimum-width overflow was corrected; dashboard, examination builder and study table pages subsequently had equal document and viewport widths. Navigation and wide clinical tables scroll within their own containers.
- Desktop viewport 1280 × 900 had no document overflow. Keyboard activation of Skip to content now focuses the current page's main region without changing the selected screen.
- Browser QA used the localhost origin, isolated from the user's 127.0.0.1 progress.

## Limits

Clinical source audits and untested objectives remain visible in the coverage report and Source guide. Full Hodgkin stage-by-stage criteria are not verified. The scope image was not supplied. There is no independent professional or psychometric validation, automatic speech grading, cross-device synchronization or unlimited question generation. A finite bank can run out of unseen questions.

Browser print-to-PDF depends on the user's browser. Separate printable question and key views are provided; PDF files are not bundled with the app.
