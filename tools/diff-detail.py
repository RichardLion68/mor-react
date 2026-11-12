import subprocess,sys,difflib,re
def g(k,n): return subprocess.run(['curl','-s',f'http://127.0.0.1:8082/s-{k}-{n}'],capture_output=True,text=True).stdout
def toks(s): return re.findall(r'<[^>]*>|[^<]+',s.replace('</>','</>\n'))
for n in sys.argv[1:]:
    a,b=toks(g('orig',n)),toks(g('port',n))
    print('=====',n,len(a),len(b))
    sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
    shown=0
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op=='equal': continue
        print(op,'ORIG:',' '.join(a[i1:i2])[:260]); print('    PORT:',' '.join(b[j1:j2])[:260]); shown+=1
        if shown>=4: break
