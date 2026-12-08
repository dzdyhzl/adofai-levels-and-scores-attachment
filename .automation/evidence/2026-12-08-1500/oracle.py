import json, math, functools
from decimal import Decimal
from pathlib import Path
p=Path(__file__).parent
raw=json.loads((p/'public-data.json').read_text(encoding='utf-8'))['records']
rows=[r for r in raw if not any(r.get(f) for f in ['isHidden','isDeleted','isDuplicate'])]
cases=[
 ('default',{}),
 ('exact-original',{'minSpeed':'1','maxSpeed':'1'}),
 ('accelerated',{'minSpeed':'1.1'}),
 ('middle-inclusive',{'minSpeed':'1.1','maxSpeed':'1.3'}),
 ('upper-only',{'maxSpeed':'1.1'}),
 ('precision',{'minSpeed':'1.1000000001','maxSpeed':'1.3'}),
 ('exact-fastest',{'minSpeed':'1.5','maxSpeed':'1.5'}),
 ('contradiction',{'minSpeed':'1.5','maxSpeed':'1'}),
 ('zero',{'minSpeed':'0','maxSpeed':'0'}),
 ('negative',{'minSpeed':'-2','maxSpeed':'0'}),
 ('player-all',{'player':'#54','minSpeed':'1.1'}),
 ('score-and-speed',{'minScoreV2':'250','maxScoreV2':'900','minSpeed':'1.1'}),
 ('best-before-range',{'records':'best','player':'#54','minSpeed':'1.1'}),
 ('speed-best',{'records':'best','player':'#54','accuracy':'','speed':'desc','minSpeed':'1.1'}),
 ('all-best',{'records':'best','minSpeed':'1.1'}),
 ('no-sorts',{'scoreV2':'','accuracy':'','speed':'','time':'','minSpeed':'1.1'}),
 ('old-score',{'player':'#54','scoreV2':'desc','minScoreV2':'250','maxScoreV2':'900','accuracy':'','speed':'desc','time':'','ref':'tuf1500'}),
 ('invalid-url',{'minSpeed':'abc','maxSpeed':'Infinity'}),
 ('page-clamp',{'minSpeed':'1','maxSpeed':'1','page':'999'}),
]
def num(v):
 if v is None or not str(v).strip():return None
 try:
  n=Decimal(str(v));return n if n.is_finite() else None
 except:return None
def expected(params):
 directions=[(f,params.get(f,d)) for f,d in [('scoreV2',''),('accuracy','desc'),('speed','asc'),('time','asc')]]
 def cmp(a,b):
  for f,d in directions:
   if not d:continue
   av=a.get('vidUploadTime') if f=='time' else num(a.get(f));bv=b.get('vidUploadTime') if f=='time' else num(b.get(f))
   if av is None and bv is None:continue
   if av is None:return 1
   if bv is None:return -1
   if av!=bv:return (1 if av>bv else -1)*(1 if d=='asc' else -1)
  return (a['id']>b['id'])-(a['id']<b['id'])
 ordered=sorted(rows,key=functools.cmp_to_key(cmp))
 if params.get('records')=='best':
  seen=set();pool=[]
  for r in ordered:
   k=r.get('playerId')
   if k is None or k not in seen:pool.append(r)
   if k is not None:seen.add(k)
 else:pool=ordered
 output=[]
 for r in pool:
  q=params.get('player','').strip().lower()
  if q and (str(r['playerId'])!=str(int(q[1:])) if q.startswith('#') and q[1:].isdigit() else q not in r['name'].lower()):continue
  valid=True
  for field,mink,maxk in [('scoreV2','minScoreV2','maxScoreV2'),('speed','minSpeed','maxSpeed')]:
   low=num(params.get(mink));high=num(params.get(maxk));v=num(r.get(field))
   if low is not None or high is not None:
    if v is None or (low is not None and v<low) or (high is not None and v>high):valid=False
  if valid:output.append(r['id'])
 return output
out={'source':'Fresh credentials:omit public snapshot, independent Python Decimal and comparator; no product functions','total':len(rows),'cases':[{'name':name,'params':params,'ids':expected(params),'count':len(expected(params))} for name,params in cases]}
(p/'expected.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps({'total':len(rows),'cases':[(c['name'],c['count']) for c in out['cases']]},ensure_ascii=False))
