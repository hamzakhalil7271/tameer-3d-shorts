// node render.mjs topic s.json outdir [k n | t1,t2,...]   frames k mod n, or stills
import http from 'http';import fs from 'fs';import path from 'path';import{chromium}from'playwright-core';
const[,,topic,sj,out,k,n]=process.argv,FPS=30,ty={'.js':'text/javascript','.html':'text/html','.json':'application/json','.ttf':'font/ttf'};fs.mkdirSync(out,{recursive:true});
const sv=http.createServer((q,r)=>{const p='.'+decodeURIComponent(q.url.split('?')[0]);if(p.includes('/.')||p.includes('..')||!fs.existsSync(p)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':ty[path.extname(p)]||'text/plain'});r.end(fs.readFileSync(p))}).listen(0,'127.0.0.1');
await new Promise(r=>sv.once('listening',r));
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('console',m=>['error','warning'].includes(m.type())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:${sv.address().port}/page.html?t=${topic}&s=/${sj}`);await p.waitForFunction('window.ready',null,{timeout:120000});
const tot=await p.evaluate('total');const save=async(t,f)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(`shot(${t})`)).split(',')[1],'base64'));
if(n===undefined){let i=0;for(const t of k.split(','))await save(+t<0?tot+ +t:+t,`${out}/s${String(i++).padStart(2,'0')}.jpg`)}
else{const N=Math.round(tot*FPS);const a=Math.floor(N*k/n),z=Math.floor(N*(+k+1)/n);for(let f=a;f<z;f++)await save(f/FPS,`${out}/${String(f).padStart(5,'0')}.jpg`)}
await b.close();sv.close();
