global.window=global;require('../site/clothes.js');
let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const shaky=(p,amt)=>{const L=[];p=[...p,p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3));for(let k=0;k<n;k++)L.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
const ph=[...Array(8)].map(()=>r()*6.3),rot=(r()-.5)*amt*.05,sx=1+(r()-.5)*amt*.06;return L.map(([x,y])=>{const w=x*sx+amt*(Math.sin(y*.09+ph[0])+Math.sin(y*.21+x*.05+ph[1])*.6+Math.sin(x*.12+ph[2])*.6),v=y+amt*(Math.sin(x*.1+ph[3])+Math.sin(x*.23+y*.06+ph[4])*.6);return [w*Math.cos(rot)-v*Math.sin(rot),w*Math.sin(rot)+v*Math.cos(rot)]})};
const user=[[125,250],[265,240],[410,220],[425,290],[470,370],[525,500],[515,530],[430,585],[365,610],[355,590],[372,490],[350,460],[338,490],[300,540],[235,575],[215,555],[165,470],[120,390],[115,320]];
console.log('user',matchClothes(user).slice(0,3).map(t=>t.type+' '+t.score.toFixed(2)).join(', '));
const t0=Date.now();for(const amt of [0,1.5,2.5,3.5]){let ok=0,t3=0,n=0;const mis={};for(const [k,[, ,l]] of Object.entries(WARDROBE))for(const d of l)for(let q=0;q<(amt?5:1);q++){const m=matchClothes(shaky(outlineOf(d[1]),amt));n++;if(m[0].type===k)ok++;else mis[k+'>'+m[0].type]=(mis[k+'>'+m[0].type]||0)+1;if(m.slice(0,4).some(x=>x.type===k))t3++}console.log('wobble',amt,'first',(ok/n*100).toFixed(0)+'%','top4',(t3/n*100).toFixed(0)+'%',Object.entries(mis).sort((a,b)=>b[1]-a[1]).slice(0,9).join(' '))}
console.log('ms each',(Date.now()-t0)/1280);
