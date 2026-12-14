/* Living parchment: per-phase page material, persistent fracture network, corner corruption, text contrast. Decorative layer is fixed, inert and separate from the text. */
(function(){
var m=/\/c(\d\d)\.html$/.exec(location.pathname);if(!m||!window.CCEvolve||!window.CC_PHASES)return;
var n=+m[1],k=n-1,de=document.documentElement,E=CCEvolve,t=E.tokens(n),ph=CC_PHASES[k];
function h2r(h){h=h.replace('#','');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function r2h(a){return'#'+a.map(function(v){return('0'+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)}).join('')}
function mix(a,b,x){var p=h2r(a),q=h2r(b);return r2h([0,1,2].map(function(i){return p[i]+(q[i]-p[i])*x}))}
function lum(h){var c=h2r(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function cr(a,b){var x=lum(a),y=lum(b);if(x<y){var z=x;x=y;y=z}return(x+.05)/(y+.05)}
function ensure(c,bg,min){var dark=lum(bg)<.25,i=0;while(cr(c,bg)<min&&i++<30)c=mix(c,dark?'#ffffff':'#000000',.09);return c}
var PAGE=['#E8D9BC','#D1B994','#B29A7D','#89705E','#60494A','#39292E','#21171C','#100B10','#120D12','#150F16','#171119','#19131D','#1B1520','#1D1824','#1F1B29','#21202E','#242536','#343D51','#4D5C72','#708399','#98AABA','#BBCBD6','#D7E1E6','#E9E8DF'];
var b=t.book,bg=PAGE[k],opts=b===1?['#2a1812','#efe3cc']:b===2?['#1b1226','#dcd6ea']:['#1b2438','#e6ecf5'];
var fg=cr(opts[0],bg)>=cr(opts[1],bg)?opts[0]:opts[1],guard=0;
while(cr(fg,bg)<5.6&&guard++<40){bg=mix(bg,lum(fg)>.4?'#000000':'#ffffff',.03)}   /* keep reading contrast: mid-tones are nudged away from the text colour */
var dark=lum(bg)<.25;
var CR='#e0202e',AM='#a878f0',SA='#4a96f0',ill=r2h([0,1,2].map(function(i){return h2r(CR)[i]*ph.crimsonRatio+h2r(AM)[i]*ph.amethystRatio+h2r(SA)[i]*ph.sapphireRatio}));
var s=de.style;s.setProperty('--bg',bg);s.setProperty('--fg',fg);s.setProperty('--pbg',bg);s.setProperty('--pfg',fg);
var acc0=getComputedStyle(de).getPropertyValue('--acc').trim()||'#7a1616';var acc=ensure(acc0,bg,5);s.setProperty('--acc',acc);s.setProperty('--kc',acc);
/* growth of the fracture network: Book I grows, Book II keeps it, Book III heals it into seams */
var p1=b===1?(k%8)/7:1,reveal=b===1?.04+.96*Math.pow(p1,1.6):1,heal=b===3?((k-16)/7):0,
    glow=b===1?.12+.8*p1:b===2?.6-.25*((k-8)/7):.5+.3*heal,wid=b===1?1.1+1.5*p1:b===2?2.4-.8*((k-8)/7):1.6-.7*heal;
var cor=b===1?.05+.6*p1:b===2?.6-.12*((k-8)/7):.46-.4*heal;     /* corner corruption */
s.setProperty('--cor',cor.toFixed(2));s.setProperty('--ill',ill);
de.setAttribute('data-evo',dark?'dark':'light');
/* grain: tiny tiled noise, strongest on fresh parchment */
var grain=(b===1?.16-.12*p1:b===2?.03:.05+.04*heal).toFixed(3);
s.setProperty('--grain','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .22 0 0 0 0 .15 0 0 0 .9 0"/></filter><rect width="160" height="160" filter="url(#n)" opacity="'+grain+'"/></svg>')+'")');
/* dark pages get light ornaments, titles and seals */
if(dark){var t2=Object.assign({},t,{ring:mix(t.ring,'#f0d9a0',.55),mid:mix(t.hi,'#ffffff',.35),shadow:mix(t.shadow,'#ffffff',.35)});E.setDeco(t2);
  var sv=document.querySelector('main p.sealwrap > svg.seal');if(sv)sv.outerHTML=E.seal(t2);var ew=document.querySelector('.endwrap');if(ew)ew.innerHTML=E.endSvg(t2)}
/* inline colours (names, headings) are lifted or deepened until they read on this page */
[].forEach.call(document.querySelectorAll('main [style*="color"]'),function(e){if(e.classList.contains('ctitle'))return;var c=e.style.color;if(!c)return;var m=/rgb\((\d+),\s*(\d+),\s*(\d+)\)/.exec(c);if(!m)return;var h=r2h([+m[1],+m[2],+m[3]]);var h2=ensure(h,bg,5);if(h2!==h)e.style.color=h2});
/* the Craigslist's own entries: illuminated inscriptions in the phase's dominant magic colour */
var dom=ph.crimsonRatio>=ph.amethystRatio&&ph.crimsonRatio>=ph.sapphireRatio?CR:ph.amethystRatio>=ph.sapphireRatio?AM:SA,ent=ensure(mix(dom,dark?'#ffffff':'#000000',dark?.38:.3),bg,6.5);
var core=dark?ensure(mix(dom,'#ffffff',.78),bg,7):ensure(mix(dom,'#000000',.45),bg,7);
s.setProperty('--ent',core);s.setProperty('--entglow',dark?dom+'66':dom+'30');s.setProperty('--entc',dom);
s.setProperty('--entts',dark?'0 0 1px '+core+',0 0 4px '+dom+',0 0 10px '+dom+',0 0 22px '+dom+',0 0 40px '+dom+'99':'0 0 1px '+dom+'cc,0 0 5px '+dom+'88,0 0 12px '+dom+'55');
s.setProperty('--entsvg','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 16" width="220" height="16"><defs><linearGradient id="g"><stop offset="0" stop-color="'+dom+'" stop-opacity="0"/><stop offset=".5" stop-color="'+dom+'"/><stop offset="1" stop-color="'+dom+'" stop-opacity="0"/></linearGradient></defs><path d="M0 8H92M128 8H220" stroke="url(#g)" stroke-width="1.4"/><path d="M110 1L116 8L110 15L104 8Z" fill="'+dom+'"/><path d="M110 4L113 8L110 12L107 8Z" fill="'+(dark?'#fff':'#fff')+'" fill-opacity=".85"/></svg>')+'")');
/* fracture network: one seeded network, revealed progressively, so the same cracks grow, then heal */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var R=rng(20261214),W=1000,H=1600,O=[[0,0,.7],[W,0,2.4],[0,H,-.7],[W,H,3.9],[0,520,.1],[0,1120,-.2],[W,720,3.1],[W,1300,3.4],[300,0,1.5],[720,0,1.7],[260,H,-1.5],[760,H,-1.6]];
function walk(x,y,a,n,st,born0,span,lv){var pts=[[x,y,born0]],br=[];for(var i=1;i<=n;i++){a+=(R()-.5)*.9;x+=Math.cos(a)*st*(1-i/(n*1.6));y+=Math.sin(a)*st*(1-i/(n*1.6));var bo=born0+span*i/n;pts.push([x,y,bo]);if(lv<2&&i>2&&R()<(lv?.2:.38)){br.push(walk(x,y,a+(R()<.5?-1:1)*(.5+R()*.6),Math.round(n*(lv?.4:.55)),st*.8,bo+.12,span*.7,lv+1))}}return{pts:pts,br:br}}
var RU=rng(555),cracks=O.map(function(o){var c=walk(o[0],o[1],o[2]+(R()-.5)*.4,20,44,0,.5,0);c.u=RU();return c});
function dpath(c,rv){var d='';(function rec(c){var seg=c.pts.filter(function(p){return p[2]<=rv});if(seg.length>1)d+='M'+seg.map(function(p){return p[0].toFixed(0)+' '+p[1].toFixed(0)}).join('L');c.br.forEach(rec)})(c);return d}
var D=cracks.map(function(c){return dpath(c,reveal)}).join('');
function grp(lo,hi){return cracks.filter(function(c){return c.u>=lo&&c.u<hi}).map(function(c){return dpath(c,reveal)}).join('')}
var c1=ph.crimsonRatio,c2=c1+ph.amethystRatio,Dc=grp(0,c1),Da=grp(c1,c2),Ds=grp(c2,1.01);
var NS='http://www.w3.org/2000/svg';
var edge=b===3?'#e4ecfa':'#ffeedd',rec=b===3?Math.max(0,.9-heal*1.1):.9;
var sh='';var ns=b===1?Math.max(0,k-2):b===2?6-Math.round((k-8)*.3):Math.max(0,4-Math.round(heal*5));
var RS=rng(777);[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(function(c){for(var i=0;i<Math.min(ns,6);i++){var L=28+RS()*70,w=10+RS()*18,a=RS()*1.3,x=c[0]+c[2]*(10+RS()*90),y=c[1]+c[3]*(10+RS()*120);sh+='<path d="M'+x.toFixed(0)+' '+y.toFixed(0)+' l'+(c[2]*L*Math.cos(a)).toFixed(0)+' '+(c[3]*L*Math.sin(a)).toFixed(0)+' l'+(-c[2]*w).toFixed(0)+' '+(c[3]*w*.4).toFixed(0)+'z"/>'}});
var svg='<svg xmlns="'+NS+'" viewBox="0 0 1000 1600" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>'
 +'<radialGradient id="mg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#262626"/><stop offset=".55" stop-color="#262626"/><stop offset="1" stop-color="#fff"/></radialGradient>'
 +'<radialGradient id="mg2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6a6a6a"/><stop offset=".5" stop-color="#6a6a6a"/><stop offset="1" stop-color="#fff"/></radialGradient>'
 +'<mask id="m1" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1600"><rect width="1000" height="1600" fill="#fff"/><ellipse cx="500" cy="800" rx="520" ry="880" fill="url(#mg)"/></mask>'
 +'<mask id="m2" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1600"><rect width="1000" height="1600" fill="#fff"/><ellipse cx="500" cy="800" rx="520" ry="880" fill="url(#mg2)"/></mask></defs>'
 +'<g class="cr" fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">'
 +'<path d="'+D+'" stroke="#050205" stroke-opacity="'+(.85*rec).toFixed(2)+'" stroke-width="'+(wid*1.7).toFixed(2)+'" vector-effect="non-scaling-stroke"/>'
 +[[Dc,CR],[Da,AM],[Ds,SA]].map(function(g){return g[0]?'<path d="'+g[0]+'" stroke="'+g[1]+'" stroke-opacity="'+Math.min(1,glow).toFixed(2)+'" stroke-width="'+(wid*.6).toFixed(2)+'" vector-effect="non-scaling-stroke"/>':''}).join('')
 +'<path d="'+D+'" stroke="'+edge+'" stroke-opacity="'+(b===3?.55:.22).toFixed(2)+'" stroke-width=".6" transform="translate(-1.2 -1.2)" vector-effect="non-scaling-stroke"/>'
 +'</g><g class="sh" fill="'+ill+'" fill-opacity="'+(.25+glow*.35).toFixed(2)+'" stroke="'+(dark?'#000':'#2a1812')+'" stroke-opacity=".5" stroke-width=".8">'+sh+'</g></svg>';
var fx=document.createElement('div');fx.className='fx';fx.setAttribute('aria-hidden','true');fx.innerHTML=svg;document.body.insertBefore(fx,document.body.firstChild);
/* chapter opening and closing pages carry the most dramatic damage */
var last=-1;setInterval(function(){var st=window.CCReader&&CCReader.state();if(!st)return;var e=st.page===0||st.page===st.pages-1;if(e!==last){last=e;fx.classList.toggle('open',e)}},300);
})();
