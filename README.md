# Wardnotes

A personal medical-surgical nursing study desk: detailed source-cited notes, topic-specific and mixed exams, meaningful retakes, and oral appraisal practice.

## Included

- 39 study parts covering 46 conditions.
- 259 reviewed written questions in six response formats: single best answer, multiple response, guided written explanation, ordering, matching and numerical calculation.
- 129 oral appraisal prompts with models, essential-point checklists and follow-ups.
- Unseen-family selection, explicit reuse, difficulty/topic choices, linked cases, optional timing, flag/review, autosave/resume and detailed every-option rationales.
- Versioned attempt snapshots, unseen-versus-reused performance, local backup/import and separate printable student questions and rationale keys.
- Responsive, keyboard-usable interfaces and a visible coverage/source-limit report.

Retakes use a finite reviewed bank; they do not invent clinical questions live or promise unlimited novelty. Related clinical concepts intentionally recur. The builder shows available unused families and any shortening/reuse before starting.

## Run

Requires Node.js 22+. There are no external packages to install.

```sh
npm start
```

Open the printed Local URL. The site must be served over HTTP(S), not opened as a local HTML file.

```sh
npm test
npm run validate
```

The deployable site is the entire `dist/` directory. See [deployment instructions](docs/DEPLOYMENT.md) and [architecture](docs/ARCHITECTURE.md).

## Clinical grounding

The only clinical authority is the uploaded Brunner & Suddarth's Textbook of Medical-Surgical Nursing, 14th edition (2018). All teaching/questions are original paraphrases. Citations are one-based PDF page positions in the 6,112-page upload, not printed pagination. Relevant passages were reviewed; the entire textbook was not read.

Source disagreements, missing scope-image cross-check and unverified drug/procedure details remain visible. Full stage-by-stage Hodgkin criteria were not verified and are not tested as settled facts. See the in-app Source guide, [coverage blueprint](docs/COVERAGE_BLUEPRINT.md), [actual coverage](docs/COVERAGE_REPORT.json) and [source audit](dist/data/audit.json). Clinical source-review records are not an independent professional or psychometric validation.

The original textbook, source PDFs, research intermediates, personal progress and credentials are excluded from Git and deployment. Existing source PDFs are not offered as downloads.

## Progress and assessment

Progress is saved in this browser/device, not synchronized across devices. Export a backup from My progress before clearing browser data or moving to another origin. Import validates the backup and asks before replacing the current local record. Browser-storage failure is shown rather than silently reported as saved.

Automatic questions earn one point for a complete correct response, without negative marks; numeric tolerance is item-specific. Short answers and oral prompts use guided self-assessment outside the automatic score. There is no official pass mark, automatic speech grading, claimed mastery diagnosis or guaranteed examination result. This personal study app is not a secured proctored exam system.

## Repository status

Implementation is prepared on a feature branch of the private repository. Public hosting, repository visibility changes and merging into the default branch require the owner's approval. A hosting preview's audience is separate from repository visibility.
