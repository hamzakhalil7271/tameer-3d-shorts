# still.sh topic : contact sheet w/<topic>/a.jpg
I=$1; mkdir -p w/$I; [ -f w/$I/s.json ] || python3 voice.py topics/$I/ep.json w/$I/s.json
T=$(python3 -c "
import json;a=0;o=[]
for s in json.load(open('w/$I/s.json'))['scenes']: o+=[a+s['dur']*.2,a+s['dur']*.9]; a+=s['dur']
print(','.join(f'{x:.2f}' for x in o))"); rm -rf w/$I/st; node render.mjs $I w/$I/s.json w/$I/st $T 2>&1 | grep -E "ERR|rror" | grep -v 404
python3 -c "
import glob
from PIL import Image
f=sorted(glob.glob('w/$I/st/*.jpg'));o=Image.new('RGB',(2000,712))
for i,p in enumerate(f): o.paste(Image.open(p).resize((200,356)),(i%10*200,i//10*356))
o.save('w/$I/a.jpg')"
