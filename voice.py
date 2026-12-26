"""voice.py ep.json out.json : edge-tts voice per scene + word timings"""
import asyncio,json,os,sys,edge_tts
E=json.load(open(sys.argv[1],encoding='utf-8')); O=os.path.dirname(sys.argv[2]); os.makedirs(O,exist_ok=True); PX=os.environ.get('HTTPS_PROXY')
async def one(i,s):
    for k in range(6):
        try:
            w=[]; c=edge_tts.Communicate(s['ur'],'ur-PK-AsadNeural',rate='+12%',boundary='WordBoundary',proxy=PX)
            with open(f'{O}/v{i}.mp3','wb') as f:
                async for h in c.stream():
                    if h['type']=='audio': f.write(h['data'])
                    elif h['type']=='WordBoundary': w.append((h['offset']/1e7,h['duration']/1e7))
            break
        except Exception as e: print('retry',i,type(e).__name__); await asyncio.sleep(3*k+2)
    else: raise SystemExit('voice failed')
    ro=s['ro'].split(); T=w[-1][0]+w[-1][1]
    if len(w)==len(ro): s['words']=[[a,b,x] for (a,b),x in zip(w,ro)]
    else: print('approx timing',i,len(w),len(ro)); s['words']=[[w[min(len(w)-1,int(k*len(w)/len(ro)))][0],0,x] for k,x in enumerate(ro)]
    s['dur']=round((T+(.7 if i==len(E['scenes'])-1 else .22))*30)/30
async def go():
    for i,s in enumerate(E['scenes']): await one(i,s)
asyncio.run(go()); json.dump(E,open(sys.argv[2],'w'),ensure_ascii=False); print(round(sum(s['dur'] for s in E['scenes']),1),'s')
