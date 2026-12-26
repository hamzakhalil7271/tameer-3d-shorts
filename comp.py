"""comp.py s.json framesdir out.mp4 : voice + light music + effects + video"""
import json,sys,os,subprocess,numpy as np
S=json.load(open(sys.argv[1]));O=os.path.dirname(sys.argv[1]);SR=44100;R=np.random.default_rng(3)
N=int(sum(s['dur'] for s in S['scenes'])*SR);v=np.zeros(N+SR);fx=np.zeros(N+SR);mu=np.zeros(N+SR)
def put(b,x,t,g=1): i=int(max(0,t)*SR);n=min(len(x),len(b)-i);b[i:i+n]+=x[:n]*g
def dec(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
def T(d): return np.arange(int(d*SR))/SR
def whoosh():
    t=T(.45);n=R.normal(size=len(t));k=np.convolve(n,np.ones(40)/40,'same');return k*np.sin(np.pi*t/.45)**2*1.6
def clank(): t=T(.35);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,d in((820,16),(1370,22),(2210,30)))*.3
def ding(): t=T(.6);return (np.sin(2*np.pi*988*t)*np.exp(-t*7)+np.sin(2*np.pi*1319*t)*(t>.09)*np.exp(-(t-.09)*7))*.4
def buzz(): t=T(.4);return np.sign(np.sin(2*np.pi*150*t))*np.exp(-t*6)*.28
def pluck(f): t=T(.7);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*np.exp(-t*6.5)
a=0;SF=dict(whoosh=whoosh,clank=clank,ding=ding,buzz=buzz)
for i,s in enumerate(S['scenes']):
    put(v,dec(f'{O}/v{i}.mp3'),a)
    if i: put(fx,whoosh(),a-.2,.35)
    for n,u in s.get('sfx',[]): put(fx,SF[n](),a+u*s['dur'],.5)
    a+=s['dur']
ch=[(220,262,330),(175,220,262),(131,165,196),(196,247,294)];b=60/112/2
for k in range(int(N/SR/b)): c=ch[k//16%4];put(mu,pluck(c[(0,2,1,2,0,1,2,1)[k%8]]*(2 if k%4==3 else 1)),k*b,.5)
m=(v/max(1e-6,abs(v).max())*.9+fx*.5+mu*.075)[:N];m[-SR//4:]*=np.linspace(1,0,SR//4)
m.astype(np.float32).tofile(f'{O}/a.raw')
subprocess.run(['ffmpeg','-v','error','-y','-framerate','30','-i',f'{sys.argv[2]}/%05d.jpg','-f','f32le','-ar',str(SR),'-ac','1','-i',f'{O}/a.raw','-af','loudnorm=I=-14:TP=-1.2','-ar','48000','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',sys.argv[3]],check=True)
