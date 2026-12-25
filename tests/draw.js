const p=require('puppeteer-core'),fs=require('fs'),path=require('path'),http=require('http');
(async()=>{const srv=http.createServer((q,r)=>{fs.readFile(path.join(__dirname,'../site',q.url==='/'?'index.html':q.url.split('?')[0]),(e,d)=>{r.writeHead(e?404:200,{'content-type':{'.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(q.url)]||'text/html'});r.end(d)})}).listen(0);
const [,,w,h,tag,...st]=process.argv,b=await p.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'}),args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'].concat(process.env.HTTPS_PROXY?['--proxy-server='+process.env.HTTPS_PROXY,'--proxy-bypass-list=127.0.0.1']:[])});
const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));g.on('console',m=>/error/.test(m.type())&&console.log(m.text()));await g.setViewport({width:+w,height:+h});await g.goto('http://127.0.0.1:'+srv.address().port,{waitUntil:'load',timeout:40000});await g.evaluate(()=>{Thread.stop=1;document.documentElement.style.scrollBehavior='auto'});
console.log('overflow',await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth));

const D={shorts:[[125,250],[265,240],[410,220],[425,290],[470,370],[525,500],[515,530],[430,585],[365,610],[355,590],[372,490],[350,460],[338,490],[300,540],[235,575],[215,555],[165,470],[120,390],[115,320]],
tshirt:[[230,150],[270,172],[320,148],[390,175],[450,250],[405,290],[375,262],[380,480],[190,470],[196,265],[160,300],[110,255],[170,180]],
pants:[[220,120],[350,126],[362,260],[372,560],[310,566],[290,290],[262,560],[196,552],[205,250]],
gown:[[240,110],[262,150],[290,152],[318,112],[322,190],[300,250],[440,580],[90,570],[262,250],[236,185]],
frock:[[235,130],[285,150],[330,128],[385,190],[350,220],[325,200],[318,270],[430,470],[110,462],[250,268],[240,205],[212,226],[170,196]],
shirt:[[230,120],[275,145],[325,118],[385,150],[455,400],[410,412],[368,240],[372,480],[192,476],[196,240],[150,410],[104,396],[170,150]]};
for(const [k,p] of Object.entries(D)){await g.evaluate(()=>{const r=document.getElementById('pad').getBoundingClientRect();scrollTo(0,scrollY+r.top-90)});const r=await g.evaluate(()=>{const r=document.getElementById('pad').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});
const z=Math.min(r[2]/560,r[3]/660),q=p.map(([x,y])=>[r[0]+r[2]/2+(x-280)*z,r[1]+r[3]/2+(y-350)*z]);await g.mouse.move(...q[0]);await g.mouse.down();for(const c of q.slice(1))await g.mouse.move(...c,{steps:5});await g.mouse.up();
console.log(k,'->',await g.evaluate(()=>document.getElementById('saw').innerText.replace(/\s+/g,' ')+' | '+document.getElementById('match').innerText.replace(/\s+/g,' ')))}
await g.evaluate(()=>{Thread.measure();let t=performance.now()+50;for(let i=0;i<90;i++){t+=40;Thread.quiet=i<89;Thread.frame(.04);Thread.tick(t)}const r=document.getElementById('s-fash').getBoundingClientRect();});await g.screenshot({path:`${__dirname}/screenshots/${tag}-draw.jpg`,type:'jpeg',quality:80});
await b.close();srv.close()})().catch(e=>{console.log(e);process.exit(1)})