// The name stays on this page. Nothing is stored, sent or put in the address.
(function(){
    function arc(cx,cy,rx,ry,a,b){var r=[],n=Math.ceil(Math.abs(b-a)/8); for(var i=0;i<=n;i++){var t=(a+(b-a)*i/n)*Math.PI/180; r.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])} return r}
  function bowl(y0,y1,x,r){return [[20,y0]].concat(arc(x,(y0+y1)/2,r,(y1-y0)/2,-90,90),[[20,y1]])}
  var D1=[[20,10],[20,110]], BP=bowl(10,60,50,25), OO=arc(50,60,42,50,-90,-450), STROKES={
    A:[[[50,10],[14,110]],[[50,10],[86,110]],[[28,72],[72,72]]], B:[D1,BP.concat(bowl(60,110,54,27).slice(1))], C:[arc(54,60,42,50,-42,-318)], D:[D1,bowl(10,110,42,42)],
    E:[D1,[[20,10],[80,10]],[[20,60],[68,60]],[[20,110],[80,110]]], F:[D1,[[20,10],[80,10]],[[20,60],[68,60]]], G:[arc(52,60,40,50,-42,-360).concat([[58,60]])], H:[[[18,10],[18,110]],[[82,10],[82,110]],[[18,60],[82,60]]],
    I:[[[50,10],[50,110]],[[26,10],[74,10]],[[26,110],[74,110]]], J:[[[68,10]].concat(arc(43,82,25,28,0,165))], K:[D1,[[80,10],[20,64]],[[38,48],[82,110]]], L:[[[22,10],[22,110],[80,110]]], M:[[[13,10],[13,110]],[[13,10],[50,84],[87,10],[87,110]]],
    N:[[[17,10],[17,110]],[[17,10],[83,110],[83,10]]], O:[OO], P:[D1,BP], Q:[OO,[[60,82],[90,114]]], R:[D1,BP,[[46,60],[84,110]]], S:[arc(50,35,29,25,-25,-270).concat(arc(50,85,33,25,-90,155).slice(1))], T:[[[50,10],[50,110]],[[14,10],[86,10]]],
    U:[[[18,10]].concat(arc(50,77,32,33,180,0),[[82,10]])], V:[[[14,10],[50,110],[86,10]]], W:[[[6,10],[28,110],[50,34],[72,110],[94,10]]], X:[[[17,10],[83,110]],[[83,10],[17,110]]], Y:[[[14,10],[50,60]],[[86,10],[50,60]],[[50,60],[50,110]]], Z:[[[18,10],[82,10],[18,110],[82,110]]]};

  var oval=arc(25,85,23,25,-30,-390), hump=[[4,81]].concat(arc(25,81,21,21,-180,0),[[46,110]]), stem=[[4,60],[4,110]], tall=[[4,10],[4,110]], belly=arc(27,85,23,25,-180,180);
  var LOW={a:[52,oval,[[48,60],[48,110]]],b:[54,tall,belly],c:[48,arc(26,85,24,25,-42,-318)],d:[52,oval,[[48,10],[48,110]]],e:[52,[[4,85]].concat(arc(26,85,22,25,0,-315))],f:[44,arc(34,27,16,17,-20,-180).concat([[18,110]]),[[4,60],[34,60]]],
    g:[52,oval,[[48,60]].concat(arc(27,130,21,18,0,150))],h:[50,tall,hump],i:[8,stem,[[4,42],[4,42.1]]],j:[28,[[24,60]].concat(arc(8,130,16,18,0,130)),[[24,42],[24,42.1]]],k:[46,tall,[[42,60],[4,90]],[[17,80],[44,110]]],l:[8,tall],
    m:[76,stem,[[4,77]].concat(arc(21,77,17,17,-180,0),[[38,110]]),[[38,77]].concat(arc(55,77,17,17,-180,0),[[72,110]])],n:[50,stem,hump],o:[52,arc(26,85,24,25,-90,-450)],p:[54,[[4,60],[4,148]],belly],q:[52,oval,[[48,60],[48,148]]],r:[40,stem,[[4,80]].concat(arc(23,80,19,20,-180,-40))],
    s:[42,arc(22,72.5,16,12.5,-25,-270).concat(arc(22,97.5,18,12.5,-90,155).slice(1))],t:[38,[[19,25],[19,110]],[[4,60],[34,60]]],u:[50,[[4,60]].concat(arc(25,88,21,22,180,0),[[46,60]]),[[46,60],[46,110]]],v:[48,[[4,60],[24,110],[44,60]]],w:[68,[[4,60],[19,110],[34,64],[49,110],[64,60]]],
    x:[46,[[4,60],[42,110]],[[42,60],[4,110]]],y:[48,[[4,60],[24,110]],[[44,60],[9,148]]],z:[46,[[4,60],[42,60],[4,110],[42,110]]],'-':[34,[[4,80],[30,80]]],"'":[8,[[4,10],[4,28]]],' ':[34]};
  // accents: small marks above (or under) a letter, x is measured from the middle of the letter
  var MARK={'\u0301':[[[-3,8],[7,-6]]],'\u0300':[[[3,8],[-7,-6]]],'\u0302':[[[-10,8],[0,-5],[10,8]]],'\u0308':[[[-8,2],[-8,2.1]],[[8,2],[8,2.1]]],'\u0303':[[[-12,5],[-5,-2],[4,5],[11,-2]]],'\u030C':[[[-10,-5],[0,8],[10,-5]]],'\u030A':[arc(0,0,7,7,-90,-450)],'\u0306':[arc(0,-3,10,9,170,10)],'\u0307':[[[0,-1],[0,-.9]]],'\u0327':[[[0,0],[5,8],[-4,14]]]};
  var QR='M0 0h7v1h-7zM8 0h3v1h-3zM16 0h1v1h-1zM18 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM12 1h2v1h-2zM16 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM13 2h3v1h-3zM18 2h1v1h-1zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h3v1h-3zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h3v1h-3zM14 4h2v1h-2zM19 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h3v1h-3zM17 5h3v1h-3zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h3v1h-3zM12 7h1v1h-1zM15 7h1v1h-1zM17 7h2v1h-2zM20 7h1v1h-1zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM9 8h1v1h-1zM11 8h1v1h-1zM14 8h1v1h-1zM17 8h2v1h-2zM20 8h1v1h-1zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h2v1h-2zM0 9h1v1h-1zM3 9h2v1h-2zM9 9h1v1h-1zM12 9h2v1h-2zM16 9h9v1h-9zM28 9h1v1h-1zM0 10h1v1h-1zM6 10h2v1h-2zM9 10h3v1h-3zM17 10h2v1h-2zM21 10h1v1h-1zM23 10h1v1h-1zM26 10h2v1h-2zM0 11h5v1h-5zM7 11h1v1h-1zM10 11h2v1h-2zM13 11h2v1h-2zM18 11h1v1h-1zM20 11h5v1h-5zM28 11h1v1h-1zM0 12h4v1h-4zM6 12h1v1h-1zM9 12h2v1h-2zM12 12h4v1h-4zM17 12h3v1h-3zM25 12h2v1h-2zM0 13h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM9 13h4v1h-4zM14 13h3v1h-3zM19 13h1v1h-1zM22 13h1v1h-1zM26 13h3v1h-3zM0 14h1v1h-1zM2 14h2v1h-2zM5 14h2v1h-2zM8 14h1v1h-1zM12 14h3v1h-3zM17 14h3v1h-3zM22 14h3v1h-3zM26 14h3v1h-3zM2 15h1v1h-1zM5 15h1v1h-1zM7 15h1v1h-1zM11 15h1v1h-1zM14 15h2v1h-2zM19 15h2v1h-2zM27 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM4 16h4v1h-4zM11 16h3v1h-3zM15 16h1v1h-1zM18 16h1v1h-1zM20 16h2v1h-2zM23 16h3v1h-3zM27 16h1v1h-1zM1 17h2v1h-2zM5 17h1v1h-1zM12 17h4v1h-4zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM0 18h1v1h-1zM2 18h1v1h-1zM4 18h3v1h-3zM10 18h2v1h-2zM13 18h1v1h-1zM15 18h3v1h-3zM23 18h2v1h-2zM26 18h1v1h-1zM2 19h2v1h-2zM5 19h1v1h-1zM7 19h1v1h-1zM10 19h3v1h-3zM15 19h1v1h-1zM17 19h1v1h-1zM22 19h2v1h-2zM26 19h1v1h-1zM0 20h4v1h-4zM6 20h1v1h-1zM8 20h4v1h-4zM15 20h12v1h-12zM8 21h1v1h-1zM11 21h3v1h-3zM16 21h1v1h-1zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM8 22h2v1h-2zM13 22h1v1h-1zM16 22h5v1h-5zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM10 23h5v1h-5zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM9 24h2v1h-2zM12 24h1v1h-1zM17 24h1v1h-1zM20 24h5v1h-5zM26 24h3v1h-3zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM11 25h1v1h-1zM14 25h2v1h-2zM21 25h1v1h-1zM23 25h3v1h-3zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h3v1h-3zM12 26h2v1h-2zM17 26h2v1h-2zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM11 27h3v1h-3zM15 27h1v1h-1zM18 27h1v1h-1zM20 27h2v1h-2zM23 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h2v1h-2zM11 28h2v1h-2zM18 28h4v1h-4zM24 28h1v1h-1zM27 28h1v1h-1z', QN=29; // opens oakleafandfox.com/nuna-kids/games/
  var NS='http://www.w3.org/2000/svg', $=function(i){return document.getElementById(i)}, inp=$('nm'), sheet=$('sheet'), msg=$('nm-msg'), tiles=$('tiles'), slots=$('slots'), done=$('done');
  function el(t,o,p){var n=document.createElementNS(NS,t); for(var k in o) n.setAttribute(k,o[k]); if(p) p.appendChild(n); return n}
  function d(s){return 'M'+s.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L')}
  function letter(ch){ // -> {w, s:[strokes]} with x starting at 0
    var nf=ch.normalize('NFD'), base=nf[0], up=/[A-Z]/.test(base), s, w;
    if(up){s=STROKES[base]; var xs=[].concat.apply([],s).map(function(q){return q[0]}), lo=Math.min.apply(0,xs), hi=Math.max.apply(0,xs); s=s.map(function(k){return k.map(function(q){return [q[0]-lo+4,q[1]]})}); w=hi-lo+8}
    else {s=LOW[base].slice(1); w=LOW[base][0]}
    s=s.slice();
    nf.slice(1).split('').forEach(function(m){(MARK[m]||[]).forEach(function(k){
      var dy=m==='\u0327'?112:up?-8:42; if(base==='i'&&m!=='\u0327'){s=s.slice(0,1)}
      s.push(k.map(function(q){return [q[0]+w/2,q[1]+dy]}))})});
    return {w:w,s:s,ch:ch};
  }
  function word(t){var x=0, L=[]; t.split('').forEach(function(c){var l=letter(c); l.x=x; x+=l.w+20; L.push(l)}); return {w:x-20,L:L}}
  function clean(v){ // the name as typed, or the reason we can't print it
    v=v.normalize('NFC').replace(/[\u2018\u2019`\u00b4]/g,"'").replace(/[\u2010-\u2015]/g,'-').replace(/\s+/g,' ').trim(); if(!v) return {t:'Nuna'};
    var no=Array.from(v).filter(function(c){var n=c.normalize('NFD'); return !((/^[A-Za-z]$/.test(n[0])&&n.slice(1).split('').every(function(m){return MARK[m]}))||/^[ '\-]$/.test(c))});
    if(no.length) return {bad:'Sorry, we can’t draw “'+no[0]+'” yet, so we can’t print this name.'};
    if(!/[A-Za-z]/.test(v.normalize('NFD'))) return {bad:'Please type a name with letters.'};
    if(v.length>20) return {bad:'This name is too long for the page. Try up to 20 letters.'};
    return {t:v};
  }
  function cased(t,all){ // capitals the grown-up typed stay as they are
    if(all) return t.toUpperCase(); var low=t.toLowerCase(), up=t.toUpperCase();
    if(t!==low&&!(t===up&&t.length>2)) return t;
    return low.replace(/(^|[ \-])([^ \-'])/g,function(m,a,b){return a+b.toUpperCase()});
  }
  function name(){var c=clean(inp.value); return c.bad?c:{t:cased(c.t,$('caps').checked)}}
  function isDot(s){return s.length===2&&Math.abs(s[0][0]-s[1][0])+Math.abs(s[0][1]-s[1][1])<.5}
  function put(svg,W,x,y,k,kind){ // kind: model | trace
    var g=el('g',{transform:'translate('+x+' '+y+') scale('+k+')',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},svg);
    W.L.forEach(function(l){var h=el('g',{transform:'translate('+l.x+' 0)'},g);
      l.s.forEach(function(s,i){
        if(isDot(s)) el('circle',{cx:s[0][0],cy:s[0][1],r:kind==='model'?6:Math.max(5,2.4/k),fill:kind==='model'?'#b9aed8':'#5f5480'},h);
        else if(kind==='model') el('path',{d:d(s),stroke:'#b9aed8','stroke-width':11},h);
        else el('path',{d:d(s),stroke:'#5f5480','stroke-width':Math.max(2.6,2/k),'stroke-dasharray':'0.1 '+Math.max(7,4.6/k)},h);
      });
      if(kind==='model') l.s.forEach(function(s){if(!isDot(s)) el('path',{d:d(s),stroke:'#34245c','stroke-width':1.6,'stroke-dasharray':'5 5'},h)});
      if(l.s.length&&!/[-']/.test(l.ch)){var a=l.s[0][0], R=kind==='model'?6:Math.max(4.6,2.8/k); el('circle',{cx:a[0],cy:a[1],r:R,fill:'#fff',stroke:'#c92f6a','stroke-width':R*.5},h)}
    });
  }
  function text(svg,x,y,t,size,o){var n=el('text',Object.assign({x:x,y:y,'font-size':size,'font-family':'Fredoka, sans-serif',fill:'#34245c'},o||{}),svg); n.textContent=t; return n}
  function lines(svg,y,k){[10,60,110].forEach(function(v,i){el('path',{d:'M36 '+(y+v*k)+'H576',stroke:i===1?'#a79bc6':'#8a7dae','stroke-width':.9,'stroke-dasharray':i===1?'5 5':'none'},svg)})}
  function draw(){
    var c=name(); $('go').disabled=!!c.bad; msg.textContent=c.bad||'';
    if(c.bad){ // nothing of the last name may stay on the page
      sheet.textContent=''; el('rect',{width:612,height:792,fill:'#fff'},sheet); text(sheet,306,380,'Your page will show here.',22,{'text-anchor':'middle'}); sheet.setAttribute('aria-label','No name to show yet'); $('go').textContent='Print'; $('game').hidden=true; return}
    $('game').hidden=false; var t=c.t, small=$('small').checked, W=word(t), k=Math.min(small?.5:.72,520/W.w), svg=sheet; svg.textContent='';
    el('rect',{width:612,height:792,fill:'#fff'},svg);
    text(svg,36,52,'I can write my name!',27,{'font-weight':600}); text(svg,576,50,'Nuna Kids',17,{'text-anchor':'end',fill:'#c92f6a','font-weight':600});
    var H=146*k+8, y=84, low=690, room=low-y, n=Math.max(3,Math.floor(room/H)), gap=(room-n*H)/Math.max(1,n), blank=n>=6?2:1, rep=Math.max(1,Math.floor((520+44)/(W.w*k+44)));
    for(var i=0;i<n;i++){
      var Y=y+i*(H+gap)+12*k; lines(svg,Y,k);
      if(i===0) put(svg,W,46,Y,k,'model'); else if(i<n-blank) for(var r=0;r<rep;r++) put(svg,W,46+r*(W.w*k+44),Y,k,'trace');
    }
    text(svg,36,716,'1. Follow the top name with your finger. Start each letter at the ring.',12.4);
    text(svg,36,734,'2. Trace the dots.   3. Write the name on the empty line.',12.4);
    text(svg,36,760,'Grown-ups: scan for free games, or go to oakleafandfox.com/nuna-kids',11,{fill:'#5f5480'});
    el('path',{d:QR,transform:'translate(508 698) scale('+68/QN+')',fill:'#000','shape-rendering':'crispEdges'},svg);
    svg.setAttribute('aria-label','Tracing page with the name '+t);
    $('go').textContent='Print '+t+'’s page'; build(t);
  }
  function build(t){ // the letters of the name, mixed up: tap them in order
    var L=t.replace(/[^\p{L}]/gu,'').split(''), at=0; tiles.textContent=slots.textContent=''; done.textContent='Tap the first letter.'; $('want').textContent=t;
    L.forEach(function(){var s=document.createElement('span'); s.className='slot'; slots.appendChild(s)});
    var mix=L.map(function(c,i){return [c,i]}); if(L.length>1){var tries=0; do{mix.sort(function(){return Math.random()-.5})}while(tries++<20&&mix.map(function(m){return m[0]}).join('')===L.join(''))}
    mix.forEach(function(m){var b=document.createElement('button'); b.type='button'; b.className='tile'; b.textContent=m[0]; b.setAttribute('aria-label','Letter '+m[0]);
      b.onclick=function(){
        if(m[0]===L[at]){slots.children[at].textContent=m[0]; slots.children[at].className='slot full'; b.disabled=true; at++;
          if(at===L.length){done.textContent='You made '+t+'! Hooray!'; slots.classList.add('yay')} else done.textContent='Yes, '+m[0]+'! '+at+' of '+L.length+'. What comes next?'}
        else {b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); done.textContent='Look at the name. Which letter comes next?'}
      }; tiles.appendChild(b)}); slots.classList.remove('yay');
  }
  inp.addEventListener('input',draw); ['caps','first','small','big'].forEach(function(i){$(i).addEventListener('change',draw)});
  $('nform').addEventListener('submit',function(e){e.preventDefault(); inp.blur()}); $('go').addEventListener('click',function(){window.print()}); $('mix').addEventListener('click',function(){var c=name(); if(!c.bad) build(c.t)});
  $('tool').hidden=false; draw();
})();
