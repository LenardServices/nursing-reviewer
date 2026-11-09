from pathlib import Path
import json,re,collections,sys
app=Path(__file__).resolve().parent.parent;base=app.parent
topics=json.loads((app/'dist/data/topics.json').read_text(encoding='utf8'));bank=[];oral=[];audits=[]
mapping={'Hyperthyroidism':1,'Hypothyroidism':1,'Addison disease':2,'Cushing syndrome':3,'Pheochromocytoma':4,'Diabetes mellitus':5,'Multiple myeloma':9,'Breast cancer':10,'Colorectal cancer':11,'Hodgkin lymphoma':12,'Leukemia':13,'HIV/AIDS':17,'Systemic lupus erythematosus':18,'COPD':20,'Bronchial asthma':21,'ARDS':22,'Emphysema':23,'Pulmonary embolism':24,'Pleural effusion':25,'Chronic bronchitis':26,'Pneumothorax':27,'Pneumonia':28,'Rib fracture':29,'Obstructive sleep apnea':30,'Hypovolemia':33,'Hypervolemia':33,'Hyponatremia':34,'Hypernatremia':34,'Hypokalemia':35,'Hyperkalemia':35,'Hypocalcemia':36,'Hypercalcemia':36,'Acid-base balance':38,'ABG analysis':39}
for q in (json.loads((base/'work/mock_50_data.json').read_text(encoding='utf8')) if '--include-legacy-mock' in sys.argv else []):
 n=mapping[q['topic']];pages=[int(p) for p in re.findall(r'\b(?:\d{3,4})\b',q['cite']) if 1<=int(p)<=6112];ch=re.search(r'Ch\. (\d+)',q['cite']).group(1)
 bank.append({'id':f"mock-{q['number']:02}",'topicId':f'p{n:02}','condition':q['topic'],'familyId':f"mock-{q['number']:02}",'objectiveIds':['assessment','interpretation'] if q['number']%3==0 else ['nursing','management'],'type':'single','difficulty':'application','stem':q['stem'],'options':[{'id':l.lower(),'text':text,'reason':reason} for l,text,reason in zip('ABCD',q['options'],q['reasons'])],'answer':[q['answer'].lower()],'rationale':{'correct':q['reasons']['ABCD'.index(q['answer'])],'cues':q['stem'],'mechanism':'The interpretation and option-specific reasons are tied to the cited textbook passages.','takeaway':q['reasons']['ABCD'.index(q['answer'])],'misconception':'Compare each option with the patient context; a single finding does not justify an unsupported absolute rule.','alternatives':'Other actions require a clinical context that supports their purpose; see the option-by-option explanations.','changes':'Reassess if the clinical condition or treatment context changes.'},'citations':[{'chapter':ch,'pages':sorted(set(pages)),'section':q['topic'],'display':q['cite']}],'verification':'source-checked in original review','version':1})
for filename in ['endocrine.json','oncology-immune.json','respiratory.json','fluids.json']:
 p=app/'content-research'/filename
 if p.exists():
  data=json.loads(p.read_text(encoding='utf8'));bank+=data['questions'];oral+=data['oral'];audits+=data['audit']
for t in topics:
 qs=[q for q in bank if q['topicId']==t['id']];os=[o for o in oral if o['topicId']==t['id']]
 if len(t['conditions'])==1:
  for item in qs+os:item['condition']=t['conditions'][0]
 tested=set(o for q in qs for o in q['objectiveIds']);t['questionCount']=len(qs);t['familyCount']=len(set(q['familyId'] for q in qs));t['oralCount']=len(os)
 t['objectives']=[{'id':o['id'],'status':'assessed-in-bank' if o['id'] in tested else 'not-yet-assessed-in-written-bank','writtenItems':sum(o['id'] in q['objectiveIds'] for q in qs)} for o in t['objectives']]
 t['bankStatus']='available with source limits' if qs or os else 'awaiting content review'
 t['conditionCoverage']=[{'condition':c,'written':sum(q['condition'].lower()==c.lower() for q in qs),'oral':sum(o['condition'].lower()==c.lower() for o in os)} for c in t['conditions']]
for name,data in [('topics',topics),('questions',bank),('oral',oral),('audit',audits)]:
 (app/f'dist/data/{name}.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
report={'topics':len(topics),'conditions':sum(len(t['conditions']) for t in topics),'questions':len(bank),'families':len(set(q['familyId'] for q in bank)),'oral':len(oral),'formats':dict(collections.Counter(q['type'] for q in bank)),'difficulty':dict(collections.Counter(q['difficulty'] for q in bank)),'topicCoverage':[{k:t[k] for k in ['id','title','label','conditions','questionCount','familyCount','oralCount','objectives','limits']} for t in topics]}
(app/'dist/data/coverage.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8');(app/'docs/COVERAGE_REPORT.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps({k:v for k,v in report.items() if k!='topicCoverage'}))
