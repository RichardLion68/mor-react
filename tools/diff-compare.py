import json,subprocess,sys
sv=sys.argv[1]
widgets=set(json.load(open('public/passages.json')) and [p['name'] for p in json.load(open('public/passages.json'))['passages'] if 'widget' in p['tags']])
def get(kind):
    out=[]
    for a in range(0,900,120):
        out+=json.loads(subprocess.run(['curl','-s',f'http://127.0.0.1:8082/res-{kind}-{sv}-{a}'],capture_output=True,text=True).stdout) or []
    return {x['n']:x for x in out}
o,p=get('orig'),get('port')
names=[n for n in o if n not in widgets]
same=[n for n in names if o[n]['h']==p[n]['h']]
bothErr=[n for n in names if n not in same and o[n].get('e') and p[n].get('e')]
diff=[n for n in names if n not in same and n not in bothErr]
print(f'{len(names)} passages: identical {len(same)}, both-error (same failure, different message format) {len(bothErr)}, DIFFERENT {len(diff)}')
fd=[n for n in diff if o[n]['f']!=p[n]['f']]
print('different final passage:',fd[:10])
print([(n,o[n]['l'],p[n]['l'],o[n].get('e'),p[n].get('e')) for n in diff][:60])
json.dump(diff,open(f'diff-{sv}.json','w'))
