from pathlib import Path
import json,re
app=Path(__file__).resolve().parent.parent
base=app.parent
queue=json.loads((base/'work/topic_queue.json').read_text(encoding='utf8'))
progress=json.loads((base/'work/reviewer_progress.json').read_text(encoding='utf8'))
objectives=['mechanism','assessment','management','nursing','emergencies','teaching','medication','interpretation','procedure','comparison','evaluation']
pairs={1:['Hyperthyroidism','Hypothyroidism'],6:['Hyperparathyroidism','Hypoparathyroidism'],33:['Hypervolemia','Hypovolemia'],34:['Hypernatremia','Hyponatremia'],35:['Hyperkalemia','Hypokalemia'],36:['Hypercalcemia','Hypocalcemia'],37:['Hyperphosphatemia','Hypophosphatemia']}
canonical={2:'Addison disease',3:'Cushing syndrome',7:'SIADH',11:'Colorectal cancer',12:'Hodgkin lymphoma',19:'Immune thrombocytopenia',20:'COPD',22:'ARDS',38:'Acid-base balance',39:'ABG analysis'}
topics=[]
for x in queue:
 n=x['part'];md=(base/f'work/part{n}.md').read_text(encoding='utf8')
 group='Endocrine' if n<=8 else 'Oncology' if n<=16 else 'Immune & inflammatory' if n<=19 else 'Respiratory' if n<=32 else 'Fluids, electrolytes & acid-base'
 # Study pages stay separate from question/answer pages. Keep verified clinical teaching and explicit source limits.
 chunks=md.split('[[PAGE]]');study=[]
 for chunk in chunks:
  stop=bool(re.search(r'^#{1,3} .*?(?:WRITTEN PRACTICE|ANSWER KEY|ORAL PRACTICE|ORAL APPRAISAL|Original written|Original oral|Three original oral|Six original written|Three original written|Original practice|Written practice|Written assessment practice|Original case-based|Written questions|Oral practice|Oral appraisal)',chunk,re.M|re.I))
  if stop:
   # A mixed teaching/practice page keeps teaching above the first question heading.
   chunk=re.split(r'^#{1,3} .*?(?:WRITTEN PRACTICE|ANSWER KEY|ORAL PRACTICE|ORAL APPRAISAL|Original written|Original oral|Three original oral|Six original written|Three original written|Original practice|Written practice|Written assessment practice|Original case-based|Written questions|Oral practice|Oral appraisal)',chunk,maxsplit=1,flags=re.M|re.I)[0]
  # Also remove inline numbered question sections and keys after a teaching page.
  chunk=re.split(r'^#{1,3} .*?(?:[A-Z][A-Z0-9-]*-[WO]\d|[A-Z]\d\. (?:Correct answer|Recognizing|Interpreting))',chunk,maxsplit=1,flags=re.M)[0]
  if not re.search(r'^# .*SCOPE CHECKLIST',chunk,re.M):
   chunk=re.sub(r'^.*(?:\*\*Progress:|\*\*Next:|Next unfinished topic:).*$', '',chunk,flags=re.M)
   if chunk.strip():study.append(chunk.strip())
  if stop:break
 limits=progress.get(f'part{n}_limits',[])
 if n==1:limits=progress.get('source_discrepancies',[])
 if n==12:limits.append('Full stage-by-stage Hodgkin staging criteria were not verified; not assessed as settled facts.')
 topic={'id':f'p{n:02}','part':n,'title':x['topic'].replace('\u2019',"'"),'group':group,'label':x['label'],'conditions':pairs.get(n,[canonical.get(n,x['topic'])]),'objectives':[{'id':o,'status':'planned-for-coverage-audit'} for o in objectives], 'sourceMap':progress.get(f'source_read_for_part{n}','Verified core source locations appear within the study content.'),'limits':limits,'study':study,'sourceStatus':'core reviewed; explicit verification limits retained','bankStatus':'awaiting bank audit'}
 topics.append(topic)
(app/'dist/data/topics.json').write_text(json.dumps(topics,ensure_ascii=False,indent=2),encoding='utf8')
rows=['# Clinical coverage blueprint','', 'Created before the expanded question bank. Each condition is tracked separately. A source-reviewed core is not a claim of complete clinical verification. Question counts and tested objectives are populated by the content validation report.','', '| Part | Topic | Class | Conditions | Verified source map |','|---|---|---|---|---|']
for t in topics:rows.append(f"| {t['part']:02} | {t['title']} | {t['label']} | {', '.join(t['conditions'])} | {t['sourceMap']} |")
rows+=['','## Planned objectives',', '.join(objectives),'','## Planned assessment formats','Single-best-answer, multiple response, guided short answer, source-supported ordered response, matching, numerical calculation and linked progressive cases. Availability varies with verified content; the app reports actual counts.','','## Limits','No scope image supplied. Original textbook and PDFs stay outside this repository. Clinical content is textbook-only. No automatic mastery diagnosis or official pass mark. Full Hodgkin staging remains unverified.']
(app/'docs/COVERAGE_BLUEPRINT.md').write_text('\n'.join(rows),encoding='utf8')
print(json.dumps({'topics':len(topics),'conditions':sum(len(t['conditions']) for t in topics),'study_sections':sum(len(t['study']) for t in topics)}))
