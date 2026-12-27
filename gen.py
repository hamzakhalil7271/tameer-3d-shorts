"""gen.py [max_stock]: writes ONE new episode with Google Gemini (free tier): script from Wikipedia text, fact check, 3D scene code,
test render, picture check by Gemini. Saves topics/NN-id only when every check passes."""
import base64,glob,json,os,re,shutil,subprocess,sys,time,urllib.parse,urllib.request
from winner import hint,title_problem
CHANNEL='UCt4RolhkIn0r0-mNnnxnTwg'
KEY=os.environ.get('GEMINI_API_KEY','').strip(); API='https://generativelanguage.googleapis.com/v1beta/'; T0=time.time(); LIMIT=60*75
def http(u,body=None,h={},to=300):
    r=urllib.request.Request(u,json.dumps(body).encode() if body else None,{'User-Agent':'engineering-video-writer/1.0',**h,'Content-Type':'application/json'})
    with urllib.request.urlopen(r,timeout=to) as f: return json.load(f)
def models():
    M=[m['name'] for m in http(API+'models?pageSize=200',h={'x-goog-api-key':KEY})['models'] if 'generateContent' in m.get('supportedGenerationMethods',[])]
    f=[m for m in M if re.fullmatch(r'models/gemini-[\d.]+-(pro|flash|flash-lite)',m)]; v=lambda m:float(re.search(r'-(\d+(\.\d+)?)',m)[1])
    return sorted(f,key=lambda m:('lite' in m,-v(m),'pro' not in m))
MODELS=None
class Busy(SystemExit): pass   # Gemini's fault, not the idea's: the idea is tried again next day
def ask(prompt,temp=.6,img=None,js=True,lite=True):
    global MODELS
    if MODELS is None: MODELS=models(); print('models',MODELS)
    parts=[dict(text=prompt)]+([dict(inline_data=dict(mime_type='image/jpeg',data=base64.b64encode(open(img,'rb').read()).decode()))] if img else []); last=''
    for k in range(4):
        for m in [m for m in MODELS if lite or 'lite' not in m]:
            if time.time()-T0>LIMIT: raise SystemExit('out of time')
            try:
                g=dict(temperature=temp,maxOutputTokens=60000); 
                if js: g['responseMimeType']='application/json'
                j=http(API+m+':generateContent',dict(contents=[dict(role='user',parts=parts)],generationConfig=g),{'x-goog-api-key':KEY})
                t=''.join(p.get('text','') for p in j['candidates'][0]['content']['parts'] if not p.get('thought')).strip()
                if not js: x=re.search(r'```(?:js|javascript)?\s*\n(.*?)```',t,re.S); return x[1] if x else t
                return json.loads(re.sub(r'^```(json)?|```$','',t))
            except Exception as e:
                c=getattr(e,'code',None); b=e.read().decode('utf8','replace') if c else ''; last=f'{m} {type(e).__name__} {c or ""}'; print('retry',last,re.findall(r'"quotaId":\s*"([^"]+)"',b)[:1])
                if c in(400,403,404) or 'PerDay' in b: MODELS.remove(m)
                if all('lite' in m for m in MODELS): raise Busy('only flash-lite models are left today (daily limit of the better ones is used up): stopped, idea kept for the next run. Last: '+last)
                time.sleep(5)
        time.sleep(40)
    raise Busy('Gemini not answering, idea kept for the next run: '+last)
def wiki(t):
    q=urllib.parse.urlencode(dict(action='query',prop='extracts',explaintext=1,redirects=1,format='json',titles=t)); p=list(http('https://en.wikipedia.org/w/api.php?'+q)['query']['pages'].values())[0]; x=p.get('extract','')
    return (p['title'],x[:22000]) if len(x)>1200 else None
norm=lambda s:re.sub(r'[^a-z0-9]+',' ',s.lower()).strip()
def epcheck(E):
    b=[]; S=E['scenes']
    if not 8<=len(S)<=10: b.append('need 8-10 scenes')
    for i,s in enumerate(S,1):
        if len(s['ur'].split())!=len(s['ro'].split()): b.append(f"scene {i}: ur has {len(s['ur'].split())} words but ro has {len(s['ro'].split())}; every item of w must be one word without spaces")
        if re.search(r'[A-Za-z0-9]',s['ur']) or re.search(r'[^\x00-\x7f]',s['ro']): b.append(f'scene {i}: ur only Urdu script without digits, ro only latin letters')
        s['sfx']=[x for x in s.get('sfx',[]) if x and x[0] in('clank','ding','buzz','whoosh') and 0<=float(x[1])<=1][:6]
    n=sum(len(s['ur'].split()) for s in S)
    if not 105<=n<=160: b.append(f'{n} words in total, need 110-145')
    if not 15<=len(E['title'])<=88 or re.search(r'[\u0600-\u06ff]',E['title']): b.append('title: 15-88 characters Roman Urdu')
    if title_problem(E['title']): b.append(title_problem(E['title']))
    return b
SHAPES = [
    'PROBLEM FIRST: show the danger or problem, then the clever mechanism that solves it, then the result.',
    'WRONG WAY FIRST: show what happens when it is done the obvious wrong way, then the right way.',
    'JOURNEY: follow one thing (a drop, a brick, a wagon, a coin) through the whole machine from start to end.',
    'HIDDEN PART: start with something everybody sees daily, open it up, and reveal the one hidden part that does the work.',
    'BUILD UP: build it from the first piece to the last, each scene adds one part and says why it is needed.',
    'WHAT IF: remove one part and show what would happen, then explain that part.',
]
def script(idea,src,ex):
    text='\n\n'.join(f'### {t}\n{x}' for t,x in src); err=''
    for tr in range(4):
        E=ask(f'''Write a viral 45 second Urdu engineering short: {idea}
Style: like a clever friend explaining with a 3D cutaway animation. Simple spoken Pakistani Urdu, short sentences, one visible action per scene. Scene 1 names the object and makes people stop scrolling. Story shape of THIS video: {SHAPES[len(os.listdir('topics'))%len(SHAPES)]} The example below shows the format only, do not copy its order, opening or closing words. Last scene = a question about this exact topic.{hint(CHANNEL)}Use only facts from the SOURCE TEXT or common everyday observation. No numbers unless in the source. 8-10 scenes, 110-145 words in total.
Each scene: "w" = list of [urdu_word, roman_word] pairs in spoken order: the word in Urdu script (no digits or latin letters) and the same word in Roman Urdu (latin letters only). Every item is exactly ONE word without spaces, punctuation attached to the word. One pair = one word of the word count. Also "sfx" list of [name, moment 0-1], names clank ding buzz whoosh.
Fields: title (Roman Urdu question, 15-88 characters, 1-2 emoji), caption (1-2 sentences Roman Urdu), hashtags (list of 7, starting with "#shorts"), scenes.
Example: {ex}
{err}
Return one JSON object.
SOURCE TEXT:
{text}''',.7); raw=json.dumps(E,ensure_ascii=False)
        try:
            for s in E['scenes']: w=s.pop('w'); s['ur']=' '.join(p[0].strip() for p in w); s['ro']=' '.join(p[1].strip() for p in w)
            bad=epcheck(E)
        except (KeyError,TypeError,ValueError,IndexError,AttributeError) as x: bad=['wrong JSON shape '+repr(x)]
        if not bad:
            V=ask(f'''Strict fact checker and Urdu editor. JSON: {{"scenes":[{{"scene":1,"ok":true,"kind":"fact|everyday|question","quote":"exact words from the source that support it","problem":""}}],"urdu_score":1-10,"hook_score":1-10,"problem":""}}. Mark ok=false when a claim is wrong, misleading or not supported.
SCRIPT: {json.dumps([s['ur'] for s in E['scenes']],ensure_ascii=False)}
SOURCE TEXT:
{text}''',0); nt=norm(text)
            try:
                if len(V['scenes'])<len(E['scenes']): bad.append('not every scene checked')
                for v in V['scenes']:
                    if not v['ok'] or (v['kind']=='fact' and not(len(norm(v['quote']))>10 and norm(v['quote']) in nt)): bad.append(f"scene {v['scene']}: {v.get('problem') or 'no exact proof in the source'}")
                if min(V['urdu_score'],V['hook_score'])<7: bad.append('language or hook weak: '+str(V.get('problem')))
            except (KeyError,TypeError) as x: bad=['checker answer broken']
        if not bad: E['sources']=['https://en.wikipedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_')) for t,_ in src]; return E
        err='Fix these problems of the last try: '+'; '.join(bad)[:1500]+'\nLast try: '+raw; print('script',tr,bad)
BAN=re.compile(r'\b(import|fetch|document|globalThis|self|eval|Function|XMLHttpRequest|WebSocket|Worker|navigator|location|constructor|Math\.random|Date)\b|\bwindow\s*(\?\.|[.\[])')
def scenes(I,E):
    D=f'topics/{I}'; W=f'w/{I}'; err=''; api=open('API.md').read(); ex='\n\n'.join(f'// EXAMPLE {p}\n'+open(f'topics/{p}/scene.js').read()+'\n// its script: '+json.dumps([s['ro'] for s in json.load(open(f'topics/{p}/ep.json'))['scenes']]) for p in('06-borewell','01-crane')); best=0
    for tr in range(5):
        js=ask(f'''You write three.js scene code for a cartoon 3D engineering explainer.\n{api}\n{ex}\n
NEW SCRIPT, {len(E['scenes'])} scenes (index 0 first): {json.dumps([s['ro'] for s in E['scenes']])}
Write the complete scene.js. Every scene must clearly SHOW its sentence: the named part large, centred, moving. Build recognisable detailed objects (15+ parts), a cut-open view of the mechanism and a full background (ground, sky objects or room). Use a scale where the main object is 8-40 units. At least half of the scenes must show the INSIDE of the object, cut open (front half left out), with the described thing visible and moving (water, bubbles, steam, food, gears, pins). Use at least 4 clearly different camera views: whole object, inside cutaway, extreme close-up of the working part, result.
These words are refused anywhere in the file, also as variable names or in comments: import, fetch, document, window, self, eval, Function, Worker, location, constructor, Math.random, Date. For a building window write "glassPane".
{err}
Answer with one ```js code block only.''',.4,js=False,lite=False)
        b=BAN.search(js)
        if b or 'export function frame' not in js or 'export function build' not in js: err=f'Last try was refused: forbidden word or missing export ({b and b[0]}).'; print('code',tr,err); continue
        open(D+'/scene.js','w').write(js)
        r=subprocess.run(['bash','still.sh',I],capture_output=True,text=True,timeout=600); bad=[l for l in (r.stdout+r.stderr).splitlines() if 'rror' in l and '404' not in l][:6]
        if bad or not os.path.exists(W+'/a.jpg'): err='The code of the last try crashed: '+' | '.join(bad)[:900]+'\nLast code:\n'+js; print('code',tr,bad); continue
        V=ask(f'''This contact sheet shows a 3D explainer short: 2 frames per scene (20% and 90%), left to right, 10 per row. Black cells at the end are unused. Script: {json.dumps([f"{i+1}. {s['ro']}" for i,s in enumerate(E['scenes'])])}
Judge strictly as an art director. JSON: {{"scenes":[{{"scene":1,"score":1-10,"problem":"what is wrong and how to fix it"}}],"overall":1-10}}. Score under 6 when the picture is empty, the subject is out of frame, hidden, unrecognisable, wrongly built, or does not show the sentence. Score 4 or less for any scene that talks about something inside or happening (boiling, blocking, pushing, locking) when the picture shows only the closed outside, and overall 5 or less if most scenes look like the same picture.''',0,img=W+'/a.jpg',lite=False)
        try: sc=[(v['scene'],float(v['score']),v.get('problem','')) for v in V['scenes']]; ov=float(V['overall'])
        except (KeyError,TypeError,ValueError): continue
        print('look',tr,ov,[s for _,s,_ in sc])
        if ov>=7 and len(sc)>=len(E['scenes']) and min(s for _,s,_ in sc)>=6: return True
        err=f'An art director saw the last try (overall {ov}/10). Fix: '+'; '.join(f'scene {n}: {p}' for n,s,p in sc if s<8)[:2500]+'\nKeep what worked. Last code:\n'+js
def keep(done,l): done.remove(l); json.dump(done,open('ideas_done.json','w'),ensure_ascii=False,indent=1)
def main():
    hint(CHANNEL)
    top=int(sys.argv[1]) if len(sys.argv)>1 else 12; have=sorted(os.listdir('topics')); ready={os.path.basename(f)[:-5] for f in glob.glob('ready/*.json')}
    left=[t for t in have if t not in ready]; print('stock',len(left))
    if len(left)>=top: return
    if not KEY: raise SystemExit('GEMINI_API_KEY secret is missing')
    done=json.load(open('ideas_done.json')) if os.path.exists('ideas_done.json') else []; L=[l.strip() for l in open('ideas.txt') if '|' in l and l.strip() not in done]
    if len(L)<4:
        t=[json.load(open(f'topics/{h}/ep.json'))['title'] for h in have]
        L+=[f"{x['idea']} | {'; '.join(x['wikipedia'])}" for x in ask(f'Give 8 new ideas for viral "how is it built / how does it work inside" 3D shorts (machines, construction, everyday objects). Not these: {json.dumps(t)} {json.dumps(done)}. {json.dumps(hint(CHANNEL))} JSON list of {{"idea":"Roman Urdu one line","wikipedia":["exact English Wikipedia title","second title"]}}',1)]
    x=json.load(open('topics/03-tanker/ep.json')); x.pop('sources',None); x['scenes']=[{'w':[list(p) for p in zip(s['ur'].split(),s['ro'].split())],**{k:v for k,v in s.items() if k not in('ur','ro')}} for s in x['scenes']]; ex=json.dumps(x,ensure_ascii=False)
    for l in L[:3]:
        idea,w=[x.strip() for x in l.split('|')]; print('IDEA',idea); done.append(l); json.dump(done,open('ideas_done.json','w'),ensure_ascii=False,indent=1)
        src=[x for x in(wiki(t.strip()) for t in w.split(';')) if x]
        if not src: continue
        try: E=script(idea,src,ex)
        except Busy: keep(done,l); raise
        if not E: continue
        n=1+max(int(h[:2]) if len(h.split('-')[0])==2 else int(h.split('-')[0]) for h in have); I=f"{n:02d}-"+re.sub(r'[^a-z0-9]+','-',src[0][0].lower()).strip('-')[:30]; os.makedirs(f'topics/{I}',exist_ok=True)
        json.dump(E,open(f'topics/{I}/ep.json','w'),ensure_ascii=False,indent=1); ok=False
        try: ok=scenes(I,E)
        except Busy: keep(done,l); raise
        finally:
            if not ok: shutil.rmtree(f'topics/{I}',ignore_errors=True)
        if ok: print('NEW',I,E['title']); return
    raise SystemExit('no new episode passed the checks today')
if __name__=='__main__': main()
