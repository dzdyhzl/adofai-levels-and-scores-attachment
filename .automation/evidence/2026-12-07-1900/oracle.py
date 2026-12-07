import json, pathlib, decimal
base = pathlib.Path(__file__).parent
raw = json.loads((base / 'public-raw.json').read_text(encoding='utf-8-sig'))
players = raw['players']
def board(public, field, order, filtered=False, page=1):
    people = [p for p in players if not public or p.get('isBanned') is not True]
    if filtered:
        fields = [('rankedScore',0,1000000),('generalScore',0,100000000),('ppScore',0,1000000),('totalPasses',1,1000),('averageXacc',0,1)]
        people = [p for p in people if all(p.get(k) is not None and lo <= decimal.Decimal(str(p[k])) <= hi for k,lo,hi in fields)]
    if order:
        direction = 1 if order == 'asc' else -1
        people = sorted(people, key=lambda p: (direction*decimal.Decimal(str(p.get(field,0))), int(p['id'])))
    positioned = [{'id':p['id'],'position':i+1,'country':p.get('country'),'name':p.get('name')} for i,p in enumerate(people)]
    if filtered:
        positioned = [p for p in positioned if p['country']=='CN' and 'a' in str(p['name']).lower()]
    return {'count':len(positioned),'page':page,'rows':[{k:p[k] for k in ('id','position')} for p in positioned[(page-1)*50:page*50]]}
views = {'before':board(True,'totalPasses','asc',True,2), 'publicPassesAsc':board(True,'totalPasses','asc'), 'completeRankedDesc':board(False,'rankedScore','desc'), 'completeNoOrder':board(False,'rankedScore',''), 'publicNoOrder':board(True,'rankedScore','')}
result={'source':'39 independently fetched public GET pages, credentials:omit; Python Decimal, no production functions','capturedAt':raw['capturedAt'],'completeCount':len(players),'publicCount':sum(p.get('isBanned') is not True for p in players),'views':views}
(base/'independent-expected.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:{'count':v['count'],'first3':v['rows'][:3]} for k,v in views.items()},ensure_ascii=False,indent=2))
