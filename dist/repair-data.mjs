export const MISTAKE_CAUSES={
 knowledge:{label:'Missing knowledge',prompt:'Which mechanism, purpose or fact could I not explain?',steps:['Explain the mechanism from memory.','Read the linked explanation and source notes.','Write one connection you will retrieve in the next scenario.']},
 cues:{label:'Missed a clinical cue',prompt:'Which finding or trend did I overlook?',steps:['Identify the decisive findings in the saved scenario.','Compare them with the cue explanation.','Name the finding you will actively check next time.']},
 confusion:{label:'Confused related conditions',prompt:'Which two conditions or processes did I mix up?',steps:['State the distinction you used incorrectly.','Compare the source-linked mechanisms and findings.','Explain which finding supports this decision in this case.']},
 priority:{label:'Priority or timing',prompt:'Why did I choose this action before a more urgent one?',steps:['Name the competing actions and the question’s timing.','Explain why one action takes precedence with these findings.','Name evidence that would make another action appropriate.']},
 interpretation:{label:'Interpreted data or calculation incorrectly',prompt:'Which value, unit, trend or calculation step did I misinterpret?',steps:['Restate the supplied values and requested unit.','Check the item’s calculation or interpretation against the explanation.','Explain how a changed value or trend could alter the answer.']},
 rushing:{label:'Rushed or misread the task',prompt:'Which qualifier, instruction or piece of wording did I miss?',steps:['Restate exactly what the question asks.','Identify the word or instruction you missed.','Use that instruction to explain your decision before choosing again.']},
 unsure:{label:'Not yet sure why',prompt:'What was I thinking when I chose my answer?',steps:['Compare your original answer and any saved reasoning.','Explain the cues, mechanism and alternatives aloud.','Choose a cause only when your own review supports it.']}
};
export const TEACHBACK_POINTS=['I named the decisive cues.','I explained the mechanism or purpose behind my decision.','I compared a reasonable alternative.','I described a finding that would change the decision.'];
const safeKey=k=>typeof k==='string'&&/^[A-Za-z0-9_.:-]{1,441}$/.test(k)&&!['__proto__','constructor','prototype'].includes(k);
const validChecks=v=>Array.isArray(v)&&v.every(i=>Number.isInteger(i)&&i>=0&&i<TEACHBACK_POINTS.length)&&new Set(v).size===v.length;
export function validateRepairRecords(p){
 p.mistakeAnalysis??={};p.decisionTeachbacks??={};
 const sources=new Map(p.attempts.filter(a=>a.scoringVersion===2&&!a.legacyEvidence).flatMap(a=>a.items.filter(q=>q.type!=='short').map(q=>[a.id+':'+q.id,q.version])));
 for(const name of ['mistakeAnalysis','decisionTeachbacks']){
  const map=p[name];if(!map||typeof map!=='object'||Array.isArray(map)||Object.keys(map).length>10000)throw Error('Invalid decision-review records.');
  for(const [key,r]of Object.entries(map)){
   if(!safeKey(key)||!sources.has(key)||!r||typeof r!=='object'||Array.isArray(r))throw Error('Decision review does not match a saved scored item.');
   if(name==='mistakeAnalysis'){
    if(!Object.hasOwn(MISTAKE_CAUSES,r.cause)||typeof r.reflection!=='string'||r.reflection.length>4000||typeof r.nextCue!=='string'||r.nextCue.length>2000||!Number.isFinite(r.updatedAt))throw Error('Invalid mistake analysis.');
   }else{
    if(r.version!==sources.get(key)||typeof r.notes!=='string'||r.notes.length>6000||!validChecks(r.checks)||!Array.isArray(r.history)||r.history.length>100||r.history.some(h=>!h||!Number.isFinite(h.at)||typeof h.notes!=='string'||h.notes.length>6000||!validChecks(h.checks)))throw Error('Invalid decision teach-back.');
   }
  }
 }
 return p;
}
