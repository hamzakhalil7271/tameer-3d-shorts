"""next unrendered topic (or PICK) -> id"""
import glob,json,os,sys,time
pick=os.environ.get('PICK','').strip(); ready={os.path.basename(f)[:-5]:json.load(open(f)) for f in glob.glob('ready/*.json')}; al=sorted(os.listdir('topics'),key=lambda t:int(t.split('-')[0]))
T=[t for t in al if t not in ready]
if os.environ.get('EVENT')=='schedule' and any(time.time()-r['created']<14*3600 for r in ready.values()): T=[]
if pick: T=[t for t in al if t==pick or t.startswith(pick+'-')] or sys.exit('no such topic')
print('id='+(T[0] if T else ''),file=open(os.environ.get('GITHUB_OUTPUT','/dev/stdout'),'a')); print('left',len(T))
