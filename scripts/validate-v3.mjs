import './validate.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {SKILLS} from '../dist/insights.mjs';
const read=n=>JSON.parse(fs.readFileSync('dist/data/'+n+'.json','utf8'));
const [bank,topics,objectives,audit,coverage]=['questions','topics','objectives','audit','coverage'].map(read);
const baseline=JSON.parse(fs.readFileSync('docs/V2_BASELINE_ITEMS.json','utf8')).questions;
assert.equal(coverage.version,3);assert.equal(topics.filter(t=>t.questionCount>0).length,39);
assert.equal(topics.flatMap(t=>t.conditionCoverage).filter(c=>c.written>0).length,46);
assert.equal(new Set(bank.map(q=>q.stem)).size,bank.length,'Exact duplicate question stems');
for(const q of bank)assert.ok(SKILLS[q.skill],'Missing reasoning task '+q.id);
for(const t of topics)assert.ok(['W','O','W+O'].includes(t.originalLabel),'Missing original assessment scope');
const oldMap=new Map(baseline.map(q=>[q.id,q])),current=new Map(bank.map(q=>[q.id,q]));
for(const old of baseline){const q=current.get(old.id);assert.ok(q,'Lost historical question '+old.id);assert.equal(q.familyId,old.familyId,'Changed historical family');assert.ok(q.version>=old.version);}
for(const r of audit.v3.reviews){assert.ok(r.reason?.length>10&&r.sourcePages?.length,'Incomplete v3 review');const q=current.get(r.id);assert.ok(q);if(r.action==='revise')assert.ok(q.version>oldMap.get(q.id).version);}
for(const q of bank.filter(q=>!oldMap.has(q.id)&&baseline.some(old=>old.familyId===q.familyId))){assert.ok(q.variantDescription?.length>10||q.caseId,'Variant lacks a changed-context explanation '+q.id);}
for(const o of objectives)assert.equal(o.writtenItems,bank.filter(q=>q.objectiveIds.includes(o.id)).length,'Objective coverage is stale '+o.id);
assert.equal(audit.v3.added,bank.filter(q=>!oldMap.has(q.id)).length);
console.log(JSON.stringify({v3Checks:'passed',writtenParts:39,writtenConditions:46,newItems:audit.v3.added,revisedItems:audit.v3.revised,sourceLimitObjectives:coverage.unassessedObjectives.length}));
