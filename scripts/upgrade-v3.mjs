import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {validateQuestion} from '../dist/engine.mjs';
const read=n=>JSON.parse(execFileSync('git',['show','0d663a8b107a3dfec21238e4a70d71c5a18d25c9:dist/data/'+n+'.json'],{encoding:'utf8',maxBuffer:20*1024*1024}));
const [questions,topics,oral,objectives,audit]=['questions','topics','oral','objectives','audit'].map(read);
const sets=['endocrine','oncology','resp-fluids'].map(n=>JSON.parse(fs.readFileSync('.local/v3/'+n+'.json','utf8')));
const oldQuestions=structuredClone(questions),revised=sets.flatMap(s=>s.revisedQuestions),added=sets.flatMap(s=>s.addQuestions);
for(const q of revised){const i=questions.findIndex(x=>x.id===q.id);if(i<0||questions[i].familyId!==q.familyId||q.version<=questions[i].version)throw Error('Revision identity/version mismatch '+q.id);questions[i]=q;}
for(const q of added){if(questions.some(x=>x.id===q.id))throw Error('Duplicate addition '+q.id);questions.push(q);}
if(new Set(revised.map(q=>q.id)).size!==revised.length)throw Error('Revision overlaps');
function skill(q){if(q.skill)return q.skill;const s=q.stem.toLowerCase();if(/evaluat|improvement|effective|outcome|which.*response.*(treatment|therapy)|evidence.*(recover|resol)|monitor.*response/.test(s))return'evaluate';if(/priority|first|next|urgent|safest|prioriti|takes precedence/.test(s))return'prioritize';if(/why|explain|mechanism|purpose|cause|connect|intended|how.*develop|produces/.test(s))return'explain';return'recognize';}
for(const q of questions){q.skill=skill(q);const errors=validateQuestion(q);if(errors.length)throw Error(q.id+': '+errors.join('; '));}
const originalLabels=Object.fromEntries(topics.map(t=>[t.id,t.label]));
for(const t of topics){
 const qs=questions.filter(q=>q.topicId===t.id),os=oral.filter(o=>o.topicId===t.id);
 t.originalLabel=t.label;if(qs.length&&!t.label.includes('W')){t.label=t.label.includes('O')?'W+O':'W';t.practiceExpansion='Written practice added beyond the original oral-only assessment scope.';}
 t.questionCount=qs.length;t.familyCount=new Set(qs.map(q=>q.familyId)).size;t.oralCount=os.length;t.conditionCoverage=t.conditions.map(condition=>({condition,written:qs.filter(q=>q.condition===condition).length,oral:os.filter(o=>o.condition===condition).length}));
 if(t.conditions.some(c=>!qs.some(q=>q.condition===c)))throw Error('Missing condition written coverage '+t.id);
 if(t.study[0].startsWith('# Start here'))t.study[0]=t.study[0].replace(/\d+ written items and \d+ oral prompts/,`${qs.length} written items and ${os.length} oral prompts`);
 const goals=objectives.filter(o=>o.topicId===t.id);for(const o of goals){
  o.originalRequiredModes=[...o.requiredModes];if(originalLabels[t.id]==='O')o.requiredModes=['W','O'];
  o.writtenItems=qs.filter(q=>q.objectiveIds.includes(o.id)).length;o.oralItems=os.filter(q=>q.objectiveIds.includes(o.id)).length;o.missingModes=o.requiredModes.filter(m=>m==='W'?!o.writtenItems:!o.oralItems);o.assessmentStatus=o.missingModes.length?'Assessment not available for '+o.missingModes.join(' + '):'Assessment available';
 }t.objectives=goals;
}
function metrics(qs){const families=[...new Set(qs.map(q=>q.familyId))];return{questions:qs.length,families:families.length,variantItems:qs.length-families.length,familiesWithVariants:families.filter(f=>qs.filter(q=>q.familyId===f).length>1).length,cases:new Set(qs.filter(q=>q.caseId).map(q=>q.caseId)).size,oral:oral.length,formats:Object.fromEntries([...new Set(qs.map(q=>q.type))].map(k=>[k,qs.filter(q=>q.type===k).length])),difficulty:Object.fromEntries([...new Set(qs.map(q=>q.difficulty))].map(k=>[k,qs.filter(q=>q.difficulty===k).length])),skills:Object.fromEntries(['recognize','explain','prioritize','evaluate'].map(k=>[k,qs.filter(q=>q.skill===k).length]))};}
const before=metrics(oldQuestions),after=metrics(questions),reviews=sets.flatMap(s=>s.reviews),sourceChecks=sets.flatMap(s=>s.sourceChecks);
const missing=objectives.filter(o=>o.missingModes.length).map(o=>({id:o.id,condition:o.condition,title:o.title,status:o.assessmentStatus}));
const coverage={version:3,topics:39,conditions:46,...after,before,objectives:objectives.length,writtenParts:topics.filter(t=>t.questionCount).length,writtenConditions:topics.flatMap(t=>t.conditionCoverage).filter(c=>c.written).length,unassessedObjectives:missing,topicCoverage:topics.map(({id,title,label,originalLabel,practiceExpansion,conditions,questionCount,familyCount,oralCount,objectives,limits})=>({id,title,label,originalLabel,practiceExpansion,conditions,questionCount,familyCount,oralCount,objectives,limits})),verification:'Textbook-only educational authoring review; skill and difficulty tags are editorial, not independently validated. Expanded written practice does not change the original assessment scope.'};
audit.version=3;audit.v3={baselineCommit:'0d663a8b107a3dfec21238e4a70d71c5a18d25c9',before,after,added:added.length,revised:revised.length,reviews,sourceChecks};
const longest=qs=>{const singles=qs.filter(q=>q.type==='single');return{single:singles.length,correctUniquelyLongest:singles.filter(q=>{const right=q.options.find(o=>q.answer.includes(o.id));return q.options.every(o=>o.id===right.id||o.text.length<right.text.length);}).length};};
const report={before,after,added:added.length,revised:revised.length,expandedParts:topics.filter(t=>t.originalLabel==='O').map(t=>({id:t.id,conditions:t.conditionCoverage})),lengthCueAudit:{before:longest(oldQuestions),after:longest(questions),revised:longest(revised),note:'Option length is an editorial screening signal, not a validated measure of question quality.'},unassessedObjectives:missing};
for(const [name,value]of Object.entries({questions,topics,oral,objectives,coverage,audit}))fs.writeFileSync('dist/data/'+name+'.json',JSON.stringify(value,null,2));
for(const [name,value]of Object.entries({COVERAGE_REPORT:coverage,ITEM_REVIEW_REPORT:audit,V3_BEFORE_AFTER:report}))fs.writeFileSync('docs/'+name+'.json',JSON.stringify(value,null,2));
console.log(JSON.stringify({before,after,added:added.length,revised:revised.length,unassessed:missing},null,2));
