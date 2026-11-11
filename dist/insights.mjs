import {grade} from './engine.mjs?v=3.1.0';
import {DAY,errorsFor,evidenceResponse} from './learning.mjs?v=3.1.0';

import {learningDecisions} from './repair.mjs?v=3.1.0';
export const SKILLS={recognize:'Recognize cues',explain:'Explain mechanisms',prioritize:'Prioritize care',evaluate:'Evaluate outcomes'};
export function reasoningBreakdown(progress){
 const rows=Object.fromEntries([...Object.keys(SKILLS),'unclassified'].map(k=>[k,{skill:k,total:0,correct:0,newFamily:0,confidentErrors:0,families:new Set(),last:0}]));
 for(const a of progress.attempts)for(const q of a.items){const e=evidenceResponse(a,q);if(!e.available||!grade(q,e.response).auto)continue;const r=rows[q.skill]||rows.unclassified,g=grade(q,e.response);r.total++;r.correct+=g.score;r.newFamily+=!a.previouslySeen?.includes(q.familyId)?1:0;r.confidentErrors+=!g.correct&&a.firstConfidence?.[q.id]==='high'?1:0;r.families.add(q.familyId);r.last=Math.max(r.last,a.finishedAt||0);}
 return Object.values(rows).filter(r=>r.total).map(r=>({...r,families:r.families.size,limited:r.total<3||r.families.size<2}));
}
export function transferQueue(progress,bank,now=Date.now()){
 return errorsFor(progress).filter(e=>!e.a.config.transferKey).map(e=>{
  const scheduled=progress.transferChecks?.[e.key];const baseDue=scheduled?.due??e.a.finishedAt+3*DAY;
  const history=progress.attempts.filter(a=>a.config.transferKey===e.key&&a.startedAt>=baseDue&&a.finishedAt&&a.scoringVersion===2&&!a.legacyEvidence).flatMap(a=>a.items.filter(q=>q.id!==e.q.id&&!a.previouslySeenItems?.includes(q.id)&&q.condition===e.q.condition&&(q.familyId===e.q.familyId||q.objectiveIds.some(id=>e.q.objectiveIds.includes(id)))).map(q=>{const ev=evidenceResponse(a,q);return ev.available&&grade(q,ev.response).auto?{attemptId:a.id,at:a.finishedAt,correct:grade(q,ev.response).correct,questionId:q.id}:null;}).filter(Boolean)).sort((a,b)=>b.at-a.at);
  const last=history[0],due=last&&!last.correct?Math.max(baseDue,last.at+2*DAY):baseDue;
  const candidates=bank.filter(q=>q.id!==e.q.id&&!q.caseId&&q.type!=='short'&&q.condition===e.q.condition&&!progress.questions[q.id]?.count&&(q.familyId===e.q.familyId||q.objectiveIds.some(id=>e.q.objectiveIds.includes(id)))).sort((a,b)=>Number(b.familyId===e.q.familyId)-Number(a.familyId===e.q.familyId)||a.id.localeCompare(b.id));
  return{...e,due,history,candidate:candidates[0]||null,status:last?.correct?'completed':now<due?'waiting':candidates.length?'ready':'needs-content'};
 });
}
export function deferTransfer(progress,key,now=Date.now()){
 if(!errorsFor(progress).some(e=>e.key===key))throw Error('Unknown original mistake.');
 progress.transferChecks??={};progress.transferChecks[key]={due:now+3*DAY,scheduledAt:now};return progress.transferChecks[key];
}
export function transferConfig(entry,now=Date.now()){
 if(entry.status!=='ready'||entry.due>now||!entry.candidate)throw Error('This delayed check is not ready.');
 const q=entry.candidate;return{mode:'practice',topicIds:[q.topicId],conditions:[q.condition],questionIds:[q.id],count:1,difficulty:'all',selection:'balanced',minutes:0,defend:true,transferKey:entry.key};
}
export function dailyPlan(progress,bank,topics,oral,now=Date.now()){
 const checks=transferQueue(progress,bank,now),errors=errorsFor(progress),ranks=new Map(topics.map(t=>[t.id,{topicId:t.id,priority:0,reasons:[],objectives:new Set()}]));
 const add=(id,weight,reason,goals=[])=>{const r=ranks.get(id);if(!r)return;r.priority+=weight;if(!r.reasons.includes(reason))r.reasons.push(reason);goals.forEach(g=>r.objectives.add(g));};
 for(const e of errors){add(e.q.topicId,e.review.due<=now?4:1,e.review.due<=now?'Mistakes due for review':'A past decision needs another look',e.q.objectiveIds);if(e.confidence==='high')add(e.q.topicId,3,'A confident mistake needs checking',e.q.objectiveIds);}
 for(const e of checks.filter(e=>e.status==='ready'))add(e.q.topicId,6,'A delayed understanding check is ready',e.q.objectiveIds);
 for(const e of learningDecisions(progress).filter(e=>e.uncertainCorrect))add(e.q.topicId,2,'A correct answer marked unsure needs explanation',e.q.objectiveIds);
 for(const r of progress.oral){const h=r.history?.at(-1),o=oral.find(o=>o.id===r.id);if(o&&h?.missed?.length)add(o.topicId,2,'Your oral rubric has points to revisit',o.objectiveIds);}
 for(const t of topics){const items=bank.filter(q=>q.topicId===t.id),seen=items.filter(q=>progress.questions[q.id]?.count).length;if(items.length&&seen<items.length)add(t.id,0.1*(1-seen/items.length),'Explore assessed material you have not encountered');}
 return [...ranks.values()].filter(r=>r.priority>0).sort((a,b)=>b.priority-a.priority||a.topicId.localeCompare(b.topicId)).slice(0,3).map(r=>({...r,objectives:[...r.objectives],readyChecks:checks.filter(e=>e.q.topicId===r.topicId&&e.status==='ready').length}));
}
export function cleanBlueprint(config){
 const result={mode:config.mode==='exam'?'exam':'practice',topicIds:[...new Set(config.topicIds||[])],conditions:[...new Set(config.conditions||[])],count:Number(config.count),minutes:Number(config.minutes),difficulty:config.difficulty||'all',selection:config.selection||'unseen',format:config.format||'all',skill:config.skill||'all',defend:!!config.defend,topicWeights:Object.fromEntries((config.topicIds||[]).map(id=>[id,Math.max(1,Math.min(5,Number(config.topicWeights?.[id])||1))]))};
 if(!result.topicIds.length||result.topicIds.some(id=>!/^p\d{2}$/.test(id))||!Number.isInteger(result.count)||result.count<1||result.count>200||!Number.isInteger(result.minutes)||result.minutes<0||result.minutes>240||!['all','foundation','application','judgment'].includes(result.difficulty)||!['unseen','balanced','variant','weak'].includes(result.selection)||!['all','case','single','multi','short','numeric','match','order'].includes(result.format)||!['all',...Object.keys(SKILLS)].includes(result.skill)||result.conditions.some(c=>typeof c!=='string'||c.length>180))throw Error('Invalid examination blueprint.');
 return result;
}
export function saveBlueprint(progress,name,config,now=Date.now()){
 name=String(name).trim();if(!name||name.length>80)throw Error('Use a preset name of 1–80 characters.');
 const clean=cleanBlueprint(config);progress.blueprints??=[];if(progress.blueprints.length>=30)throw Error('This learner already has 30 presets.');
 const record={id:'preset-'+now+'-'+progress.blueprints.length,name,config:clean};progress.blueprints.push(record);return record;
}
export function backupDue(progress,now=Date.now()){
 const count=progress.attempts.length+progress.oral.reduce((n,r)=>n+(r.history?.length||0),0)+Object.values(progress.decisionTeachbacks||{}).reduce((n,r)=>n+(r.history?.length||0),0)+Object.keys(progress.mistakeAnalysis||{}).length,last=progress.preferences?.lastBackupAt||0,since=count-(progress.preferences?.lastBackupCount||0);
 return{count,since,due:count>0&&(since>=5||!last||now-last>=7*DAY)};
}
export function markBackupExport(progress,now=Date.now()){progress.preferences??={};progress.preferences.lastBackupAt=now;progress.preferences.lastBackupCount=backupDue(progress,now).count;}
export function addQualityFlag(progress,q,category,notes,now=Date.now()){
 if(!['Ambiguous wording','Suspected source error','Weak answer choices','Explanation needs work'].includes(category))throw Error('Choose a report category.');
 notes=String(notes).trim();if(!notes||notes.length>4000)throw Error('Explain the concern in 1–4,000 characters.');
 progress.questionFlags??=[];if(progress.questionFlags.length>=1000)throw Error('Export your existing quality reports before adding more.');
 const r={id:'flag-'+now+'-'+progress.questionFlags.length,questionId:q.id,version:q.version,category,notes,at:now};progress.questionFlags.push(r);return r;
}
