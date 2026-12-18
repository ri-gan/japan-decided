"""Check one expansion chunk. Usage: python3 scripts/check_chunk.py <i>"""
import json,re,sys
i=sys.argv[1]
c=json.load(open('data/spec/catalog_ids.json'));ids={k2:k for k,v in c.items() for k2 in v}
t=json.load(open('data/spec/urgency_table.json'));O=['low','medium','high','emergency']
rows=[json.loads(l) for l in open(f'data/expand/rows_{i}.jsonl')];bad=0;seen=set()
slots={s['slot']:s for s in json.load(open(f'data/expand/slots_{i}.json'))}
for r in rows:
  o=json.loads(r['completion']);e=[];m=r['prompt'].split('message: ')[1].lower().strip()
  if m in seen:e.append('dup')
  seen.add(m)
  if slots.get(r['slot'],{}).get('item_id')!=o['item_id']:e.append('not_assigned_id')
  if o['item_id'] not in ids:e.append('id')
  elif o['category']!=ids[o['item_id']]:e.append('cat')
  d=t.get(o['item_id']);u=O.index(o['urgency']) if o['urgency'] in O else -1
  if d and not (u==O.index(d['default']) or (d['up'] and u==O.index(d['default'])+1)):e.append('urg')
  if re.search(r'\d',o['say']) or len(o['say'].split())>15:e.append('say')
  if e:bad+=1;print(r['slot'],e)
missing=set(slots)-{r['slot'] for r in rows}
print(len(rows),'rows',bad,'bad','missing',len(missing))
