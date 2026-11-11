export const APP_VERSION='3.1.0';
export const STORAGE_KEY='wardnotes.progress.v2';
export function seeded(seed){let s=2166136261;for(const c of String(seed))s=Math.imul(s^c.charCodeAt(0),16777619);return()=>{s+=0x6D2B79F5;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export function shuffle(array,rng=Math.random){const a=[...array];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function freshProgress(){return{schema:2,revision:0,families:{},questions:{},objectives:{},attempts:[],active:null,oral:[],bookmarks:[],reviewNotes:{},reviews:{},rubrics:{},transferChecks:{},reasoningRubrics:{},blueprints:[],questionFlags:[],preferences:{},mistakeAnalysis:{},decisionTeachbacks:{}};}
export function readProgress(storage){try{const raw=storage.getItem(STORAGE_KEY);return raw?validateBackup(JSON.parse(raw)):freshProgress();}catch{return freshProgress();}}
export function saveProgress(storage,p){storage.setItem(STORAGE_KEY,JSON.stringify(p));}
export function validateBackup(p){
 if(!p||![1,2].includes(p.schema)||!Array.isArray(p.attempts)||!p.families||!p.questions)throw Error('This is not a compatible Wardnotes progress backup.');
 if(p.attempts.length>10000||!Array.isArray(p.oral)||!Array.isArray(p.bookmarks))throw Error('The backup structure is invalid.');
 for(const map of [p.families,p.questions])for(const [k,v]of Object.entries(map)){if(['__proto__','constructor','prototype'].includes(k)||!Number.isFinite(v.count)||v.count<0||!Number.isFinite(v.lastSeen))throw Error('Invalid exposure record.');}
 for(const a of [...p.attempts,...(p.active?[p.active]:[])]){
  if(!a||typeof a.id!=='string'||!Array.isArray(a.items)||!a.items.length||a.items.length>200||!a.responses||Array.isArray(a.responses)||!a.config||!Array.isArray(a.config.topicIds))throw Error('Invalid saved examination.');
  if(a.items.some(q=>validateQuestion(q).length)||new Set(a.items.map(q=>q.id)).size!==a.items.length)throw Error('Invalid question snapshot in backup.');
  if(!Array.isArray(a.flags)||!Array.isArray(a.revealed)||!Array.isArray(a.seenIds)||!Number.isInteger(a.index)||a.index<0||a.index>=a.items.length)throw Error('Invalid saved session state.');
 }
 return structuredClone(p);
}
export function optionOrder(q,seed){return q.options&&!q.preserveOptionOrder?shuffle(q.options,seeded(seed+q.id)):q.options||[];}
export function grade(q,response){
 if(q.type==='short')return{auto:false,correct:null,score:null};
 let correct=false;
 if(q.type==='numeric'){const v=typeof response==='number'?response:typeof response==='string'&&response.trim()!==''?Number(response):NaN;correct=Number.isFinite(v)&&Math.abs(v-Number(q.answer))<=Number(q.tolerance??0);}
 else if(q.type==='match')correct=!!response&&Object.entries(q.answer).every(([k,v])=>response[k]===v)&&Object.keys(response).length===Object.keys(q.answer).length;
 else if(q.type==='order')correct=Array.isArray(response)&&JSON.stringify(response)===JSON.stringify(q.answer);
 else {const a=Array.isArray(response)?response:response?[response]:[];correct=new Set(a).size===a.length&&a.length===q.answer.length&&[...a].sort().every((v,i)=>v===[...q.answer].sort()[i]);}
 return{auto:true,correct,score:correct?1:0};
}
export function answered(q,r){if(q.type==='short')return typeof r==='string'&&r.trim().length>0;if(q.type==='numeric')return r!==undefined&&r!==''&&Number.isFinite(Number(r));if(q.type==='match')return !!r&&q.prompts.every(p=>!!r[p.id]);return Array.isArray(r)?r.length>0:!!r;}
export function poolInfo(bank,topicIds,progress,difficulty='all'){
 const pool=bank.filter(q=>topicIds.includes(q.topicId)&&(difficulty==='all'||q.difficulty===difficulty));
 return{total:pool.length,families:new Set(pool.map(q=>q.familyId)).size,unseen:pool.filter(q=>!progress.families[q.familyId]?.count).length,unseenFamilies:new Set(pool.filter(q=>!progress.families[q.familyId]?.count).map(q=>q.familyId)).size};
}
export function selectQuestions(bank,config,progress,seed){
 const rng=seeded(seed),ids=config.topicIds,desired=Math.max(1,Math.min(200,Number(config.count)||10));
 const eligible=bank.filter(q=>(!config.skill||config.skill==='all'||q.skill===config.skill)&&ids.includes(q.topicId)&&(config.difficulty==='all'||!config.difficulty||q.difficulty===config.difficulty)&&(!config.format||config.format==='all'||(config.format==='case'?q.caseId:q.type===config.format))&&(!config.conditions?.length||config.conditions.includes(q.condition))&&(!config.objectiveIds?.length||q.objectiveIds.some(id=>config.objectiveIds.includes(id)))&&(!config.questionIds?.length||config.questionIds.includes(q.id)));
 // Cases are atomic units; select a single variant per family, preserving case steps.
 const units=new Map();for(const q of eligible){const key=q.caseId||q.familyId;if(!units.has(key))units.set(key,[]);units.get(key).push(q);}
 const candidates=[];
 for(const [key,list]of units){const isCase=list.some(q=>q.caseId);if(isCase){const all=bank.filter(q=>q.caseId===key);if(all.length!==list.length)continue;}
  const choices=shuffle(list,rng).sort((a,b)=>(progress.questions[a.id]?.count||0)-(progress.questions[b.id]?.count||0));
  const group=isCase?[...list].sort((a,b)=>a.caseStep-b.caseStep):[choices[0]];
  const exposure=Math.max(...group.map(q=>progress.families[q.familyId]?.count||0));
  const last=Math.max(...group.map(q=>progress.families[q.familyId]?.lastSeen||0));
  if(config.selection==='unseen'&&exposure)continue;
  if(config.selection==='variant'&&(!group.every(q=>progress.families[q.familyId]?.count)||group.some(q=>progress.questions[q.id]?.count)))continue;
  const weak=group.some(q=>progress.attempts.some(a=>a.scoringVersion===2&&a.items.some(i=>(i.familyId===q.familyId||i.objectiveIds.some(id=>q.objectiveIds.includes(id)))&&grade(i,Object.hasOwn(a.firstResponses||{},i.id)?a.firstResponses[i.id]:a.responses[i.id]).correct===false)));
  candidates.push({group,exposure,last,tie:rng(),weak});
 }
 candidates.sort((a,b)=>(config.selection==='weak'?Number(b.weak)-Number(a.weak):0)||a.exposure-b.exposure||a.last-b.last||a.tie-b.tie);
 const chosen=[],usedFamilies=new Set(),counts=Object.fromEntries(ids.map(id=>[id,0]));
 while(chosen.length<desired){const fit=candidates.filter(c=>c.group.length<=desired-chosen.length&&!c.group.some(q=>usedFamilies.has(q.familyId)));
  if(!fit.length)break;
  // Prefer coverage of the least-represented selected topic within the unseen tier.
  const focus=config.selection==='weak'&&fit.some(c=>c.weak)?fit.filter(c=>c.weak):fit;
  const tier=Math.min(...focus.map(c=>c.exposure));const ranked=focus.filter(c=>c.exposure===tier).sort((a,b)=>(counts[a.group[0].topicId]||0)/(Math.max(1,Math.min(5,Number(config.topicWeights?.[a.group[0].topicId])||1)))-(counts[b.group[0].topicId]||0)/(Math.max(1,Math.min(5,Number(config.topicWeights?.[b.group[0].topicId])||1)))||(config.selection==='weak'?Number(b.weak)-Number(a.weak):0)||a.last-b.last||a.tie-b.tie);
  const pick=ranked[0];for(const q of pick.group){chosen.push(structuredClone(q));usedFamilies.add(q.familyId);counts[q.topicId]=(counts[q.topicId]||0)+1;}
  candidates.splice(candidates.indexOf(pick),1);
 }
 return{items:chosen,requested:desired,actual:chosen.length,repeated:chosen.filter(q=>progress.families[q.familyId]?.count).length,exactRepeats:chosen.filter(q=>progress.questions[q.id]?.count).length,topicCounts:counts};
}
export function registerSeen(progress,items,now=Date.now()){
 const next=structuredClone(progress);for(const key of new Set(items.map(q=>q.familyId))){const p=next.families[key]||{count:0,lastSeen:0};next.families[key]={count:p.count+1,lastSeen:now};}
 next.objectives??={};for(const q of items){const p=next.questions[q.id]||{count:0,lastSeen:0};next.questions[q.id]={count:p.count+1,lastSeen:now,version:q.version};}for(const id of new Set(items.flatMap(q=>q.objectiveIds||[]))){const o=next.objectives[id]||{count:0,lastSeen:0};next.objectives[id]={count:o.count+1,lastSeen:now};}return next;
}
export function summarize(attempt){let correct=0,auto=0,guided=0;const topics={},objectives={};
 for(const q of attempt.items){const g=grade(q,attempt.responses[q.id]);if(!g.auto){guided++;continue;}auto++;correct+=g.score;
 for(const [map,keys] of [[topics,[q.topicId]],[objectives,q.objectiveIds||[]]])for(const k of keys){map[k]??={correct:0,total:0,unseenCorrect:0,unseenTotal:0};map[k].total++;map[k].correct+=g.score;if(!attempt.previouslySeen?.includes(q.familyId)){map[k].unseenTotal++;map[k].unseenCorrect+=g.score;}}
 }return{correct,auto,guided,percent:auto?Math.round(100*correct/auto):null,topics,objectives};
}
export function validateQuestion(q){
 const errors=[];if(q.skill&&!['recognize','explain','prioritize','evaluate'].includes(q.skill))errors.push('Unknown reasoning skill');for(const key of ['id','topicId','condition','familyId','type','difficulty','verification'])if(!q[key])errors.push('Missing '+key);
 const safeId=v=>typeof v==='string'&&/^[A-Za-z0-9_.:-]{1,220}$/.test(v)&&!['__proto__','constructor','prototype'].includes(v);
 if(![q.id,q.topicId,q.familyId,...(q.objectiveIds||[]),...(q.options||[]).map(o=>o.id),...(q.prompts||[]).map(p=>p.id)].every(safeId))errors.push('Invalid stable ID');
 if(q.lesson&&(!safeId(q.lesson.topicId)||q.lesson.topicId!==q.topicId||!Number.isInteger(q.lesson.sectionIndex)||q.lesson.sectionIndex<0))errors.push('Invalid teaching link');
 if(!['single','multi','short','numeric','order','match'].includes(q.type))errors.push('Unknown response type');
 if(!['foundation','application','judgment'].includes(q.difficulty))errors.push('Unknown difficulty');
 if(!q.stem?.trim()||!q.objectiveIds?.length||!q.citations?.length||!Number.isInteger(q.version))errors.push('Missing stem/objective/citation/version');
 if(!q.rationale?.correct||!q.rationale?.takeaway)errors.push('Incomplete rationale');
 for(const c of q.citations||[])if(!c.chapter||!c.pages?.length||c.pages.some(p=>!Number.isInteger(p)||p<1||p>6112))errors.push('Invalid source citation');
 if(q.type==='short'){if(!q.modelAnswer||!q.checklist?.length)errors.push('Missing guided answer/rubric');}
 else if(q.type==='numeric'){if(!Number.isFinite(q.answer)||!Number.isFinite(q.tolerance)||q.tolerance<0||!q.unit||!q.calculation)errors.push('Invalid calculation');}
 else {if(!q.options?.length||q.options.some(o=>!o.id||!o.text||!o.reason)||new Set(q.options.map(o=>o.id)).size!==q.options.length)errors.push('Incomplete/duplicate options');const ids=new Set((q.options||[]).map(o=>o.id));if(q.type==='match'){if(!q.prompts?.length||q.prompts.some(p=>!q.answer?.[p.id]||!ids.has(q.answer[p.id])))errors.push('Invalid matching answer');}else if(!Array.isArray(q.answer)||!q.answer.length||q.answer.some(id=>!ids.has(id))||new Set(q.answer).size!==q.answer.length)errors.push('Invalid correct-option IDs');if(q.type==='single'&&q.answer?.length!==1)errors.push('Single-best answer has multiple answers');}
 return errors;
}
