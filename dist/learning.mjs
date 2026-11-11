import {APP_VERSION,STORAGE_KEY,freshProgress,validateBackup,grade,answered} from './engine.mjs?v=3.1.0';
import {validateRepairRecords} from './repair-data.mjs?v=3.1.0';
const copy=v=>v===undefined?undefined:structuredClone(v);
export const DAY=86400000;
export function migrateProgress(raw){
 const p=validateBackup(raw);p.schema=2;p.revision??=0;p.objectives??={};p.reviewNotes??={};p.reviews??={};p.rubrics??={};
 p.transferChecks??={};p.reasoningRubrics??={};p.blueprints??=[];p.questionFlags??=[];p.preferences??={};
 for(const name of ['transferChecks','reasoningRubrics','preferences'])if(!p[name]||typeof p[name]!=='object'||Array.isArray(p[name])||Object.keys(p[name]).some(k=>['__proto__','constructor','prototype'].includes(k)))throw Error('Invalid '+name+' record.');
 for(const r of Object.values(p.transferChecks))if(!r||!Number.isFinite(r.due)||!Number.isFinite(r.scheduledAt))throw Error('Invalid delayed check.');
 for(const r of Object.values(p.reasoningRubrics))if(!Array.isArray(r)||r.some(i=>!Number.isInteger(i)||i<0||i>3)||new Set(r).size!==r.length)throw Error('Invalid reasoning rubric.');
 if(!Array.isArray(p.blueprints)||p.blueprints.length>30||p.blueprints.some(b=>!b||!/^preset-[A-Za-z0-9-]{1,100}$/.test(b.id)||typeof b.name!=='string'||!b.name.trim()||b.name.length>80||!b.config||!Array.isArray(b.config.topicIds)||!b.config.topicIds.length||b.config.topicIds.some(id=>!/^p\d{2}$/.test(id))||!Number.isInteger(b.config.count)||b.config.count<1||b.config.count>200||!Number.isInteger(b.config.minutes)||b.config.minutes<0||b.config.minutes>240))throw Error('Invalid saved blueprint.');
 if(!Array.isArray(p.questionFlags)||p.questionFlags.length>1000||p.questionFlags.some(f=>!f||typeof f.id!=='string'||typeof f.questionId!=='string'||!Number.isInteger(f.version)||!['Ambiguous wording','Suspected source error','Weak answer choices','Explanation needs work'].includes(f.category)||typeof f.notes!=='string'||f.notes.length>4000||!Number.isFinite(f.at)))throw Error('Invalid question quality report.');
 for(const n of ['lastBackupAt','lastBackupCount'])if(p.preferences[n]!==undefined&&(!Number.isFinite(p.preferences[n])||p.preferences[n]<0))throw Error('Invalid backup reminder.');
 if(!Number.isInteger(p.revision)||p.revision<0)throw Error('Invalid progress revision.');
 for(const name of ['objectives','reviewNotes','reviews','rubrics'])if(!p[name]||typeof p[name]!=='object'||Array.isArray(p[name]))throw Error('Invalid '+name+' record.');
 for(const name of ['objectives','reviewNotes','reviews','rubrics'])for(const key of Object.keys(p[name]))if(['__proto__','constructor','prototype'].includes(key))throw Error('Invalid saved record key.');
 for(const text of Object.values(p.reviewNotes))if(typeof text!=='string'||text.length>100000)throw Error('Invalid review note.');
 for(const checks of Object.values(p.rubrics))if(!Array.isArray(checks)||checks.some(i=>!Number.isInteger(i)||i<0)||new Set(checks).size!==checks.length)throw Error('Invalid saved rubric.');
 for(const r of Object.values(p.reviews))if(!Number.isFinite(r.due)||!Number.isFinite(r.intervalDays)||r.intervalDays<1||r.intervalDays>30||!Array.isArray(r.events)||r.events.some(e=>!Number.isFinite(e.at)||!['again','understood'].includes(e.outcome)))throw Error('Invalid review schedule.');
 for(const r of p.oral){if(!r||typeof r.id!=='string'||!Number.isInteger(r.version)||typeof(r.notes??'')!=='string'||(r.checks&&(!Array.isArray(r.checks)||r.checks.some(i=>!Number.isInteger(i)||i<0)))||(r.history&&(!Array.isArray(r.history)||r.history.some(h=>!Number.isFinite(h.at)||!Array.isArray(h.checks)||!Array.isArray(h.missed)||typeof h.notes!=='string'))))throw Error('Invalid oral rehearsal record.');}
 for(const a of [...p.attempts,...(p.active?[p.active]:[])]){
  if(!/^[A-Za-z0-9_.:-]{1,220}$/.test(a.id))throw Error('Invalid saved attempt ID.');
  if(a.scoringVersion!==2){a.legacyEvidence=true;a.evidenceUnavailable=a.config.mode==='practice';}
  a.reasoning??={};a.firstReasoning??={};for(const record of [a.reasoning,a.firstReasoning])if(!record||typeof record!=='object'||Array.isArray(record)||Object.entries(record).some(([id,text])=>!a.items.some(q=>q.id===id)||typeof text!=='string'||text.length>20000))throw Error('Invalid saved reasoning.');a.firstResponses??={};a.confidence??={};a.firstConfidence??={};a.corrections??={};a.committedAt??={};
  for(const name of ['firstResponses','confidence','firstConfidence','corrections','committedAt'])if(typeof a[name]!=='object'||Array.isArray(a[name])||!a[name])throw Error('Invalid attempt evidence.');
  for(const values of [a.confidence,a.firstConfidence])if(Object.values(values).some(v=>!['unset','low','medium','high'].includes(v)))throw Error('Invalid confidence rating.');
  for(const responses of [a.responses,a.firstResponses])for(const[id,r]of Object.entries(responses)){const q=a.items.find(q=>q.id===id);if(!q)throw Error('Unknown saved response.');let valid=true;if(['single','multi','order'].includes(q.type))valid=Array.isArray(r)&&r.every(id=>q.options.some(o=>o.id===id));else if(q.type==='match')valid=r&&typeof r==='object'&&!Array.isArray(r)&&Object.entries(r).every(([id,v])=>q.prompts.some(x=>x.id===id)&&(v===''||q.options.some(o=>o.id===v)));else if(q.type==='short')valid=typeof r==='string';else if(q.type==='numeric')valid=(typeof r==='number'&&Number.isFinite(r))||(typeof r==='string'&&(r.trim()===''||Number.isFinite(Number(r))));if(!valid)throw Error('Invalid saved response shape.');}
 }
 validateRepairRecords(p);
 return p;
}
export function loadProgress(storage){const raw=storage.getItem(STORAGE_KEY)||storage.getItem('wardnotes.progress.v1');return raw?migrateProgress(JSON.parse(raw)):freshProgress();}
export function commitProgress(storage,p){
 const stored=storage.getItem(STORAGE_KEY),revision=stored?(JSON.parse(stored).revision||0):0;
 if(revision!==(p.revision||0))throw Error('Progress changed in another tab. Reload before editing; your current draft can be exported.');
 const next=copy(p);next.revision=revision+1;storage.setItem(STORAGE_KEY,JSON.stringify(next));p.revision=next.revision;return next;
}
export function deadlineExpired(a,now=Date.now()){return !!a?.deadline&&now>=a.deadline;}
export function createAttempt(items,config,p,id,now=Date.now()){
 const minutes=Number(config.minutes)||0;
 return{id,contentVersion:APP_VERSION,scoringVersion:2,startedAt:now,deadline:minutes>0?now+minutes*60000:null,config:copy(config),items:copy(items),responses:{},firstResponses:{},reasoning:{},firstReasoning:{},corrections:{},committedAt:{},confidence:{},firstConfidence:{},flags:[],revealed:[],seenIds:[],index:0,previouslySeen:items.filter(q=>p.families[q.familyId]?.count).map(q=>q.familyId),previouslySeenItems:items.filter(q=>p.questions[q.id]?.count).map(q=>q.id),repeated:items.filter(q=>p.families[q.familyId]?.count).length};
}
export function captureFeedback(a,qid,now=Date.now()){
 if(deadlineExpired(a,now))throw Error('The time limit has been reached.');
 const q=a.items.find(q=>q.id===qid);if(!q||a.config.mode!=='practice')throw Error('Feedback is available in Practice only.');
 const group=q.caseId?a.items.filter(i=>i.caseId===q.caseId):[q];
 if(a.config.defend&&group.some(i=>i.type!=='short'&&!a.reasoning?.[i.id]?.trim()))throw Error('Explain your decision before feedback; linked cases require reasoning for every automatic step.');
 if(!group.every(i=>answered(i,a.responses[i.id])))throw Error('Complete every linked step before revealing feedback.');
 // Freeze every case response together, before any explanation can reveal later steps.
 for(const item of group){if(!Object.hasOwn(a.firstResponses,item.id)&&!a.legacyEvidence){a.firstResponses[item.id]=copy(a.responses[item.id]);a.firstConfidence[item.id]=a.confidence[item.id]||'unset';a.committedAt[item.id]=now;a.firstReasoning??={};a.firstReasoning[item.id]=a.reasoning?.[item.id]||'';}if(!a.revealed.includes(item.id))a.revealed.push(item.id);}
}
export function setResponse(a,qid,response,now=Date.now()){
 if(deadlineExpired(a,now))throw Error('The time limit has been reached.');
 if(!a.items.some(q=>q.id===qid))throw Error('Unknown response item.');
 a.responses[qid]=copy(response);if(a.revealed.includes(qid))a.corrections[qid]={response:copy(response),at:now};
}
export function evidenceResponse(a,q){
 if(a.scoringVersion!==2||a.legacyEvidence)return{available:false,response:undefined};
 if(a.config.mode==='practice'&&a.revealed.includes(q.id))return{available:Object.hasOwn(a.firstResponses,q.id),response:a.firstResponses[q.id]};
 return{available:true,response:a.responses[q.id]};
}
export function evidenceSummary(a){
 let correct=0,auto=0,guided=0,unavailable=0,unseenCorrect=0,unseenTotal=0;const topics={},objectives={};
 for(const q of a.items){if(q.type==='short'){guided++;continue;}const e=evidenceResponse(a,q);if(!e.available){unavailable++;continue;}const g=grade(q,e.response);auto++;correct+=g.score;const unseen=!a.previouslySeen?.includes(q.familyId);if(unseen){unseenTotal++;unseenCorrect+=g.score;}
  for(const [map,keys]of[[topics,[q.topicId]],[objectives,q.objectiveIds||[]]])for(const k of keys){map[k]??={correct:0,total:0,unseenCorrect:0,unseenTotal:0};map[k].correct+=g.score;map[k].total++;if(unseen){map[k].unseenCorrect+=g.score;map[k].unseenTotal++;}}
 }
 return{correct,auto,guided,unavailable,percent:auto?Math.round(correct/auto*100):null,unseenCorrect,unseenTotal,topics,objectives};
}
export function completeAttempt(p,reason='submitted',now=Date.now()){
 const a=p.active;if(!a)return null;if(p.attempts.some(x=>x.id===a.id)){p.active=null;return null;}
 if(!a.legacyEvidence)for(const q of a.items)if(!Object.hasOwn(a.firstResponses,q.id)){a.firstResponses[q.id]=copy(a.responses[q.id]);a.firstConfidence[q.id]=a.confidence[q.id]||'unset';a.committedAt[q.id]=now;a.firstReasoning??={};a.firstReasoning[q.id]=a.reasoning?.[q.id]||'';}
 a.finishedAt=now;a.finishReason=deadlineExpired(a,now)?'time expired':reason;p.attempts.unshift(a);p.active=null;
 for(const q of a.items){const e=evidenceResponse(a,q);if(!e.available||!grade(q,e.response).auto)continue;const g=grade(q,e.response);if(!g.correct){const key=a.id+':'+q.id;p.reviews[key]??={due:now+DAY,intervalDays:1,events:[]};}}
 return a;
}
export function errorsFor(p){return p.attempts.flatMap(a=>a.items.flatMap(q=>{const e=evidenceResponse(a,q);if(!e.available||!grade(q,e.response).auto||grade(q,e.response).correct)return[];return[{key:a.id+':'+q.id,a,q,response:e.response,confidence:a.firstConfidence?.[q.id]||'unset',review:p.reviews[a.id+':'+q.id]||{due:(a.finishedAt||Date.now())+DAY,intervalDays:1,events:[]}}];}));}
export function scheduleReview(p,key,outcome,now=Date.now()){
 if(!['again','understood'].includes(outcome))throw Error('Unknown review outcome.');
 const prev=p.reviews[key]||{intervalDays:1,events:[]};const intervalDays=outcome==='again'?1:prev.events?.length?Math.min(30,(prev.intervalDays||1)*2):3;
 p.reviews[key]={due:now+intervalDays*DAY,intervalDays,events:[...(prev.events||[]),{at:now,outcome}]};return p.reviews[key];
}
export function oralDraft(p,o){let r=p.oral.find(x=>x.id===o.id&&x.version===o.version);if(!r){r={id:o.id,version:o.version,notes:'',checks:[],completed:false,history:[]};p.oral.push(r);}r.checks??=[];r.history??=[];return r;}
export function finishRehearsal(p,o,now=Date.now()){const r=oralDraft(p,o);r.completed=true;r.lastSeen=now;r.history.push({at:now,checks:copy(r.checks),missed:o.checklist.filter((_,i)=>!r.checks.includes(i)),notes:r.notes});return r;}
export function chooseVariant(bank,q,p){return bank.filter(i=>i.id!==q.id&&!i.caseId&&i.familyId===q.familyId).sort((a,b)=>(p.questions[a.id]?.count||0)-(p.questions[b.id]?.count||0))[0]||null;}
export function canVisitQuestion(a,index){const q=a.items[index];return !!q&&(!q.caseId||a.items.filter(i=>i.caseId===q.caseId&&i.caseStep<q.caseStep).every(i=>answered(i,a.responses[i.id])));}
export function evidenceProfile(p,now=Date.now()){
 const map={};for(const a of p.attempts)for(const q of a.items){const e=evidenceResponse(a,q);if(!e.available||!grade(q,e.response).auto)continue;for(const id of q.objectiveIds||[]){const r=map[id]??={total:0,correct:0,unseen:0,families:new Set(),last:0};r.total++;r.correct+=grade(q,e.response).score;if(!a.previouslySeen?.includes(q.familyId))r.unseen++;r.families.add(q.familyId);r.last=Math.max(r.last,a.finishedAt||0);}}
 return Object.fromEntries(Object.entries(map).map(([id,r])=>[id,{...r,families:r.families.size,status:r.total<3||r.families.size<2?'Limited evidence':now-r.last>14*DAY?'Older evidence':'Practice evidence; not mastery'}]));
}
