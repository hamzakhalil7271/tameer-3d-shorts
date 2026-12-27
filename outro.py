"""Like / Subscribe / Share ending (4 s) after the last frame of a finished video.
outro.py FILE.mp4      adds it to one file, in place (does nothing when it is already there)
outro.py --stock       adds it to every video in ready/ (release file + sha256 + duration); needs GH_TOKEN"""
import glob,hashlib,json,math,os,subprocess,sys,time
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageFont
HERE=os.path.dirname(os.path.abspath(__file__));C=json.load(open(HERE+'/outro.json',encoding='utf-8'))
W,H,D,SR,MARK=1080,1920,4.0,48000,'outro-v1';TH=tuple(C['color'])
run=lambda *a,**k:subprocess.run(a,check=True,**k)
def F(s):
    f=ImageFont.truetype(HERE+'/Poppins.ttf',s)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
def probe(p): return json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',p,capture_output=True).stdout)
def fit(t,s,w):
    while F(s).getlength(t)>w: s-=2
    return F(s)
def icon(kind,col):
    im=Image.new('RGBA',(300,300));d=ImageDraw.Draw(im)
    if kind=='like':
        d.rounded_rectangle((48,140,98,250),12,fill=col);d.rounded_rectangle((112,130,245,250),30,fill=col)
        d.polygon([(112,150),(150,50),(180,46),(192,70),(178,140),(112,170)],fill=col);d.ellipse((146,42,194,90),fill=col)
    elif kind=='sub':
        d.pieslice((78,58,222,202),180,360,fill=col);d.rectangle((78,129,222,205),fill=col);d.rounded_rectangle((52,195,248,222),13,fill=col);d.ellipse((130,38,170,78),fill=col);d.pieslice((122,215,178,265),0,180,fill=col)
    else:
        d.polygon([(165,50),(262,135),(165,220)],fill=col);d.line([(60,240),(75,175),(120,142),(175,135)],fill=col,width=44,joint='curve');d.ellipse((38,218,82,262),fill=col)
    return im.resize((96,96),Image.LANCZOS)
def button(kind,text,bg,on):
    w,h=800,168;im=Image.new('RGBA',(w+40,h+50));d=ImageDraw.Draw(im)
    d.rounded_rectangle((20,28,w+20,h+34),84,fill=(0,0,0,110));d.rounded_rectangle((20,16,w+20,h+16),84,fill=bg,outline=(255,255,255),width=6)
    d.ellipse((38,34,170,166),fill=(255,255,255));im.alpha_composite(icon(kind,TH if on else bg),(56,52))
    d.text(((186+w)/2,100),text,font=fit(text,66,w-240),fill=(255,255,255),anchor='mm');return im
def pill(text):
    f=fit(text,58,880);w=int(f.getlength(text))+80;im=Image.new('RGBA',(w,116));d=ImageDraw.Draw(im)
    d.rounded_rectangle((3,3,w-4,112),55,fill=TH,outline=(15,15,15),width=6);d.text((w/2,58),text,font=f,fill=(15,15,15) if sum(TH)>330 else (255,255,255),anchor='mm');return im
def paste(im,o,cx,cy,k=1):
    if k<=.02: return
    if abs(k-1)>.003: o=o.resize((max(1,int(o.width*k)),max(1,int(o.height*k))),Image.BILINEAR)
    im.paste(o,(int(cx-o.width/2),int(cy-o.height/2)),o)
def pop(t):   # 0 -> 1 with a small overshoot
    u=min(1,max(0,t/.32));return 1+2.2*(u-1)**3+1.2*(u-1)**2 if u>0 else 0
RED,BLUE,GREEN,GREY=(214,34,48),(30,98,214),(34,150,88),(84,88,100)
B=[('like',.35,1.25,('LIKE KARO','SHUKRIYA!'),(BLUE,BLUE)),('sub',.55,1.95,('SUBSCRIBE KARO','SUBSCRIBED!'),(RED,GREY)),('share',.75,2.65,('SHARE KARO','DOSTON KO BHEJO!'),(GREEN,GREEN))]
def frames(last,fps,sink):
    small=last.resize((270,480)).filter(ImageFilter.GaussianBlur(5)).resize((W,H),Image.BICUBIC);bg=Image.blend(small,Image.new('RGB',(W,H),(10,12,20)),.66)
    name,line=pill(C['name']),pill(C['line']);bt=[[button(k,x[i],c[i],i) for i in(0,1)] for k,_,_,x,c in B]
    for j in range(round(D*fps)):
        t=j/fps;im=Image.blend(last,bg,t/.3) if t<.3 else bg.copy()
        paste(im,name,W/2,480,pop(t-.15))
        for i,(_,a,c,_,_) in enumerate(B):
            y=700+i*215;k=pop(t-a)
            if c-.12<t<c+.16: k*=1-.09*math.sin(math.pi*(t-c+.12)/.28)
            u=(t-c)/.5
            paste(im,bt[i][t>=c],W/2,y,k)
            if 0<u<1:
                r=int(66+80*u);ring=Image.new('RGBA',(r*2+8,r*2+8));ImageDraw.Draw(ring).ellipse((4,4,r*2+4,r*2+4),outline=(255,255,255,int(230*(1-u))),width=7);paste(im,ring,W/2-316,y-5)
        paste(im,line,W/2,1345,pop(t-3.0)*.86)
        sink.write(im.tobytes())
def sound(path):
    n=int(D*SR);m=np.zeros(n)
    def put(x,t,g): i=int(t*SR);m[i:i+len(x)]+=x[:n-i]*g
    T=lambda d:np.arange(int(d*SR))/SR
    for _,a,c,_,_ in B:
        t=T(.1);put(np.sin(2*np.pi*(300*t+2500*t*t))*np.exp(-t*32),a,.16)
        t=T(.05);put(np.sin(2*np.pi*1500*t)*np.exp(-t*110),c,.3)
        t=T(.5);put(np.sin(2*np.pi*988*t)*np.exp(-t*9)*np.minimum(1,t/.004),c+.05,.13)
    (m*32767).astype('<i2').tofile(path)
def add(p):
    i=probe(p)
    if i['format'].get('tags',{}).get('comment')==MARK: print('already there:',p);return False
    v=next(s for s in i['streams'] if s['codec_type']=='video');a,b=map(int,v['r_frame_rate'].split('/'));fps=a/b
    assert (v['width'],v['height'])==(W,H);dur=float(v.get('duration') or i['format']['duration']);w=p+'.tmp';os.makedirs(w,exist_ok=True)
    run('ffmpeg','-v','error','-y','-sseof','-0.5','-i',p,'-update','1',w+'/last.png');sound(w+'/a.raw')
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-i',p,'-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',f'{a}/{b}','-i','-','-f','s16le','-ar',str(SR),'-ac','1','-i',w+'/a.raw','-filter_complex',
        f'[1:v]scale=out_color_matrix=bt601:out_range=tv,format=yuv420p,setsar=1[o];[0:v]format=yuv420p,setsar=1[m];[m][o]concat=n=2:v=1[v];[0:a]aresample={SR},aformat=channel_layouts=mono,apad,atrim=0:{dur:.4f}[x];[2:a]aformat=sample_fmts=fltp:channel_layouts=mono[y];[x][y]concat=n=2:v=0:a=1[s]',
        '-map','[v]','-map','[s]','-c:v','libx264','-preset','medium','-crf','20','-maxrate','10M','-bufsize','20M','-c:a','aac','-b:a','160k','-metadata','comment='+MARK,'-movflags','+faststart',w+'/out.mp4'],stdin=subprocess.PIPE)
    frames(Image.open(w+'/last.png').convert('RGB'),fps,e.stdin);e.stdin.close();assert e.wait()==0
    n=float(probe(w+'/out.mp4')['format']['duration']);assert abs(n-dur-D)<.4,(dur,n)
    os.replace(w+'/out.mp4',p);[os.remove(f) for f in glob.glob(w+'/*')];os.rmdir(w);print('outro added:',p,round(n,2));return True
def stock():
    for j in sorted(glob.glob('ready/*.json')):
        E=json.load(open(j,encoding='utf-8'));u=E['video'];tag,f=u.split('/')[-2:]
        run('gh','release','download',tag,'-p',f,'--clobber')
        assert hashlib.sha256(open(f,'rb').read()).hexdigest()==E['video_sha256'],j
        if not add(f): continue
        E['video_sha256']=hashlib.sha256(open(f,'rb').read()).hexdigest();E['duration']=round(float(probe(f)['format']['duration']),2)
        run('gh','release','upload',tag,f,'--clobber');json.dump(E,open(j,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
if __name__=='__main__': stock() if sys.argv[1]=='--stock' else add(sys.argv[1])
