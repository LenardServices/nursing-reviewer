const KEY='wardnotes.profiles.v1';
const valid=id=>id==='default'||/^learner-[a-zA-Z0-9-]{1,60}$/.test(id);
export function loadProfiles(storage){
 const raw=storage.getItem(KEY);if(!raw)return{schema:1,active:'default',profiles:[{id:'default',name:'My study space'}]};
 const m=JSON.parse(raw);if(m.schema!==1||!Array.isArray(m.profiles)||m.profiles.length<1||m.profiles.length>20||m.profiles.some(p=>!valid(p.id)||typeof p.name!=='string'||!p.name.trim()||p.name.length>60)||new Set(m.profiles.map(p=>p.id)).size!==m.profiles.length||!m.profiles.some(p=>p.id===m.active))throw Error('The learner list is invalid. No progress has been overwritten.');return m;
}
export function saveProfiles(storage,manifest){const preview={getItem:()=>JSON.stringify(manifest)};loadProfiles(preview);storage.setItem(KEY,JSON.stringify(manifest));}
export function profileStorage(storage,id){
 if(!valid(id))throw Error('Invalid learner profile.');
 const key=k=>id==='default'?k:`wardnotes.profile.${id}.${k}`;
 return{getItem:k=>id!=='default'&&k==='wardnotes.progress.v1'?null:storage.getItem(key(k)),setItem:(k,v)=>storage.setItem(key(k),v),key:key('wardnotes.progress.v2')};
}
export const PROFILES_KEY=KEY;
