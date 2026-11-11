import {readFile,writeFile,copyFile,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'),target=path.resolve(root,'../wardnotes-web');
if(path.basename(target)!=='wardnotes-web'||path.dirname(target)!==path.dirname(root))throw Error('Unexpected public repository directory');
const gitArgs=['-C',target],remote=execFileSync('git',[...gitArgs,'config','--get','remote.origin.url'],{encoding:'utf8'}).trim();
if(remote!=='https://github.com/LenardServices/wardnotes-web.git')throw Error('Public repository remote does not match the authorized copy.');
if(execFileSync('git',[...gitArgs,'status','--porcelain'],{encoding:'utf8'}).trim())throw Error('Review the public repository’s existing changes before preparing another copy.');
const files=['index.html','styles.css','icon.svg','app.mjs','engine.mjs','learning.mjs','insights.mjs','profiles.mjs','features-ui.mjs','repair-data.mjs','repair.mjs','repair-ui.mjs',...['topics','questions','oral','coverage','objectives'].map(n=>`data/${n}.json`)];
for(const file of files){const source=path.join(root,'dist',file),body=await readFile(source,'utf8');if(/(?:ghp_[A-Za-z0-9]{30,}|sk-proj-[A-Za-z0-9_-]{30,}|-----BEGIN .*PRIVATE KEY-----|paulaguila0609@gmail\.com|aguilaloidlenard4@gmail\.com)/.test(body))throw Error('Restricted content in '+file);await copyFile(source,path.join(target,file));}
await writeFile(path.join(target,'.nojekyll'),'');
const c=JSON.parse(await readFile(path.join(root,'dist/data/coverage.json'),'utf8'));
await writeFile(path.join(target,'README.md'),`# Wardnotes

**Open the reviewer:** https://lenardservices.github.io/wardnotes-web/

Medical-surgical nursing study desk, version 3.1.0: 39 parts, 46 conditions, ${c.questions} written questions, ${c.oral} oral sets and ${c.cases} progressive cases. Written practice now covers all parts and conditions. The original written/oral assessment scope remains recorded separately; added practice does not change an instructor’s exam scope.

## Study tools

- Source-cited lessons, original questions, every-option feedback and related scenario variants.
- Saved exam blueprints, topic/condition/format/reasoning filters and an optional timer.
- Practice preserves the first checked response; later corrections remain separate.
- Defend your answer before feedback and use a self-assessed reasoning rubric.
- A study plan, task-level evidence, an original-mistake notebook and delayed checks using unused related questions.
- Source-linked condition comparisons, oral rehearsal, bookmarks and printable exams/keys.
- Decision review uses actual saved first responses, self-reported mistake causes, correct answers marked unsure, saved next-step cues and source-linked spoken rehearsals. It offers different unused related questions where available.
- Separate local learner profiles, validated progress backups, backup reminders and exportable local question-quality reports.

## Progress and sharing

Anyone with the public URL can study without a ChatGPT sign-in. Each browser/device/address has separate local storage. Optional learner profiles separate progress within a shared browser; they are not password-protected accounts. No cloud synchronization is provided.

To move progress from another Wardnotes address, export a backup under My progress there, then import it here. Import replaces only the selected learner’s progress after confirmation. Export before clearing browser data. Editing requires a modern browser with Web Locks support over HTTPS.

## Evidence and source limits

Original study material follows Brunner & Suddarth’s Textbook of Medical-Surgical Nursing, 14th edition (2018). References identify PDF positions. Source disputes and unassessed details remain visible. This educational aid is not independent clinical or psychometric validation, an individualized care protocol, or a guarantee of exam results. Difficulty and reasoning labels are editorial; a correct delayed answer is practice evidence, not a mastery diagnosis.

The bank is finite. Related variants are different items testing encountered concepts. There is no live AI question generation, API key, payment integration or server database. Reports and learner data are local and are never sent automatically.

## Hosting

GitHub Pages serves the main branch root with .nojekyll. Application files use relative paths and have no external runtime dependencies. Only static app assets, five runtime data files, this README and .nojekyll are included. The textbook PDF, private research, audit reports, account details, credentials and personal progress are excluded.

The public deployment is maintained separately from the authoring repository. A reviewed update to main triggers Pages publication. GitHub’s service terms and usage limits apply.
`);
console.log(JSON.stringify({target,files:files.length+2,bytes:(await Promise.all(files.map(async f=>(await stat(path.join(target,f))).size))).reduce((a,b)=>a+b,0)}));
