/* Phase evolution tokens, title treatment and chapter seals. Reads CC_PHASES; sets CSS custom properties; no external dependencies. */
(function(){
function h2r(h){h=h.replace('#','');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function mix(a,b,t){var x=h2r(a),y=h2r(b),r=[0,1,2].map(function(i){return Math.round(x[i]+(y[i]-x[i])*t)});return'#'+r.map(function(v){return('0'+v.toString(16)).slice(-2)}).join('')}
function rgba(h,a){var x=h2r(h);return'rgba('+x[0]+','+x[1]+','+x[2]+','+a+')'}
function tokens(n){
  var P=(window.CC_PHASES||[])[n-1]||{},b=Math.ceil(n/8),p=((n-1)%8)/7,t={n:n,book:b,p:p,horn:P.hornScale||0,acc:P.primaryAccent||'#9b1c24',roman:P.roman||''};
  if(b===1){
    t.hi=mix('#c9a24d','#a8606a',p);t.mid=mix('#6b4a22','#2a161a',p);t.lo=mix('#2a1812','#070308',p);t.edge=mix('#2a1812','#000000',p);
    t.shadow=mix('#a8864f','#a31c26',p);t.depth=(1+p*2.2).toFixed(1);t.glow=rgba('#b3121f',(.03+p*.12).toFixed(2));t.ls=(.01+p*.045).toFixed(3)+'em';t.ring=mix('#c9a24d','#7a1520',p);t.fill=mix('#3a2418','#0a0509',p);
  }else if(b===2){
    t.hi=mix('#b9a27a','#cbb8e6',p);t.mid=mix('#3a1a2c','#33205a',p);t.lo=mix('#1c1214','#120a22',p);t.edge=mix('#0c0508','#0a0612',p);
    t.shadow=mix('#9b1c34','#7a4fb8',p);t.depth=(3-p).toFixed(1);t.glow=rgba(mix('#b3121f','#8a5ad0',p),(.16-p*.04).toFixed(2));t.ls=(.05-p*.02).toFixed(3)+'em';t.ring=mix('#9a8660','#b9a3dc',p);t.fill=mix('#1c0f1a','#160d28',p);
  }else{
    t.hi=mix('#d6dae6','#f2f6ff',p);t.mid=mix('#2c2f66','#2f72bd',p);t.lo=mix('#14163a','#0c2a58',p);t.edge=mix('#0c0f2a','#081a3a',p);
    t.shadow=mix('#4a4f9a','#2e72c0',p);t.depth=(2-p*.5).toFixed(1);t.glow=rgba(mix('#5a5ab8','#3c86e0',p),(.1+p*.12).toFixed(2));t.ls=(.03+p*.045).toFixed(3)+'em';t.ring=mix('#a8b0c8','#e4ecfa',p);t.fill=mix('#14163a','#0a2250',p);
  }
  t.dk1=mix(t.acc,'#ffffff',.7);t.dk2=mix(t.acc,'#ffffff',.45);t.dk3=mix(t.acc,'#ffffff',.2);
  return t;
}
function apply(el,t){var s=el.style;s.setProperty('--th',t.hi);s.setProperty('--tm',t.mid);s.setProperty('--tl',t.lo);s.setProperty('--te',t.edge);s.setProperty('--ts',t.shadow);s.setProperty('--td',t.depth+'px');s.setProperty('--tg',t.glow);s.setProperty('--tls',t.ls);s.setProperty('--d1',t.dk1);s.setProperty('--d2',t.dk2);s.setProperty('--d3',t.dk3);s.setProperty('--tr',t.ring)}
function pts(cx,cy,k,R,r,rot){var o=[];for(var i=0;i<k*2;i++){var a=rot+Math.PI*i/k,rr=i%2?r:R;o.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return o.join(' ')}
function poly(cx,cy,k,R,rot){var o=[];for(var i=0;i<k;i++){var a=rot+2*Math.PI*i/k;o.push((cx+R*Math.cos(a)).toFixed(1)+','+(cy+R*Math.sin(a)).toFixed(1))}return o.join(' ')}
function sealParts(t,id){
  var b=t.book,p=t.p,g='',deco='',fr='';
  g='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+t.hi+'"/><stop offset=".5" stop-color="'+t.ring+'"/><stop offset="1" stop-color="'+t.mid+'"/></linearGradient></defs>';
  if(b===1){
    var k=8+Math.round(p*8),R=52+p*6,hs=.5+t.horn*.9;
    deco='<polygon points="'+pts(60,66,k,R,44,-Math.PI/2)+'" fill="'+t.fill+'" stroke="url(#'+id+')" stroke-width="2" stroke-linejoin="miter"/>'
     +'<g transform="translate(60 22) scale('+hs.toFixed(2)+')" fill="none" stroke="url(#'+id+')" stroke-width="3" stroke-linecap="round"><path d="M-6 6 C-16 0 -20 -10 -14 -20 C-14 -10 -10 -4 -2 0"/><path d="M6 6 C16 0 20 -10 14 -20 C14 -10 10 -4 2 0"/></g>'
     +'<circle cx="60" cy="66" r="37" fill="'+t.fill+'" stroke="'+t.edge+'" stroke-width="1.5"/>';
    var nf=1+Math.round(p*5),ang=[.4,2.2,3.7,5.2,1.3,4.5];for(var i=0;i<nf;i++){var a=ang[i],x1=60+16*Math.cos(a),y1=66+16*Math.sin(a),x2=60+37*Math.cos(a+.15),y2=66+37*Math.sin(a+.15);fr+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+' L'+((x1+x2)/2+3).toFixed(1)+' '+((y1+y2)/2-2).toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" fill="none" stroke="#e0202e" stroke-opacity="'+(.35+p*.55).toFixed(2)+'" stroke-width="1.4"/>'}
  }else if(b===2){
    var k2=8+Math.round(p*8),hs2=.15+t.horn*.55;
    deco='<polygon points="'+poly(60,66,8,52,Math.PI/8)+'" fill="'+t.fill+'" stroke="url(#'+id+')" stroke-width="2"/>'
     +'<circle cx="60" cy="66" r="44" fill="none" stroke="'+t.ring+'" stroke-opacity=".55" stroke-width="1" stroke-dasharray="2 '+(7-p*3).toFixed(1)+'"/>'
     +'<g transform="translate(60 18) scale('+hs2.toFixed(2)+')" fill="none" stroke="url(#'+id+')" stroke-width="4" stroke-linecap="round"><path d="M-6 6 C-16 0 -20 -10 -14 -20"/><path d="M6 6 C16 0 20 -10 14 -20"/></g>'
     +'<circle cx="60" cy="66" r="37" fill="'+t.fill+'" stroke="'+t.shadow+'" stroke-width="1.5"/>';
    var nf2=Math.round(4-p*3);ang=[.5,2.6,4.2,5.6];for(i=0;i<nf2;i++){a=ang[i];x1=60+22*Math.cos(a);y1=66+22*Math.sin(a);x2=60+37*Math.cos(a+.1);y2=66+37*Math.sin(a+.1);fr+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="'+t.shadow+'" stroke-opacity="'+(.7-p*.3).toFixed(2)+'" stroke-width="1.2"/>'}
  }else{
    var wl=.45+p*.55;
    deco='<g fill="none" stroke="url(#'+id+')" stroke-width="1.6" stroke-linecap="round">'
     +[-1,1].map(function(s){var o='';for(var j=0;j<4;j++){var y=58+j*7,x=60+s*(46+j*3+wl*10*(3-j)/3);o+='<path d="M'+(60+s*40)+' '+(y+4)+' Q'+(60+s*(48+wl*8))+' '+(y-6-wl*8)+' '+x.toFixed(1)+' '+(y-2-wl*10+j*2).toFixed(1)+'"/>'}return o}).join('')+'</g>'
     +'<circle cx="60" cy="66" r="47" fill="none" stroke="url(#'+id+')" stroke-width="1.2" stroke-opacity=".8"/>'
     +'<circle cx="60" cy="66" r="42" fill="'+t.fill+'" stroke="url(#'+id+')" stroke-width="2.2"/>'
     +'<ellipse cx="60" cy="20" rx="'+(10+p*6).toFixed(1)+'" ry="'+(3+p*1.5).toFixed(1)+'" fill="none" stroke="'+t.ring+'" stroke-width="1.6"/>'
     +[[22,30],[98,34],[16,76],[104,80]].slice(0,2+Math.round(p*2)).map(function(s){return'<path d="M'+s[0]+' '+(s[1]-4)+' L'+(s[0]+1.2)+' '+(s[1]-1.2)+' L'+(s[0]+4)+' '+s[1]+' L'+(s[0]+1.2)+' '+(s[1]+1.2)+' L'+s[0]+' '+(s[1]+4)+' L'+(s[0]-1.2)+' '+(s[1]+1.2)+' L'+(s[0]-4)+' '+s[1]+' L'+(s[0]-1.2)+' '+(s[1]-1.2)+' Z" fill="'+t.ring+'"/>'}).join('');
    fr='<path d="M38 80 Q52 60 70 72 T86 58" fill="none" stroke="'+t.shadow+'" stroke-width="1.6" stroke-opacity="'+(.55+p*.4).toFixed(2)+'"/>';
  }
  return g+deco+fr;
}
function seal(t,label,cls){
  var id='sg'+t.n+(cls||''),r=label||t.roman,b=t.book,p=t.p,fs=r.length<=2?34:r.length<=3?25:r.length<=4?21:18,num=b===1?mix('#e6c878','#ff7a66',p):b===2?mix('#d8c090','#e6d6ff',p):'#f4f8ff';
  return'<svg class="seal" viewBox="0 0 120 120" width="84" height="84" aria-hidden="true" focusable="false">'+sealParts(t,id)+'<text x="60" y="'+(66+fs*.34)+'" text-anchor="middle" font-size="'+fs+'" fill="'+num+'" stroke="'+t.edge+'" stroke-width="'+(r.length>3?.2:.6)+'" paint-order="stroke" style="font-family:EBG,Georgia,serif;font-weight:700">'+r+'</text></svg>';
}
function uri(svg){return'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'}
function ornBody(t,W,H,k){
  /* shared divider/ending ornament: lines either side of a book-specific centre motif; k scales the centre */
  var b=t.book,p=t.p,c=W/2,y=H/2,L=b===2||b===3?mix(t.mid,t.shadow,.4):t.ring,A=t.shadow,o='';
  var gap=14*k,line=function(x1,x2,col,w,op){return'<path d="M'+x1+' '+y+' L'+x2+' '+y+'" stroke="'+col+'" stroke-width="'+w+'" stroke-opacity="'+op+'" fill="none"/>'};
  if(b===0){o=line(8,c-gap,L,1,.8)+line(c+gap,W-8,L,1,.8)+'<path d="M'+c+' '+(y-6*k)+' L'+(c+5*k)+' '+y+' L'+c+' '+(y+6*k)+' L'+(c-5*k)+' '+y+' Z" fill="none" stroke="'+L+'" stroke-width="1.2"/>'}
  else if(b===1){
    var th=2+p*4;o=line(8,c-gap,L,1.4,.9)+line(c+gap,W-8,L,1.4,.9);
    [-1,1].forEach(function(s){for(var i=0;i<2;i++){var x=c+s*(gap+8+i*20);o+='<path d="M'+x+' '+y+' L'+(x+s*3)+' '+(y-th-i*2)+' L'+(x+s*7)+' '+y+'" fill="'+L+'" fill-opacity=".85"/>'}});
    o+='<path d="M'+(c-gap+2)+' '+y+' L'+(c-5)+' '+(y-3-p*3)+' L'+(c-1)+' '+(y+3)+' L'+(c+3)+' '+(y-4-p*3)+' L'+(c+gap-2)+' '+y+'" fill="none" stroke="#e0202e" stroke-opacity="'+(.5+p*.45).toFixed(2)+'" stroke-width="1.3"/><path d="M'+c+' '+(y-8*k)+' L'+(c+4*k)+' '+y+' L'+c+' '+(y+8*k)+' L'+(c-4*k)+' '+y+' Z" fill="'+t.fill+'" stroke="'+L+'" stroke-width="1"/>';
  }else if(b===2){
    o=line(8,c-gap,L,1,.8)+line(c+gap,W-8,L,1,.8)+line(8,c-gap-10,A,1.6,.35).replace('M8','M8')+'<polygon points="'+poly(c,y,8,8*k,Math.PI/8)+'" fill="'+t.fill+'" stroke="'+L+'" stroke-width="1.1"/><circle cx="'+c+'" cy="'+y+'" r="'+(3*k).toFixed(1)+'" fill="none" stroke="'+A+'" stroke-width="1"/>'
      +[-1,1].map(function(s){return'<path d="M'+(c+s*(gap+4))+' '+(y-3)+' L'+(c+s*(gap+4))+' '+(y+3)+'" stroke="'+L+'" stroke-width="1"/>'}).join('');
  }else{
    var wl=4+p*7;o=line(8,c-gap-4,L,.9,.85)+line(c+gap+4,W-8,L,.9,.85)
      +[-1,1].map(function(s){var q='';for(var i=0;i<3;i++){q+='<path d="M'+(c+s*(gap-2))+' '+y+' Q'+(c+s*(gap+6+i*3))+' '+(y-wl*(.5+i*.25))+' '+(c+s*(gap+10+i*6+wl))+' '+(y-1-i*2)+'" stroke="'+L+'" stroke-width=".9" fill="none"/>'}return q}).join('')
      +'<path d="M'+c+' '+(y-8*k)+' L'+(c+2*k)+' '+(y-2*k)+' L'+(c+8*k)+' '+y+' L'+(c+2*k)+' '+(y+2*k)+' L'+c+' '+(y+8*k)+' L'+(c-2*k)+' '+(y+2*k)+' L'+(c-8*k)+' '+y+' L'+(c-2*k)+' '+(y-2*k)+' Z" fill="'+L+'"/>';
  }
  return o;
}
function divSvg(t){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 18" width="200" height="18">'+ornBody(t,200,18,.95)+'</svg>'}
function endSvg(t){var q=Object.assign({},t,{p:Math.min(1,t.p+.15)});return'<svg class="endorn" viewBox="0 0 260 44" width="260" height="44" aria-hidden="true" focusable="false">'+ornBody(q,260,44,1.5)+'</svg>'}
function corner(t,flip){
  var b=t.book,p=t.p,L=t.mid,A=t.shadow,o='';
  if(b===1)o='<path d="M2 2 L2 '+(18+p*8)+' M2 2 L'+(18+p*8)+' 2" stroke="'+L+'" stroke-width="2" fill="none"/><path d="M2 2 C'+(8+p*4)+' '+(-2)+' 14 -'+(4+p*8)+' 10 -'+(8+p*10)+'" stroke="'+A+'" stroke-width="2" fill="none"/><path d="M2 8 L'+(10+p*8)+' 10 L8 '+(12+p*8)+' Z" fill="'+A+'" fill-opacity=".8"/>';
  else if(b===2)o='<path d="M2 2 L2 22 M2 2 L22 2" stroke="'+L+'" stroke-width="1.6" fill="none"/><path d="M8 8 L8 16 M8 8 L16 8" stroke="'+A+'" stroke-width="1.2" fill="none"/><polygon points="'+poly(8,8,4,3.5,Math.PI/4)+'" fill="'+A+'"/>';
  else o='<path d="M2 2 L2 20 M2 2 L20 2" stroke="'+L+'" stroke-width="1.3" fill="none"/>'+[0,1,2].map(function(i){return'<path d="M2 '+(4+i*3)+' Q'+(10+i*3+p*6)+' '+(3+i*2)+' '+(16+i*5+p*8)+' '+(2+i*5)+'" stroke="'+A+'" stroke-width="1" fill="none"/>'}).join('');
  var tr=flip==='tr'?'translate(36 0) scale(-1 1)':flip==='bl'?'translate(0 36) scale(1 -1)':flip==='br'?'translate(36 36) scale(-1 -1)':'';
  return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -14 48 56" width="44" height="52"><g transform="'+tr+'">'+o+'</g></svg>');
}
function setDeco(t){var s=document.documentElement.style;s.setProperty('--divimg',uri(divSvg(t)));['tl','tr','bl','br'].forEach(function(k){s.setProperty('--c'+k,corner(t,k))})}
function archTokens(){var t=tokens(8);t.book=0;t.p=0;t.hi='#f3e2b0';t.mid='#d9b866';t.lo='#a98a3e';t.edge='#02060f';t.shadow='#030a1a';t.depth='2';t.glow='rgba(201,162,77,.12)';t.ls='.04em';t.ring='#c9a24d';t.fill='#0a1430';t.dk1='#fbeec4';t.dk2='#e6c878';t.dk3='#b8923e';return t}
function init(){
  var path=location.pathname,m=/\/c(\d\d)\.html$/.exec(path),bk=/\/b([123])\.html$/.exec(path),ep=/\/epilogue\.html$/.test(path),ar=/\/a\d\d\.html$/.test(path),de=document.documentElement,t,kind;
  if(m){var n=+m[1];if(n<1||n>24)return;t=tokens(n);kind='c';de.setAttribute('data-phase',n)}
  else if(bk){var bn=+bk[1];t=tokens(bn===1?1:bn===2?9:17);t.roman=['','I','II','III'][bn];kind='b';var dk=[['#ffd9c8','#e8805a','#b8272f'],['#efe4ff','#b99be6','#7a4fb8'],['#ffffff','#cfe0ff','#6fa0e6']][bn-1];t.dk1=dk[0];t.dk2=dk[1];t.dk3=dk[2];de.setAttribute('data-phase','b'+bn);de.setAttribute('data-evo','dark')}
  else if(ep){t=tokens(24);t.p=1;t.glow='rgba(60,134,224,.2)';t.roman='';kind='e';de.setAttribute('data-phase','ep')}
  else if(ar){t=archTokens();kind='a';de.setAttribute('data-phase','arch');de.setAttribute('data-evo','dark');de.classList.add('arch')}
  else return;
  apply(de,t);setDeco(t);
  var main=document.querySelector('main');if(!main)return;
  var h=main.querySelector(kind==='a'?'h1,h2':'h1');
  if(kind==='c'){
    if(h)h.classList.add('ctitle');
    var k=main.querySelector('p.kicker');if(k&&!k.querySelector('svg')){k.insertAdjacentHTML('afterbegin',seal(t));k.classList.add('sealwrap')}
    /* Craigslist entries: only text the story itself says the Craigslist wrote, revealed or displayed on its pages */
    (function(){var YES=/craigslist|ledger|parchment|\bpages?\b|declaration|entr(?:y|ies)|\bbook\b|quill/i,NO=/\b(sign|banner|hoodie|mug|label|poster|plaque|screen|monitor|billboard|envelope)\b/i;
      var els=[].slice.call(main.querySelectorAll('h2,p.kicker.dl')),runs=[],cur=[];
      els.forEach(function(x){var q=x.textContent.trim();if(x.tagName==='H2'){if(cur.length){runs.push(cur);cur=[]}if(/\.$/.test(q)&&!/^End of/i.test(q))runs.push([x]);return}
        if(cur.length&&x.previousElementSibling!==cur[cur.length-1]){runs.push(cur);cur=[]}if(q||cur.length)cur.push(x)});if(cur.length)runs.push(cur);
      runs.forEach(function(run){var q=run.map(function(x){return x.textContent.trim()}).join(' ').trim();if(!/\.$/.test(q)||/^End of/i.test(q))return;
        var p=run[0].previousElementSibling,n=0,txt=[],chain=false;while(p&&n<5){if(p.classList.contains('cl'))chain=true;else if(p.textContent.trim()){txt.push(p.textContent.trim());n++}p=p.previousElementSibling}
        var near=txt[0]||'',all=txt.join(' ');
        if(chain||(YES.test(all)&&!NO.test(near))){run.forEach(function(x){x.classList.add('cl')});if(run[0].tagName==='P'){run[0].classList.add('cl1');run[run.length-1].classList.add('cll')}}})})();

    var hs=main.querySelectorAll('h2');for(var i=0;i<hs.length;i++){if(/^End of Chapter/i.test(hs[i].textContent)){hs[i].classList.add('endh');var e=document.createElement('p');e.className='kicker endwrap';e.innerHTML=endSvg(t);hs[i].parentNode.insertBefore(e,hs[i]);break}}
  }else if(kind==='b'){
    var d=main.querySelector('p.disp');if(d&&!d.querySelector('svg')){d.insertAdjacentHTML('afterbegin',seal(t,t.roman,'b').replace('width="84" height="84"','width="60" height="60"'));d.classList.add('sealwrap')}
    var ti=d&&d.nextElementSibling;if(ti&&ti.classList.contains('poem'))ti.classList.add('ctitle','booktitle');
  }else if(kind==='e'){
    if(h)h.classList.add('ctitle');
    var ps=main.querySelector('p.poem');if(ps&&!ps.querySelector('svg')){ps.insertAdjacentHTML('afterbegin',seal(t,'EP','e'));ps.classList.add('sealwrap')}
  }else if(kind==='a'){
    if(h)h.classList.add('ctitle')
  }
  if(kind==='c'||kind==='e'){var cs=main.children;for(var j=0;j<cs.length;j++){if(cs[j].tagName==='P'&&!cs[j].className){cs[j].classList.add('dcap');break}}}
}
window.CCEvolve={tokens:tokens,apply:apply,seal:seal,endSvg:endSvg,divSvg:divSvg,setDeco:setDeco,archTokens:archTokens};
if(document.querySelector('main'))init();else document.addEventListener('DOMContentLoaded',init);
})();
