import {grade} from './engine.mjs?v=3.1.0';
import {evidenceResponse} from './learning.mjs?v=3.1.0';
import {MISTAKE_CAUSES,TEACHBACK_POINTS} from './repair-data.mjs?v=3.1.0';
export {MISTAKE_CAUSES,TEACHBACK_POINTS};

export function learningDecisions(p){
 const rows=[];
 for(const a of p.attempts){
  for(const q of a.items){const e=evidenceResponse(a,q),g=grade(q,e.response);if(!e.available||!g.auto)continue;
   const key=a.id+':'+q.id,confidence=a.firstConfidence?.[q.id]||'unset';
   rows.push({key,a,q,response:e.response,correct:g.correct,confidence,uncertainCorrect:g.correct&&confidence==='low',analysis:p.mistakeAnalysis?.[key]||null,teachback:p.decisionTeachbacks?.[key]||null});
  }
 }
 return rows.sort((a,b)=>priority(b)-priority(a)||(b.a.finishedAt||0)-(a.a.finishedAt||0)||a.key.localeCompare(b.key));
}
function priority(e){return!e.correct?(e.confidence==='high'?3:2):e.uncertainCorrect?1:0;}
export function findDecision(p,key){
 for(const a of p.attempts)for(const q of a.items){if(a.id+':'+q.id!==key)continue;const e=evidenceResponse(a,q),g=grade(q,e.response);if(!e.available||!g.auto)break;const confidence=a.firstConfidence?.[q.id]||'unset';return{key,a,q,response:e.response,correct:g.correct,confidence,uncertainCorrect:g.correct&&confidence==='low',analysis:p.mistakeAnalysis?.[key]||null,teachback:p.decisionTeachbacks?.[key]||null};}
 throw Error('This completed decision has no available automatic first-response evidence.');
}
export function reviewSummary(p){
 const rows=learningDecisions(p),mistakes=rows.filter(e=>!e.correct),uncertain=rows.filter(e=>e.uncertainCorrect),targets=rows.filter(e=>!e.correct||e.uncertainCorrect);
 const causes=Object.entries(MISTAKE_CAUSES).map(([id,c])=>({id,label:c.label,mistakes:mistakes.filter(e=>e.analysis?.cause===id).length,uncertainCorrect:uncertain.filter(e=>e.analysis?.cause===id).length}));
 return{rows,targets,mistakes:mistakes.length,uncertainCorrect:uncertain.length,unreviewed:targets.filter(e=>!e.analysis).length,causes};
}
export function saveMistakeAnalysis(p,key,cause,reflection,nextCue,now=Date.now()){
 findDecision(p,key);if(!Object.hasOwn(MISTAKE_CAUSES,cause))throw Error('Choose how you think this decision went wrong, or choose Not yet sure why.');
 if(typeof reflection!=='string'||reflection.length>4000||typeof nextCue!=='string'||nextCue.length>2000)throw Error('Keep your reflection within 4,000 characters and your next-step cue within 2,000.');
 p.mistakeAnalysis??={};const record={cause,reflection:reflection.trim(),nextCue:nextCue.trim(),updatedAt:now};p.mistakeAnalysis[key]=record;return record;
}
export function freshRepairCandidates(p,bank,entry){
 const used=new Set([...Object.entries(p.questions).filter(([,v])=>v.count>0).map(([id])=>id),...p.attempts.flatMap(a=>a.items.map(q=>q.id)),...(p.active?.items||[]).map(q=>q.id)]);
 return bank.filter(q=>q.id!==entry.q.id&&!q.caseId&&q.type!=='short'&&!used.has(q.id)&&q.condition===entry.q.condition&&(q.familyId===entry.q.familyId||q.objectiveIds.some(id=>entry.q.objectiveIds.includes(id))))
  .sort((a,b)=>Number(b.familyId===entry.q.familyId)-Number(a.familyId===entry.q.familyId)||a.id.localeCompare(b.id));
}
export function repairPracticeConfig(p,bank,key){
 const entry=findDecision(p,key),q=freshRepairCandidates(p,bank,entry)[0];if(!q)throw Error('No different unused standalone question matches this decision yet. Use the explanation or oral rehearsal.');
 return{mode:'practice',topicIds:[q.topicId],conditions:[q.condition],questionIds:[q.id],count:1,difficulty:'all',format:'all',skill:'all',selection:'balanced',minutes:0,defend:true,repairKey:key};
}
export function linkedOralPrompts(oral,entry){
 return oral.filter(o=>o.condition===entry.q.condition).map(o=>({prompt:o,sharedObjective:o.objectiveIds?.some(id=>entry.q.objectiveIds.includes(id))||false}))
  .sort((a,b)=>Number(b.sharedObjective)-Number(a.sharedObjective)||a.prompt.id.localeCompare(b.prompt.id)).slice(0,3);
}
export function teachbackDraft(p,key){
 const e=findDecision(p,key);p.decisionTeachbacks??={};return p.decisionTeachbacks[key]??={version:e.q.version,notes:'',checks:[],history:[]};
}
export function recordTeachback(p,key,now=Date.now()){
 const r=teachbackDraft(p,key);if(r.history.length>=100)throw Error('This decision has 100 recorded rehearsals. Keep your backup before recording elsewhere.');
 r.history.push({at:now,notes:r.notes,checks:[...r.checks]});return r.history.at(-1);
}
export function relatedPracticeHistory(p,entry){
 return p.attempts.filter(a=>a.config.repairKey===entry.key||a.config.transferKey===entry.key).flatMap(a=>a.items.map(q=>{
  const e=evidenceResponse(a,q),g=grade(q,e.response);if(!e.available||!g.auto||q.id===entry.q.id||q.condition!==entry.q.condition||!(q.familyId===entry.q.familyId||q.objectiveIds.some(id=>entry.q.objectiveIds.includes(id))))return null;
  return{attemptId:a.id,questionId:q.id,at:a.finishedAt,correct:g.correct,wasUnused:!a.previouslySeenItems?.includes(q.id),kind:a.config.transferKey?'Scheduled check attempt':'Related practice'};
 }).filter(Boolean)).sort((a,b)=>b.at-a.at);
}
