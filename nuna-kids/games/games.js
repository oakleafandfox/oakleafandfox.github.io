// Nuna Kids games. Everything runs on this page: nothing is stored, sent or loaded from other sites.
(function(){
  var root=document.querySelector('[data-game]'); if(!root) return;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches, muted=false, timers=[];
  function h(tag,cls,text){var n=document.createElement(tag); if(cls) n.className=cls; if(text!=null) n.textContent=text; return n}
  function btn(cls,text,fn){var b=h('button',cls,text); b.type='button'; b.addEventListener('click',function(e){if(e.detail&&Date.now()<openAt) return; fn(e)}); return b}
  function pic(name,alt){var i=h('img'); i.src='img/'+name; i.alt=alt||''; i.draggable=false; return i}
  function later(fn,ms){timers.push(setTimeout(fn,ms))}
  function clearAll(){timers.forEach(clearTimeout); timers=[]}
  function shuffle(a){a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t} return a}
  // Taps on game pieces work even while another finger rests on the screen.
  var openAt=0, quiet=0, lastTap=0, holdT, idleT, idleFn=null, idleN=0;
  // A quick second tap must never land on a link or video that slid under the finger.
  document.addEventListener('click',function(e){if(e.detail&&Date.now()<quiet&&!root.contains(e.target)){quiet=Date.now()+1000; e.preventDefault(); e.stopPropagation()}},true);
  root.addEventListener('pointerup',function(){quiet=Math.max(quiet,Date.now()+1000); rest()},true); root.addEventListener('keydown',function(){rest()},true);
  function rest(){clearTimeout(idleT); if(idleFn&&idleN<3) idleT=setTimeout(function(){if(!idleFn||document.hidden) return; idleN++; idleFn(); rest()},9000)}
  function help(fn){idleFn=fn; idleN=0; rest()} // a child who stops hears the question again
  function tapOn(n,fn){
    var d=null; function go(e){if(Date.now()>=openAt){lastTap=Date.now(); fn(e)}}
    n.addEventListener('pointerdown',function(e){d={i:e.pointerId,x:e.clientX,y:e.clientY}}); n.addEventListener('pointercancel',function(){d=null});
    n.addEventListener('pointerup',function(e){if(d&&d.i===e.pointerId&&e.button<1&&Math.abs(e.clientX-d.x)<25&&Math.abs(e.clientY-d.y)<25) go(e); d=null});
    n.addEventListener('click',function(e){if(e.detail===0) go(e)});
  }
  function piece(cls,fn){var b=h('button',cls); b.type='button'; tapOn(b,fn); b.addEventListener('drop',fn); return b}
  // Voice: recorded lines in snd/, one file per line, so it sounds the same on every device. Lines joined with | play one after the other.
  var beat=null, settle=null, player=new Audio(), line=[], bank={}; player.preload='auto';
  function snd(t){return 'snd/'+t.toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.mp3'}
  function load(list){list.forEach(function(t){var u=snd(t); if(bank[u]) return; bank[u]=u; fetch(u).then(function(r){if(!r.ok) throw 0; return r.blob()}).then(function(b){bank[u]=URL.createObjectURL(b)}).catch(function(){delete bank[u]})})}
  function talking(on){hear.classList.toggle('on',on); nuna.classList.toggle('on',on)}
  function next(){if(!line.length) return talking(false); var now=line.shift(), u=snd(now); if(beat) beat(now); player.src=bank[u]||u; talking(true); var p=player.play(); if(p) p.catch(function(e){if(e.name!=='AbortError'){line=[]; talking(false); if(settle) settle()}})}
  player.addEventListener('ended',next); player.addEventListener('error',next);
  function say(t){if(muted||document.hidden) return; if(beat) beat(null); line=t.split('|'); next()}
  function hush(){quietCheer(); line=[]; player.pause(); talking(false); if(settle) settle()}
  var ac; function tone(list){if(muted) return; try{ac=ac||new (window.AudioContext||window.webkitAudioContext)(); ac.resume(); list.forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1; o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.12,t+.02); g.gain.exponentialRampToValueAtTime(.001,t+.25); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t+.3)})}catch(e){}}
  var good=[523,659,784], pop=[600], soft=[330];
  // Clapping, children cheering and confetti for every right answer; a longer one when a game is finished. Made by us: tools_src/cheer.py
  var cheers={}, clapping=null, turnC=0;
  function loadCheers(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return} ['1','2','3','big'].forEach(function(k){if(cheers[k]) return; cheers[k]=1; fetch('snd/cheer-'+k+'.mp3').then(function(r){if(!r.ok) throw 0; return r.arrayBuffer()}).then(function(b){ac.decodeAudioData(b,function(d){cheers[k]=d},function(){cheers[k]=0})}).catch(function(){cheers[k]=0})})}
  function quietCheer(){if(clapping){try{clapping.stop()}catch(e){} clapping=null}}
  function cheer(big){
    party(big?28:14); quietCheer(); if(muted||document.hidden) return; var d=cheers[big?'big':String(turnC++%3+1)];
    if(!d||d===1||d===0){tone(big?[523,659,784,1047]:good); return}
    try{ac.resume(); var g=ac.createGain(), b=ac.createBufferSource(); b.buffer=d; g.gain.value=big?.5:.6; b.connect(g); g.connect(ac.destination); b.start(); clapping=b}catch(e){}
  }
  function move(n,cls){n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls)}

  var bar=h('div','g-bar'), top=h('div','g-say'), ask=h('p','g-ask'), stage=h('div','g-stage'), live=h('p','skip'), onmute=null; live.setAttribute('aria-live','polite'); ask.tabIndex=-1;
  ['hi','laugh','smile'].forEach(function(f){new Image().src='img/nuna-'+f+'.webp'});
  var nuna=btn('g-nuna','',function(){move(nuna,'yes'); again1()}), face=pic('nuna-hi.webp'); nuna.appendChild(face); nuna.setAttribute('aria-label','Nuna. Hear it again');
  function again1(){if(muted) setMute(false); rest(); say(ask.dataset.say)}
  function look(f){face.src='img/nuna-'+f+'.webp'}
  function icon(path,label,fn){var b=btn('g-icon','',fn); b.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'; b.setAttribute('aria-label',label); b.title=label; return b}
  var tune='<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="15" r="2.5" fill="currentColor"/>', horn='<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>', ON=horn+'<path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>', OFF=tune+'<path d="M3 3l18 18"/>';
  function setMute(m){muted=m; if(m) hush(); mute.querySelector('svg').innerHTML=m?OFF:tune; mute.setAttribute('aria-label',m?'Turn sound on':'Turn sound off'); mute.title=m?'Turn sound on':'Turn sound off'; if(onmute) onmute()}
  var mute=icon(tune,'Turn sound off',function(){setMute(!muted)}), home=icon('<path d="M4 11l8-7 8 7M6.5 9.5V20h11V9.5"/>','Back to the start',function(){hush(); start(); if(/draw|trace|lower|digits|letter/.test(root.dataset.game)) say(ask.dataset.say); ask.focus({preventScroll:true})});
  var hear=icon(ON,'Hear it',function(){move(hear,'yes'); again1()}); hear.className='g-hear'; top.appendChild(hear); top.appendChild(ask);
  var dots=h('span','g-dots'); dots.setAttribute('role','img');
  [nuna,dots,home,mute].forEach(function(n){bar.appendChild(n)}); root.textContent=''; [bar,top,stage,live].forEach(function(n){root.appendChild(n)});
  root.addEventListener('contextmenu',function(e){e.preventDefault()});
  function prompt(t,s,fresh){ask.textContent=t; ask.dataset.say=s||t; if(fresh) ask.focus({preventScroll:true}); else live.textContent=t; say(s||t)}
  function show(top){var t=root.getBoundingClientRect(); if(top||t.top<0||t.bottom>innerHeight) root.scrollIntoView({block:'start',behavior:'instant'})}
  function progress(i,n){dots.textContent=''; dots.setAttribute('aria-label',i<n?'Round '+(i+1)+' of '+n:'All '+n+' rounds done'); for(var k=0;k<n;k++) dots.appendChild(h('i',k<i?'on':''))}
  function screen(name,wait){clearAll(); onmute=beat=settle=null; help(null); [].forEach.call(root.querySelectorAll('.g-party'),function(n){n.remove()}); stage.style.minHeight=stage.offsetHeight+'px'; clearTimeout(holdT); holdT=setTimeout(function(){stage.style.minHeight=''},1100); quiet=Date.now()+1100; small(); stage.textContent=''; stage.className='g-stage g-'+name; root.dataset.at=name; bar.hidden=name==='start'||name==='choose'; openAt=Date.now()+(wait||400); look('hi')}
  function small(){if(hear.parentNode!==top){hear.classList.remove('big'); top.insertBefore(hear,ask)}}
  var again=null;
  function startScreen(title,img,levels){
    screen('start'); ask.textContent=ask.dataset.say=title; load([title]); (root.dataset.game==='colors'?Object.keys(HEX).map(function(c){return 'shark-'+c}):/count|memory|shadow|pattern/.test(root.dataset.game)?AN.map(function(a){return a[0]}):[]).forEach(function(n){new Image().src='img/'+n+'.webp'}); var p=h('div','g-row'), go=function(l){return function(){loadCheers(); again=l[3]||l[2]; l[2](); show(true)}}, f=btn('g-face','',go(levels[0])); f.setAttribute('aria-label','Play with Nuna'); f.tabIndex=-1; f.appendChild(pic('nuna-hi.webp')); p.appendChild(f);
    img.forEach(function(i){var b=btn('g-pick','',go(levels[0])); b.setAttribute('aria-label','Play'); b.tabIndex=-1; b.appendChild(i.nodeType?i:pic(i)); p.appendChild(b)}); stage.appendChild(p);
    stage.appendChild(playBtn(go(levels[0]))); if(levels.length<2) return;
    stage.appendChild(h('p','g-small','Grown-ups: pick a level')); var r=h('div','g-row g-levels'); levels.forEach(function(l){var b=btn('g-level','',go(l)); b.appendChild(h('strong','',l[0])); b.appendChild(h('span','',l[1])); r.appendChild(b)}); stage.appendChild(r);
  }
  function sign(p){return '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
  function playBtn(fn,label){var b=btn('g-play g-go','',fn); b.innerHTML='<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" fill="currentColor"><path d="M7 4.5v15a1 1 0 001.5.9l12-7.5a1 1 0 000-1.800l-12-7.500A1 1 0 007 4.500z"/></svg>'+(label||'Play'); return b}
  function party(n){if(calm) return; var c=h('div','g-party'); for(var i=0;i<(n||28);i++){var s=h('i'); s.style.left=Math.random()*100+'%'; s.style.animationDelay=Math.random()*.8+'s'; s.style.background=['#ff7ab8','#ffd021','#3cb54a','#2f7fe6'][i%4]; c.appendChild(s)} root.appendChild(c); setTimeout(function(){c.remove()},4000)}
  function endScreen(t,line,cast,n){ // cast: [picture, what it says]
    screen('end',1000); look('laugh'); progress(n||5,n||5); prompt(t,t+'|'+line,true); cheer(true);
    var p=h('div','g-row g-cast'); cast.forEach(function(k){var b=piece('g-pick',function(){move(b,'spin'); tone(pop); say(k[1])}); b.setAttribute('aria-label',k[1]); b.appendChild(k[0].nodeType?k[0]:pic(k[0])); p.appendChild(b)}); stage.appendChild(p);
    stage.appendChild(h('p','g-next',line)); stage.appendChild(playBtn(function(){(again||start)(); show(true)},'Play again')); show();
  }

  // 1. Find the colour
  var HEX={red:'#e5383b',blue:'#2f7fe6',yellow:'#ffd021',green:'#3cb54a',pink:'#ff7ab8'};
  function colorsStart(){
    var lv=[['Show me the color','Ages 2 to 3',function(){colors(true)}],['Just listen','Ages 3 to 5',function(){setMute(false); colors(false)},function(){colors(false)}]];
    startScreen('Can you find the sharks?',['shark-red.webp','shark-blue.webp','shark-yellow.webp'],lv);
  }
  function colors(easy){
    var all=Object.keys(HEX), order=shuffle(all), i=0;
    (function round(){
      if(i>=5) return endScreen('You found all the sharks!','Can you find something '+order[4]+' near you?',all.map(function(c){return ['shark-'+c+'.webp',"I'm "+c+'!']}));
      screen('colors'); progress(i,5); var want=order[i], n=(easy?[2,2,3,3,3]:[3,3,4,5,5])[i], set=shuffle([want].concat(shuffle(all.filter(function(c){return c!==want})).slice(0,n-1))), miss=0, done=false, slot=h('div','g-hint'); stage.appendChild(slot);
      load(['Find the '+want+' shark.']); later(function(){load(["Yes! I'm the "+want+' shark! Chomp, chomp!',"Where's the "+want+' one?',want].concat(set.map(function(c){return "That's the "+c+' shark.'}),order[i+1]?['Find the '+order[i+1]+' shark.']:[]))},500);
      function hint(){if(slot.querySelector('.g-splash')) return; small(); slot.textContent=''; var b=piece('g-splash',function(){move(b,'yes'); say(want)}); b.style.background=HEX[want]; b.setAttribute('aria-label',want); slot.appendChild(b)}
      onmute=function(){if(muted&&!done){hint(); ask.textContent=ask.dataset.say='Find the '+want+' shark.'}};
      var see=easy||muted; if(see) hint(); else{slot.appendChild(hear); hear.classList.add('big')} prompt(see?'Find the '+want+' shark.':'Listen! Which shark?','Find the '+want+' shark.',true);
      var row=h('div','g-sharks s'+n); stage.appendChild(row);
      set.forEach(function(c){
        var b=piece('g-pick',function(){
          if(done) return;
          if(c===want){done=true; look('laugh'); cheer(); prompt("Yes! That's "+want+'!',"Yes! I'm the "+want+' shark! Chomp, chomp!'); row.classList.add('found'); b.classList.add('win'); move(b,'swim'); i++; later(round,3700)}
          else{miss++; look('smile'); tone(soft); move(b,'no'); prompt("That's the "+c+" shark. Where's the "+want+' one?',"That's the "+c+" shark.|Where's the "+want+' one?'); ask.dataset.say='Find the '+want+' shark.'; if(miss>1){hint(); row.querySelector('[data-c='+want+']').classList.add('here')}}
        }); b.dataset.c=c; b.setAttribute('aria-label',c+' shark'); b.appendChild(pic('shark-'+c+'.webp')); row.appendChild(b);
      }); show(); help(function(){if(done) return; say('Find the '+want+' shark.'); move(nuna,'yes'); if(idleN>1) move(row.querySelector('[data-c='+want+']'),'yes')});
    })();
  }

  // 2. Count, then find the number
  var NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten'], AN=[['duck','ducks'],['frog','frogs'],['pig','pigs'],['cat','cats'],['butterfly','butterflies'],['snail','snails'],['turtle','turtles']];
  function countStart(){startScreen("Let's count!",['duck.webp','frog.webp','pig.webp'],[['1 to 3','Ages 2 to 3',function(){count(3)}],['1 to 5','Ages 3 to 4',function(){count(5)}],['1 to 10','Ages 4 to 5',function(){count(10)}]])}
  function count(max){
    var list=max===3?shuffle([[1,2,3,2,3],[1,3,2,3,2],[2,1,3,2,3]])[0]:max===5?[1].concat(shuffle([2,3,4,5])):shuffle([2,3,4,5]).slice(0,2).sort().concat(shuffle([6,7,8,9,10]).slice(0,3)), an=shuffle(AN), i=0;
    (function round(){
      if(i>=5) return endScreen('You counted them all!','Now count your fingers!',an.slice(0,5).map(function(a){return [a[0]+'.webp',a[0]+'!']}));
      screen('count'); progress(i,5); var n=list[i], a=an[i], seen=0, last=0, name=n===1?a[0]:a[1], ready=false, ok=false, t=n===1?'Tap the '+a[0]+'!':"Let's count the "+a[1]+'! Tap each one.';
      load([t].concat(NUM.slice(1,n+1))); later(function(){load(['How many? Find the number.','How many '+a[1]+'? Find the number.','Yes! '+NUM[n]+' '+name+'!'])},500); prompt(t,t,true);
      var box=h('div','g-herd n'+n), pads=h('div','g-row g-nums'); stage.appendChild(box); stage.appendChild(pads);
      for(var k=0;k<n;k++) (function(){
        var b=piece('g-animal',function(){
          if(ok) return; if(b.dataset.n){move(b,'yes'); if(ready) box.classList.remove('hide'); say(NUM[b.dataset.n]); return} if(Date.now()-last<120) return; last=Date.now();
          seen++; b.dataset.n=seen; b.appendChild(h('span','g-badge',seen)); b.setAttribute('aria-label',a[0]+', '+NUM[seen]); live.textContent=NUM[seen]; tone(pop); move(b,'yes'); say(NUM[seen]); if(seen===n) later(numbers,1200);
        }); b.setAttribute('aria-label',a[0]+', not counted yet'); b.appendChild(pic(a[0]+'.webp')); box.appendChild(b);
      })(); show(); help(function(){if(ok) return; say(ask.dataset.say); move(nuna,'yes'); var w=box.querySelector('.g-animal:not([data-n])'); if(w) move(w,'yes')});
      function numbers(){
        if(ready) return; ready=true; if(max===10) box.classList.add('hide'); openAt=Date.now()+400; prompt(n===1?'How many?':'How many '+a[1]+'?',(n===1?'How many?':'How many '+a[1]+'?')+' Find the number.',true);
        var near=shuffle([n-2,n-1,n+1,n+2].filter(function(x){return x>0&&x<=max})).slice(0,2), miss=0;
        shuffle([n].concat(near)).forEach(function(x){
          var b=piece('g-num',function(){
            if(ok) return;
            if(x===n){ok=true; look('laugh'); cheer(); b.classList.add('win'); box.classList.remove('hide'); [].forEach.call(box.children,function(d,j){later(function(){move(d,'yes')},j*130)}); prompt('Yes! '+n+' '+name+'!','Yes! '+NUM[n]+' '+name+'!'); i++; later(round,2600+n*60)}
            else{miss++; look('smile'); tone(soft); move(b,'no'); box.classList.remove('hide'); prompt("That's "+x+". Let's look again!","That's "+NUM[x]+'.|'+(miss>1?'You counted '+NUM[n]+'. Can you find '+NUM[n]+'?':'Look again. What was the last number you counted?')); ask.dataset.say=(n===1?'How many?':'How many '+a[1]+'?')+' Find the number.'; if(miss>1) pads.querySelector('[data-x="'+n+'"]').classList.add('here')}
          }); b.textContent=x; if(max===3){var p=h('span','g-pips'); for(var q=0;q<x;q++) p.appendChild(h('i')); b.appendChild(p)} b.dataset.x=x; b.setAttribute('aria-label',NUM[x]); pads.appendChild(b);
        });
      }
    })();
  }

  // 3. Tap to colour
  var PICS=[['butterfly','butterfly'],['shark','shark'],['turtle','turtle'],['cat','cat'],['cupcake','cupcake'],['boat','boat'],['toy-train-engine','train'],['ice-cream-cone','ice cream']],
      PAINT=[['red','#ee4444'],['orange','#ff9a3c'],['yellow','#ffdb3d'],['green','#58bf55'],['blue','#3f94ee'],['purple','#a06be0'],['pink','#ff8fc4'],['brown','#a9744a'],['black','#222226'],['white','#ffffff']];
  var kept={}; // finished parts stay in memory until the page closes, so changing picture loses nothing
  function drawStart(){
    Object.keys(kept).forEach(function(n){var k=kept[n]; k.shot=null; if(k.c&&k.own.some(function(q){return q!=null})){var m=h('canvas'); m.width=360; m.height=320; m.getContext('2d').drawImage(k.c,0,0,360,320); k.shot=m.toDataURL()}});
    document.body.classList.remove('g-print'); screen('choose'); ask.textContent=ask.dataset.say='Pick a picture to color.'; var r=h('div','g-pics');
    PICS.forEach(function(p){var b=btn('g-thumb','',function(){draw(p); show()}), k=kept[p[0]]; b.setAttribute('aria-label','Color the '+p[1]); var i=pic('draw-'+p[0]+'.png'); if(k&&k.shot) i.src=k.shot; b.appendChild(i); r.appendChild(b)}); stage.appendChild(r);
  }
  function draw(p){
    screen('draw'); loadCheers(); dots.textContent=''; dots.removeAttribute('aria-label'); prompt('Pick a color. Tap the picture!',null,true); document.body.classList.add('g-print');
    var c=h('canvas'), x=c.getContext('2d'), tools=h('div','g-row g-tools'), big=h('div','g-row g-tools g-big'), pal=h('div','g-pal'), cur=0, k=kept[p[0]]||(kept[p[0]]={undo:[]}), undo=k.undo, ink, lab, own, cen=[], at=-1, W, H, out;
    c.width=900; c.height=800; c.tabIndex=0; c.setAttribute('role','application'); c.setAttribute('aria-label','Picture of '+(/^i/.test(p[1])?'an ':'a ')+p[1]+'. Tap a part to fill it. With a keyboard, use the arrow keys to move between parts and Enter to fill.');
    var holder=h('div','g-paper'), mark=h('b','g-mark'); mark.hidden=true; holder.appendChild(c); holder.appendChild(mark); stage.appendChild(holder); stage.appendChild(pal); stage.appendChild(big); stage.appendChild(h('p','g-small g-no','Grown-ups')); stage.appendChild(tools);
    PAINT.forEach(function(q,i){var b=btn('g-paint','',function(){cur=i; [].forEach.call(pal.children,function(n,j){n.setAttribute('aria-pressed',j===i)}); say(q[0]); live.textContent=q[0]}); b.style.background=q[1]; b.setAttribute('aria-label',q[0]); b.setAttribute('aria-pressed',i===0); pal.appendChild(b)});
    big.appendChild(piece('g-round',function(){if(undo.length){own=undo.pop(); paint(); tone(soft)}})).innerHTML=sign('<path d="M9 7L4 12l5 5M4 12h10a5 5 0 010 10" transform="translate(0 -3)"/>')+'Undo';
    big.appendChild(piece('g-play',function(){if(!out) return; look('laugh'); if(own.some(function(q){return q!=null})) cheer(true); else tone(good); move(holder,'yes'); prompt('Ta-da! '+(own.some(function(q){return q!=null})?'You colored '+(/^i/.test(p[1])?'an ':'a ')+p[1]+'!':'Now add some color!')); if(own.some(function(q){return q!=null})){if(!big.querySelector('.g-new')) {big.insertBefore(other,big.firstChild); big.appendChild(big.children[1])}} show()})).innerHTML=sign('<path d="M4 12.500l5.500 5.500L20 6.500"/>')+'Done!';
    function fresh(){drawStart(); say(ask.dataset.say); show(); ask.focus({preventScroll:true})}
    var other=btn('g-play g-new','',fresh); other.setAttribute('aria-label','Color another picture'); PICS.filter(function(q){return q!==p}).slice(0,2).forEach(function(q){other.appendChild(pic('draw-'+q[0]+'.png'))}); // appears after Done!
    tools.appendChild(btn('g-round','New picture',fresh));
    tools.appendChild(btn('g-round','Start over',function(){if(!out) return; keep(); own=own.map(function(){return null}); paint()})); tools.appendChild(btn('g-round','Print it',function(){if(Date.now()-lastTap<800) return; hush(); print()}));
    function keep(){undo.push(own.slice()); if(undo.length>60) undo.shift()}
    var im=new Image(); im.onload=function(){
      W=c.width=im.naturalWidth; H=c.height=im.naturalHeight; x.drawImage(im,0,0); var d=x.getImageData(0,0,W,H).data, N=W*H; ink=new Uint8Array(N); lab=new Int16Array(N); for(var i=0;i<N;i++) ink[i]=d[i*4];
      var st=new Int32Array(N), id=0; own=[null];
      for(i=0;i<N;i++) if(!lab[i]&&ink[i]>150){ // label every closed white part
        id++; var top=0,sum=0; st[top++]=i; lab[i]=id; var seen=[]; while(top){var q=st[--top],qx=q%W; sum++; if(sum%97===1) seen.push(q); if(qx>0&&!lab[q-1]&&ink[q-1]>150){lab[q-1]=id;st[top++]=q-1} if(qx<W-1&&!lab[q+1]&&ink[q+1]>150){lab[q+1]=id;st[top++]=q+1} if(q>=W&&!lab[q-W]&&ink[q-W]>150){lab[q-W]=id;st[top++]=q-W} if(q<N-W&&!lab[q+W]&&ink[q+W]>150){lab[q+W]=id;st[top++]=q+W}}
        own.push(null); cen.push([id,seen[seen.length>>1],sum]);
      }
      cen=cen.filter(function(k){return k[2]>250});
      for(var r=0;r<4;r++){var add=[]; for(i=W;i<N-W;i++) if(!lab[i]){var l=lab[i-1]||lab[i+1]||lab[i-W]||lab[i+W]; if(l) add.push(i,l)} for(i=0;i<add.length;i+=2) lab[add[i]]=add[i+1]} // colour runs just under the line
      if(k.own) own=k.own; out=x.createImageData(W,H); paint();
    }; im.onerror=function(){ask.textContent='This picture did not load. Try another one.'}; im.src='img/draw-'+p[0]+'.png';
    function paint(){k.own=own; k.c=c; var o=out.data,rgb=own.map(function(k){if(k==null) return [255,255,255]; var v=parseInt(PAINT[k][1].slice(1),16); return [v>>16,v>>8&255,v&255]}); for(var i=0,n=W*H;i<n;i++){var q=rgb[lab[i]],g=ink[i]/255,j=i*4; o[j]=q[0]*g;o[j+1]=q[1]*g;o[j+2]=q[2]*g;o[j+3]=255} x.putImageData(out,0,0)}
    function fill(l){if(!l||!out||own[l]===cur) return; keep(); own[l]=cur; paint(); tone(pop); live.textContent=PAINT[cur][0]+' added'}
    function near(px,py){var big={}; cen.forEach(function(k){big[k[0]]=1}); for(var r=0;r<34;r+=2) for(var a=0;a<16;a++){var qx=Math.round(px+r*Math.cos(a*Math.PI/8)),qy=Math.round(py+r*Math.sin(a*Math.PI/8)); if(qx<0||qy<0||qx>=W||qy>=H) continue; var l=lab[qy*W+qx]; if(big[l]) return l} return 0}
    var from=null; // small children rub instead of tapping: fill the part where the finger landed
    c.addEventListener('pointerdown',function(e){if(from||e.button>0||Date.now()<openAt) return; var b=c.getBoundingClientRect(); from={i:e.pointerId,x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}; try{c.setPointerCapture(e.pointerId)}catch(q){}});
    c.addEventListener('pointerup',function(e){if(!from||from.i!==e.pointerId) return; var f=from; from=null; lastTap=Date.now(); if(out){mark.hidden=true; fill(near(f.x,f.y))}}); c.addEventListener('pointercancel',function(){from=null});
    c.addEventListener('keydown',function(e){
      if(!cen.length) return; var s=/Right|Down/.test(e.key)?1:/Left|Up/.test(e.key)?-1:0;
      if(s){e.preventDefault(); at=(at+s+cen.length)%cen.length; var q=cen[at][1]; mark.hidden=false; mark.style.left=(q%W)/W*100+'%'; mark.style.top=Math.floor(q/W)/H*100+'%'; live.textContent='Part '+(at+1)+' of '+cen.length}
      else if((e.key==='Enter'||e.key===' ')&&at>-1){e.preventDefault(); fill(cen[at][0])}
    });
  }
  // ---- Batch 2. Shared quiz: one question, a few big answers, gentle help after two misses ----
  function cap(t){return t.charAt(0).toUpperCase()+t.slice(1)}
  function quiz(name,make,end){
    var i=0; (function round(){
      if(i>=5) return end();
      screen(name); progress(i,5); var q=make(i), miss=0, done=false, row=h('div','g-sharks g-set s'+q.set.length);
      if(q.top) stage.appendChild(q.top); stage.appendChild(row); load(q.say.split('|')); later(function(){load(q.lines)},500); prompt(q.text,q.say,true);
      q.set.forEach(function(c){
        var b=piece('g-pick',function(){
          if(done) return;
          if(c.k===q.want){done=true; look('laugh'); cheer(); prompt(q.yes,q.yesSay||q.yes); row.classList.add('found'); b.classList.add('win'); move(b,q.anim||'swim'); if(q.after) q.after(b); i++; later(round,q.wait||3500)}
          else{miss++; look('smile'); tone(soft); move(b,'no'); prompt(c.no,c.noSay||c.no); ask.dataset.say=q.say; if(miss>1){row.querySelector('[data-c="'+q.want+'"]').classList.add('here'); if(q.hint) q.hint()}}
        }); b.dataset.c=c.k; b.setAttribute('aria-label',c.label); b.appendChild(c.node); row.appendChild(b);
      });
      if(q.ready) q.ready(row); show(); help(function(){if(done) return; say(q.say); move(nuna,'yes'); if(idleN>1) move(row.querySelector('[data-c="'+q.want+'"]'),'yes')});
    })();
  }
  var AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  // letters that sound or look alike never share a round
  function apart(groups){return function(a,b){return !groups.some(function(g){return g.indexOf(a)>-1&&g.indexOf(b)>-1})}}
  var farUp=apart(['BCDEGPTVZ','AJKH','FSX','MNW','QUWO','IY','OQCGD','VUYWX','PRB','EFL','IJLT','AVHK','KTP']), farLow=apart(['BDPQGO','NMHURW','ILJTF','AEOCSG','VWYU','SZ','KX','KTP','CEO','BH','RN','ZVX','PQGYJ']);
  var farNum=apart([['6','9'],['1','7'],['1','10'],['3','8'],['2','5']]);
  function others(want,n,ok,from){var r=[]; shuffle(from).forEach(function(x){if(r.length<n&&x!==want&&r.concat(want).every(function(y){return ok(x,y)})) r.push(x)}); return r}

  // 4. Pop the letter balloon
  var TINT=['#ff9ab0','#ffd75e','#9be37f','#8fd0ff','#d3b1ff'];
  function balloon(l,k){var s=h('span','g-balloon',l); s.style.setProperty('--b',TINT[k%5]); return s}
  function abcStart(){startScreen('Can you pop the balloons?',[balloon('A',0),balloon('B',1),balloon('C',3)],[['Show me the letter','Ages 3 to 4',function(){abc(true)}],['Just listen','Ages 4 to 5',function(){setMute(false); abc(false)},function(){abc(false)}]])}
  function abc(easy){
    var five=shuffle(AZ).slice(0,5);
    quiz('abc',function(i){
      var w=five[i], n=(easy?[2,2,3,3,3]:[3,3,4,4,4])[i], set=shuffle([w].concat(others(w,n-1,farUp,AZ))), slot=h('div','g-hint'), c=Math.floor(Math.random()*5), see=easy||muted, s='Pop the letter '+w+'!';
      function hint(){if(slot.querySelector('.g-show')) return; small(); slot.textContent=''; slot.appendChild(h('span','g-show',w))}
      onmute=function(){if(muted){hint(); if(ask.textContent.indexOf('Listen')===0) ask.textContent=s}};
      if(see) hint(); else{slot.appendChild(hear); hear.classList.add('big')}
      return {text:see?s:'Listen! Which letter?',say:s,want:w,top:slot,hint:hint,yes:'Yes! '+w+'!',anim:'pop',wait:2800,after:function(b){b.appendChild(h('span','g-burst',w))},lines:['Yes! '+w+'!',"Where's "+w+'?'].concat(set.map(function(x){return "That's "+x+'.'}),five[i+1]?['Pop the letter '+five[i+1]+'!']:[]),
        set:set.map(function(x,k){return {k:x,label:'Letter '+x,node:balloon(x,c+k),no:"That's "+x+(easy?". Where's "+w+'?':'. Listen again!'),noSay:"That's "+x+".|Where's "+w+'?'}})};
    },function(){endScreen('You popped all the letters!','What letter does your name start with?',five.map(function(x,k){return [balloon(x,k),'Yes! '+x+'!']}))});
  }

  // 4b. Pop the number balloon. The dots show how many the number means.
  function dotsOf(n){var p=h('span','g-pips'); for(var q=0;q<n;q++) p.appendChild(h('i')); return p}
  function numStart(){startScreen('Can you pop the numbers?',[balloon('1',0),balloon('2',1),balloon('3',3)],[['1 to 5','Ages 3 to 4',function(){pops(5,true)}],['1 to 10','Ages 4 to 5',function(){pops(10,true)}],['Just listen','1 to 10, ages 4 to 5',function(){setMute(false); pops(10,false)},function(){pops(10,false)}]])}
  function pops(max,easy){
    var from=NUM.slice(1,max+1).map(function(_,k){return String(k+1)}), five=max===5?shuffle(from):shuffle(from.slice(0,5)).slice(0,2).concat(shuffle(from.slice(5)).slice(0,3));
    quiz('abc',function(i){
      var w=five[i], n=(easy?[2,2,3,3,3]:[3,3,4,4,4])[i], set=shuffle([w].concat(others(w,n-1,farNum,from))), slot=h('div','g-hint g-many'), c=Math.floor(Math.random()*5), see=easy||muted, s='Pop the number '+NUM[w]+'!';
      function hint(){if(slot.querySelector('.g-show')) return; small(); slot.textContent=''; slot.appendChild(h('span','g-show',w)); slot.appendChild(dotsOf(+w))}
      onmute=function(){if(muted){hint(); if(ask.textContent.indexOf('Listen')===0) ask.textContent='Pop the number '+w+'!'}};
      if(see) hint(); else{slot.appendChild(hear); hear.classList.add('big')}
      return {text:see?'Pop the number '+w+'!':'Listen! Which number?',say:s,want:w,top:slot,hint:hint,yes:'Yes! '+w+'!',yesSay:'Yes! '+NUM[w]+'!',anim:'pop',wait:2800,after:function(b){b.appendChild(h('span','g-burst',w)); hint()},lines:['Yes! '+NUM[w]+'!',"Where's "+NUM[w]+'?'].concat(set.map(function(x){return "That's "+NUM[x]+'.'}),five[i+1]?['Pop the number '+NUM[five[i+1]]+'!']:[]),
        set:set.map(function(x,k){return {k:x,label:'Number '+x,node:balloon(x,c+k),no:"That's "+x+(easy?". Where's "+w+'?':'. Listen again!'),noSay:"That's "+NUM[x]+".|Where's "+NUM[w]+'?'}})};
    },function(){endScreen('You popped all the numbers!','Can you jump three times?',five.map(function(x,k){return [balloon(x,k),'Yes! '+NUM[x]+'!']}))});
  }

  // 5. Big letter, little letter
  function tile(l,c){return h('span','g-tile'+(c||''),l)}
  function matchStart(){startScreen('Can you match the letters?',[tile('A'),tile('a'),tile('B')],[['Easy letters','Ages 3 to 4',function(){pairs('COSVWXZKPUMTFY'.split(''),[2,2,3,3,3])}],['All letters','Ages 4 to 5',function(){pairs(AZ,[3,3,4,4,4])}]])}
  function pairs(from,ns){
    var hard=AZ.filter(function(x){return 'COSVWXZ'.indexOf(x)<0}), five=from===AZ?shuffle(hard).slice(0,4).concat(shuffle(AZ.filter(function(x){return hard.indexOf(x)<0}))[0]):shuffle(from).slice(0,5);
    quiz('match',function(i){
      var w=five[i], set=shuffle([w].concat(others(w,ns[i]-1,function(a,b){return farLow(a,b)&&(b!==w||farUp(a,b))},from))), top=h('div','g-two'), l=w.toLowerCase(), big=tile(w,' big'), gap=tile('?',' gap'); top.appendChild(big); top.appendChild(gap); var s='Find little '+w+'.';
      return {text:'Find little '+l+'.',say:s,want:w,top:top,yes:'Yes! Big '+w+' and little '+l+'!',anim:'yes',wait:4300,lines:['Yes! Big '+w+' and little '+w+'!'].concat(set.map(function(x){return "That's little "+x+'.'}),five[i+1]?['Find little '+five[i+1]+'.']:[]),
        after:function(){gap.textContent=l; gap.className='g-tile full'; move(gap,'yes'); move(big,'yes')},
        set:set.map(function(x){var y=x.toLowerCase(); return {k:x,label:'Little '+x,node:tile(y),no:"That's little "+y+'. Find little '+l+'.',noSay:"That's little "+x+'.|'+s}})};
    },function(){endScreen('You matched all the letters!','Can you find a letter in a book?',five.map(function(x){return [tile(x+x.toLowerCase()),'Yes! Big '+x+' and little '+x+'!']}))});
  }

  // 6. Trace a letter. Same stroke order as our tracing pages. Points are on a 100 x 120 sheet.
  function arc(cx,cy,rx,ry,a,b){var r=[],n=Math.ceil(Math.abs(b-a)/8); for(var i=0;i<=n;i++){var t=(a+(b-a)*i/n)*Math.PI/180; r.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])} return r}
  function bowl(y0,y1,x,r){return [[20,y0]].concat(arc(x,(y0+y1)/2,r,(y1-y0)/2,-90,90),[[20,y1]])}
  var D1=[[20,10],[20,110]], BP=bowl(10,60,50,25), OO=arc(50,60,42,50,-90,-450), STROKES={
    A:[[[50,10],[14,110]],[[50,10],[86,110]],[[28,72],[72,72]]], B:[D1,BP.concat(bowl(60,110,54,27).slice(1))], C:[arc(54,60,42,50,-42,-318)], D:[D1,bowl(10,110,42,42)],
    E:[D1,[[20,10],[80,10]],[[20,60],[68,60]],[[20,110],[80,110]]], F:[D1,[[20,10],[80,10]],[[20,60],[68,60]]], G:[arc(52,60,40,50,-42,-360).concat([[58,60]])], H:[[[18,10],[18,110]],[[82,10],[82,110]],[[18,60],[82,60]]],
    I:[[[50,10],[50,110]],[[26,10],[74,10]],[[26,110],[74,110]]], J:[[[68,10]].concat(arc(43,82,25,28,0,165))], K:[D1,[[80,10],[20,64]],[[38,48],[82,110]]], L:[[[22,10],[22,110],[80,110]]], M:[[[13,10],[13,110]],[[13,10],[50,84],[87,10],[87,110]]],
    N:[[[17,10],[17,110]],[[17,10],[83,110],[83,10]]], O:[OO], P:[D1,BP], Q:[OO,[[60,82],[90,114]]], R:[D1,BP,[[46,60],[84,110]]], S:[arc(50,35,29,25,-25,-270).concat(arc(50,85,33,25,-90,155).slice(1))], T:[[[50,10],[50,110]],[[14,10],[86,10]]],
    U:[[[18,10]].concat(arc(50,77,32,33,180,0),[[82,10]])], V:[[[14,10],[50,110],[86,10]]], W:[[[6,10],[28,110],[50,34],[72,110],[94,10]]], X:[[[17,10],[83,110]],[[83,10],[17,110]]], Y:[[[14,10],[50,60]],[[86,10],[50,60]],[[50,60],[50,110]]], Z:[[[18,10],[82,10],[18,110],[82,110]]]};
  var wrote={};
    var oval=arc(25,85,23,25,-30,-390), hump=[[4,81]].concat(arc(25,81,21,21,-180,0),[[46,110]]), stem=[[4,60],[4,110]], tall=[[4,10],[4,110]], belly=arc(27,85,23,25,-180,180);
  var LOW={a:[52,oval,[[48,60],[48,110]]],b:[54,tall,belly],c:[48,arc(26,85,24,25,-42,-318)],d:[52,oval,[[48,10],[48,110]]],e:[52,[[4,85]].concat(arc(26,85,22,25,0,-315))],f:[44,arc(34,27,16,17,-20,-180).concat([[18,110]]),[[4,60],[34,60]]],
    g:[52,oval,[[48,60]].concat(arc(27,130,21,18,0,150))],h:[50,tall,hump],i:[8,stem,[[4,42],[4,42.1]]],j:[28,[[24,60]].concat(arc(8,130,16,18,0,130)),[[24,42],[24,42.1]]],k:[46,tall,[[42,60],[4,90]],[[17,80],[44,110]]],l:[8,tall],
    m:[76,stem,[[4,77]].concat(arc(21,77,17,17,-180,0),[[38,110]]),[[38,77]].concat(arc(55,77,17,17,-180,0),[[72,110]])],n:[50,stem,hump],o:[52,arc(26,85,24,25,-90,-450)],p:[54,[[4,60],[4,148]],belly],q:[52,oval,[[48,60],[48,148]]],r:[40,stem,[[4,80]].concat(arc(23,80,19,20,-180,-40))],
    s:[42,arc(22,72.5,16,12.5,-25,-270).concat(arc(22,97.5,18,12.5,-90,155).slice(1))],t:[38,[[19,25],[19,110]],[[4,60],[34,60]]],u:[50,[[4,60]].concat(arc(25,88,21,22,180,0),[[46,60]]),[[46,60],[46,110]]],v:[48,[[4,60],[24,110],[44,60]]],w:[68,[[4,60],[19,110],[34,64],[49,110],[64,60]]],
    x:[46,[[4,60],[42,110]],[[42,60],[4,110]]],y:[48,[[4,60],[24,110]],[[44,60],[9,148]]],z:[46,[[4,60],[42,60],[4,110],[42,110]]],'-':[34,[[4,80],[30,80]]],"'":[8,[[4,10],[4,28]]],' ':[34]};

  var SMALL={}, WORDS='zero one two three four five six seven eight nine ten'.split(' '); AZ.forEach(function(l){var g=LOW[l.toLowerCase()], dx=50-g[0]/2; SMALL[l]=g.slice(1).map(function(s){return s.map(function(q){return [q[0]+dx,q[1]]})})});
  var DIGIT={0:[arc(50,60,31,50,-90,-450)],1:[[[50,10],[50,110]]],2:[arc(50,38,30,28,-165,30).concat([[20,110],[82,110]])],3:[arc(48,35,27,25,-160,90).concat(arc(48,85,30,25,-90,155).slice(1))],4:[[[34,10],[26,74],[84,74]],[[66,10],[66,110]]],5:[[[26,10]].concat(arc(48,80,30,30,-135,150)),[[26,10],[78,10]]],
    6:[arc(64,80,42,70,-90,-180).concat(arc(50,80,28,30,180,-180).slice(1))],7:[[[20,10],[80,10],[40,110]]],8:[arc(50,34,24,24,-30,-270).concat(arc(50,84,28,26,-90,270).slice(1),arc(50,34,24,24,90,-30).slice(1))],9:[arc(48,38,26,28,-30,-360).concat([[70,110]])],10:[[[14,10],[14,110]],arc(68,60,27,50,-90,-450)]};
  // three games, one way to play: capitals, little letters, numbers. say() uses the word, the screen shows the sign
  var WRITE={trace:{keys:AZ,s:STROKES,pick:'Pick a letter to trace.',all:'ABC',key:function(l){return l},one:function(l){return 'the letter '+l}},
    lower:{keys:AZ,s:SMALL,pick:'Pick a little letter to trace.',all:'abc',key:function(l){return l.toLowerCase()},one:function(l,v){return 'little '+(v?l:l.toLowerCase())}},
    digits:{keys:Object.keys(DIGIT),s:DIGIT,pick:'Pick a number to trace.',all:'123',key:function(l){return l},one:function(l,v){return 'the number '+(v?WORDS[l]:l)}}}, WR=WRITE[root.dataset.game]||WRITE.trace;
  function dense(s){var r=[s[0]]; for(var i=1;i<s.length;i++){var a=s[i-1],b=s[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2)); for(var k=1;k<=n;k++) r.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])} return r}
  function path(p){return 'M'+p.map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L')}
  function el(tag,o){var n=document.createElementNS('http://www.w3.org/2000/svg',tag); for(var k in o) n.setAttribute(k,o[k]); return n}
  function traceStart(){
    screen('choose'); var s=WR.pick; ask.textContent=ask.dataset.say=s; load([s,'Start at the big dot. Follow the line!','Next line!'].concat(WR.s===SMALL?['Now add the dot!']:[])); var r=h('div','g-letters'+(WR.keys.length<20?' few':''));
    WR.keys.forEach(function(l){var b=btn('g-key'+(wrote[WR.key(l)]?' on':''),WR.key(l),function(){trace(l); show()}); b.setAttribute('aria-label','Trace '+WR.one(l)+(wrote[WR.key(l)]?', done':'')); r.appendChild(b)}); stage.appendChild(r);
  }
  // One letter page: big and small to trace, pictures to tap. Big leads to small, small leads back here.
  var ONE=root.dataset.letter;
  function letterStart(){
    screen('letter'); dots.setAttribute('aria-hidden','true'); dots.textContent=''; dots.removeAttribute('aria-label'); var P=JSON.parse(root.dataset.words), s='This is the letter '+ONE+'!'; ask.textContent=ask.dataset.say=s; load([s,'Tap a picture!','Trace the letter '+ONE+'!','Trace little '+ONE+'!','Start at the big dot. Follow the line!','Next line!'].concat(P.map(function(p){return p[2]})));
    var r=h('div','g-pairkeys'); [['trace',ONE],['lower',ONE.toLowerCase()]].forEach(function(k){var b=btn('g-key'+(wrote[k[1]]?' on':''),'',function(){WR=WRITE[k[0]]; trace(ONE); show()}); b.appendChild(h('strong','',k[1])); b.appendChild(h('span','','Trace')); b.setAttribute('aria-label','Trace '+WRITE[k[0]].one(ONE)+(wrote[k[1]]?', done':'')); r.appendChild(b)}); stage.appendChild(r);
    var w=h('div','g-words w'+P.length); P.forEach(function(p){var b=btn('g-word','',function(){move(b,'yes'); look('laugh'); say(p[2]); if(muted) live.textContent=p[2]}), c=h('span'), at=p[3]?p[1].length-1:0; b.appendChild(pic('w-'+p[0]+'.webp')); c.appendChild(document.createTextNode(p[1].slice(0,at))); c.appendChild(h('b','',p[1].charAt(at))); c.appendChild(document.createTextNode(p[1].slice(at+1))); b.appendChild(c); w.appendChild(b)}); stage.appendChild(w); help(function(){say('Tap a picture!')});
  }
  function trace(l){
    screen('trace'); loadCheers(); dots.textContent=''; dots.removeAttribute('aria-label'); var won='You wrote '+(WR.s===DIGIT?l:WR.one(l))+'!', sayWon='You wrote '+WR.one(l,1)+'!'; if(l==='0'&&WR.s===DIGIT) won+=' Zero means none!'; var num10=WR.s===DIGIT?+l:0, count=WORDS.slice(1,num10+1).map(function(w){return w+'!'}); if(WR.s===DIGIT&&!num10) count=['Zero means none!']; load([sayWon].concat(count));
    var ST=WR.s[l].map(dense), at=0, pos=0, over=false, down=null, raf=0, T='Trace '+WR.one(l)+'!', TS='Trace '+WR.one(l,1)+'!', low=WR.s===SMALL&&/[GJPQY]/.test(l), how='Start at the big dot. Follow the line!', tap='Now add the dot!';
    var svg=el('svg',{viewBox:low?'-12 30 124 130':'-12 -4 124 130',role:'application',tabindex:0,'aria-label':cap(WR.one(l))+'. Follow the line with a finger. With a keyboard, press Enter or an arrow key to draw the next part.'}); svg.setAttribute('class','g-write');
    [10,60,110].forEach(function(y,i){svg.appendChild(el('path',{d:'M-10 '+y+'H110',stroke:'#cfc6e6','stroke-width':1,'stroke-dasharray':i===1?'4 4':'none'}))});
    ST.forEach(function(s){svg.appendChild(el('path',{d:path(s),class:'g-rail'}))});
    ST.forEach(function(s){svg.appendChild(el('path',{d:path(s),class:'g-dash'}))});
    var ink=ST.map(function(){var p=el('path',{class:'g-ink'}); svg.appendChild(p); return p}), arrow=el('path',{d:'M-5 -5L3 0L-5 5',class:'g-arrow'}), start=el('g',{class:'g-dot'}), num=el('text',{'text-anchor':'middle',y:4}), ghost=el('circle',{r:6,class:'g-ghost'});
    start.appendChild(el('circle',{r:9})); start.appendChild(num); svg.appendChild(arrow); svg.appendChild(start); svg.appendChild(ghost);
    var holder=h('div','g-paper g-sheet'); holder.appendChild(svg); stage.appendChild(holder); var tools=h('div','g-row g-tools g-big'); stage.appendChild(tools);
    var redo=btn('g-round','',function(){trace(l); show()}); redo.innerHTML=sign('<path d="M5 12a7 7 0 107-7H7M10 1.500L6.500 5L10 8.500"/>')+'Again'; var all=btn('g-round',ONE?ONE+ONE.toLowerCase():WR.all,function(){hush(); ONE?letterStart():traceStart(); ask.focus({preventScroll:true}); say(ask.dataset.say); show()}); all.setAttribute('aria-label',ONE?'Back to the pictures':'Pick another one'); tools.appendChild(redo); tools.appendChild(all);
    function put(n,q,a){n.setAttribute('transform','translate('+q[0]+' '+q[1]+')'+(a==null?'':' rotate('+a+')'))}
    function draw(){
      if(pos) ink[at].setAttribute('d',path(ST[at].slice(0,pos+1))); if(over) return; var s=ST[at], q=s[pos], z=s[Math.min(pos+7,s.length-1)], y=s[Math.min(pos+9,s.length-1)], x=s[Math.min(pos+5,s.length-1)];
      put(start,q); num.textContent=pos?'':at+1; var left=s.length-pos>10; arrow.style.display=left?'':'none'; put(arrow,s[Math.min(pos+8,s.length-1)],Math.atan2(y[1]-x[1],y[0]-x[0])*180/Math.PI);
    }
    function demo(){cancelAnimationFrame(raf); if(calm||over) return; var t0=null,s=ST[at],k0=Math.min(pos+8,s.length-1); ghost.style.display='block'; raf=requestAnimationFrame(function f(t){if(!svg.isConnected) return; if(down||over){ghost.style.display='none'; return} t0=t0||t; var k=Math.min(s.length-1,k0+Math.floor((t-t0)/22)); put(ghost,s[k]); if(k<s.length-1) raf=requestAnimationFrame(f); else later(function(){ghost.style.display='none'},300)})}
    function go(k){pos=k; if(pos>=ST[at].length-5){pos=ST[at].length-1; draw(); at++; pos=0; down=null; tone(pop);
        if(at>=ST.length){over=true; start.style.display=arrow.style.display=ghost.style.display='none'; wrote[WR.key(l)]=1; look('laugh'); cheer(true); move(holder,'yes'); 
          if(num10){var fr=h('div','g-friends'), lit=function(on){[].forEach.call(fr.children,function(x){x.classList.toggle('on',on)})}; for(var i=0;i<num10;i++) fr.appendChild(pic('duck.webp')); stage.insertBefore(fr,tools); stage.classList.add('won'); fr.setAttribute('role','img'); fr.setAttribute('aria-label',num10+(num10>1?' ducks':' duck')); beat=function(t){if(t==null) return lit(false); var j=count.indexOf(t); if(j>-1){fr.children[j].classList.add('on'); move(fr.children[j],'yes')}}; settle=function(){lit(true)}; if(muted) lit(true)} // sound stopped: every duck shows, so the number is still right
          prompt(won,[sayWon].concat(count).join('|')); var K=WR.keys, nx=playBtn(function(){if(ONE&&WR===WRITE.trace){WR=WRITE.lower; trace(l)} else if(ONE){hush(); letterStart(); ask.focus({preventScroll:true}); say(ask.dataset.say)} else trace(K[(K.indexOf(l)+1)%K.length]); show()},'Next'); tools.insertBefore(nx,redo); show(); return}
        draw(); if(ST[at].length<4) prompt(tap,tap); else {live.textContent='Next line!'; say('Next line!')} demo(); return} draw()}
    function pt(e){var m=svg.getScreenCTM().inverse(); return [e.clientX*m.a+m.e,e.clientY*m.d+m.f]}
    function follow(p){ // the line only grows along the stroke, a little at a time
      var s=ST[at], best=-1, bd=15; for(var k=pos;k<Math.min(s.length,pos+13);k++){var d=Math.hypot(s[k][0]-p[0],s[k][1]-p[1]); if(d<bd-.01){bd=d; best=k}} if(best>pos) go(best);
    }
    svg.addEventListener('pointerdown',function(e){if(over||down!=null||Date.now()<openAt) return; var p=pt(e); e.preventDefault(); if(!ST[at].slice(0,pos+4).some(function(q){return Math.hypot(p[0]-q[0],p[1]-q[1])<26})){move(start.firstChild,'beat'); demo(); return} down=e.pointerId; last=p; try{svg.setPointerCapture(e.pointerId)}catch(x){} ghost.style.display='none'; if(ST[at].length<4) go(1)}); // the dot on i and j is one tap
    var last; svg.addEventListener('pointermove',function(e){if(e.pointerId!==down||over) return; var p=pt(e), n=Math.max(1,Math.ceil(Math.hypot(p[0]-last[0],p[1]-last[1])/6)), a=at; for(var i=1;i<=n&&at===a&&!over;i++) follow([last[0]+(p[0]-last[0])*i/n,last[1]+(p[1]-last[1])*i/n]); last=p; rest()});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){svg.addEventListener(n,function(e){if(e.pointerId===down) down=null})});
    svg.addEventListener('keydown',function(e){if(over||!/Enter| |Arrow/.test(e.key)) return; e.preventDefault(); go(Math.min(ST[at].length-1,pos+Math.ceil(ST[at].length/4)))});
    draw(); prompt(T,TS+'|'+how,true); later(demo,1500); help(function(){if(over) return; say(ST[at].length<4?tap:how); demo()});
  }

  // 7. Every shape has a spot. Drag it, or just tap the spot.
  var FORM={circle:'<circle cx="50" cy="50" r="42"/>',square:'<rect x="11" y="11" width="78" height="78" rx="4"/>',triangle:'<path d="M50 9L93 87H7z"/>',star:'<path d="M50 5l13.500 28.500 31 4-23 21.500 6 31L50 74.500 22.500 90l6-31-23-21.500 31-4z"/>',heart:'<path d="M50 90C8 62 4 40 9 27 16 9 40 8 50 28 60 8 84 9 91 27c5 13 1 35-41 63z"/>',rectangle:'<rect x="4" y="25" width="92" height="50" rx="4"/>'}, FILL=['#e5383b','#2f7fe6','#ffb01f','#3cb54a','#c065e0'];
  function shape(k,c,cls){var s=h('span','g-shape'+(cls||'')); s.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true" fill="'+(c||'currentColor')+'">'+FORM[k]+'</svg>'; return s}
  function shapesStart(){startScreen('Where do the shapes go?',[shape('circle',FILL[0]),shape('star',FILL[2]),shape('heart',FILL[4])],[['2 or 3 spots','Ages 2 to 3',function(){shapes([2,2,3,3,3])}],['4 or 5 spots','Ages 3 to 5',function(){shapes([3,4,4,5,5])}]])}
  function shapes(ns){
    var K=Object.keys(FORM), easy=ns[0]===2, five=shuffle(easy?['circle','square','triangle','star','heart']:K).slice(0,5), col=shuffle(FILL);
    quiz('shapes',function(i){
      var w=five[i], pool=(easy?five:K).filter(function(x){return !((w==='square'&&x==='rectangle')||(w==='rectangle'&&x==='square'))}), set=shuffle([w].concat(shuffle(pool.filter(function(x){return x!==w})).slice(0,ns[i]-1))), tray=h('div','g-tray'), p=shape(w,col[i],' held'), s='Put the '+w+' in its spot!'; tray.appendChild(p); p.setAttribute('role','img'); p.setAttribute('aria-label',w);
      return {text:s,say:s,want:w,top:null,yes:"Yes! That's a "+w+'!',anim:'yes',wait:3200,lines:["Yes! That's a "+w+'!'].concat(set.map(function(x){return "That's a "+x+'.'}),five[i+1]?['Put the '+five[i+1]+' in its spot!']:[]),
        after:function(b){b.firstChild.remove(); b.appendChild(shape(w,col[i])); p.style.visibility='hidden'},
        ready:function(row){stage.appendChild(tray); drag(p,row)},
        set:set.map(function(x){return {k:x,label:x+' spot',node:shape(x,null,' hole'),no:"That's a "+x+'. Put the '+w+' in its spot!',noSay:"That's a "+x+'.|'+s}})};
    },function(){endScreen('Every shape is home!','Can you find something round near you?',five.map(function(x,k){return [shape(x,col[k]),x+'!']}))});
  }
  function drag(p,row){
    var d=null; function back(){p.style.transition='transform .25s'; p.style.transform=''; d=null}
    p.addEventListener('pointerdown',function(e){if(d||Date.now()<openAt) return; e.preventDefault(); d={i:e.pointerId,x:e.clientX,y:e.clientY}; p.style.transition='none'; try{p.setPointerCapture(e.pointerId)}catch(x){}});
    p.addEventListener('pointermove',function(e){if(d&&d.i===e.pointerId){p.style.transform='translate('+(e.clientX-d.x)+'px,'+(e.clientY-d.y)+'px) scale(1.080)'; rest()}});
    p.addEventListener('pointercancel',back);
    p.addEventListener('pointerup',function(e){
      if(!d||d.i!==e.pointerId) return; if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<12){back(); move(p,'yes'); say(ask.dataset.say); return}
      var a=p.getBoundingClientRect(), cx=a.left+a.width/2, cy=a.top+a.height/2, best=null, bd=1e9; [].forEach.call(row.children,function(b){var r=b.getBoundingClientRect(), q=Math.hypot(r.left+r.width/2-cx,r.top+r.height/2-cy); if(q<r.width*.75&&q<bd){bd=q; best=b}});
      back(); if(best) best.dispatchEvent(new CustomEvent('drop')); else {move(p,'yes'); say(ask.dataset.say)} // dropped nowhere: hear the question again
    });
  }

  // 8. Find two that match
  function memoryStart(){startScreen('Can you find two that match?',['duck.webp','cat.webp','frog.webp'],[['4 cards','Ages 2 to 3',function(){memory([2,2,2])}],['6 cards','Ages 3 to 4',function(){memory([3,3])}],['12 cards','Ages 4 to 5',function(){memory([6])}]])}
  function memory(boards){
    var i=0, used=[], bag=shuffle(AN); (function round(){
      if(i>=boards.length) return endScreen('You found them all!','Can you walk like a duck?',used.slice(0,6).map(function(a){return [a[0]+'.webp',a[0]+'!']}),boards.length);
      screen('memory',boards[0]===2?2600:400); progress(i,boards.length); var n=boards[i], set=[]; while(set.length<n){if(!bag.length) bag=shuffle(AN.filter(function(a){return set.indexOf(a)<0})); set.push(bag.shift())} set.forEach(function(a){if(used.indexOf(a)<0) used.push(a)});
      var s='Find two that match!', left=n, open=[], grid=h('div','g-cardset c'+n*2); load([s]); later(function(){load(set.map(function(a){return a[0]+'!'}).concat(set.map(function(a){return 'Yes! two '+a[1]+'!'})))},400); prompt(s,s,true);
      function shut(b){b.classList.remove('up'); b.setAttribute('aria-label','Card '+b.dataset.n+', face down')}
      function flip(b){b.classList.add('up'); b.setAttribute('aria-label','Card '+b.dataset.n+', '+b.dataset.c)}
      shuffle(set.concat(set)).forEach(function(a,k){
        var b=piece('g-flip',function(){
          if(b.classList.contains('got')){move(b,'yes'); say(a[0]+'!'); return} if(open.indexOf(b)>-1) return; if(open.length===2){open.forEach(shut); open=[]}
          flip(b); tone(pop); open.push(b); live.textContent=a[0]; if(open.length<2||open[0].dataset.c!==a[0]){say(a[0]+'!'); if(open.length===2){look('hi'); var two=open; later(function(){if(open===two){two.forEach(shut); open=[]}},1700)} return}
          open.forEach(function(x){x.classList.add('got'); move(x,'yes')}); open=[]; left--; look('laugh'); cheer(); prompt('Yes! Two '+a[1]+'!','Yes! two '+a[1]+'!'); if(!left){i++; later(round,2800)} else later(function(){if(left&&!open.length){ask.textContent=ask.dataset.say=s; look('hi')}},2400);
        }); b.dataset.n=k+1; b.dataset.c=a[0]; var f=h('span','g-front'); f.appendChild(pic(a[0]+'.webp')); b.appendChild(h('span','g-back')); b.appendChild(f); shut(b); grid.appendChild(b);
      }); stage.appendChild(grid); show();
      if(boards[0]===2){[].forEach.call(grid.children,flip); later(function(){[].forEach.call(grid.children,shut)},2400)} // the youngest get a look first
      help(function(){if(!left) return; say(s); move(nuna,'yes'); var f=open[0]||grid.querySelector('.g-flip:not(.got)'); var m=[].filter.call(grid.children,function(x){return x!==f&&x.dataset.c===f.dataset.c})[0]; if(idleN>1&&open.length===1) move(m,'yes'); else [].forEach.call(grid.querySelectorAll('.g-flip:not(.up)'),function(x){move(x,'yes')})});
    })();
  }

  // 9. Whose shadow is it?
  function shadowStart(){startScreen('Whose shadow is it?',['duck.webp','turtle.webp','butterfly.webp'],[['2 or 3 shadows','Ages 2 to 3',function(){shadow([2,2,3,3,3])}],['4 or 5 shadows','Ages 4 to 5',function(){shadow([3,4,4,5,5])}]])}
  function shadow(ns){
    var five=shuffle(AN).slice(0,5); quiz('shadow',function(i){
      var w=five[i][0], set=shuffle([w].concat(shuffle(AN.map(function(a){return a[0]}).filter(function(x){return x!==w})).slice(0,ns[i]-1))), top=h('div','g-one'), s='Find the '+w+"'s shadow!"; top.appendChild(pic(w+'.webp',w));
      return {text:s,say:s,want:w,top:top,yes:"Yes! That's the "+w+"'s shadow!",anim:'yes',lines:["Yes! That's the "+w+"'s shadow!"].concat(set.map(function(x){return "That's the "+x+"'s shadow."}),five[i+1]?['Find the '+five[i+1][0]+"'s shadow!"]:[]),
        set:set.map(function(x,k){return {k:x,label:'Shadow '+(k+1)+', '+x,node:pic(x+'.webp'),no:"That's the "+x+"'s shadow.",noSay:"That's the "+x+"'s shadow.|"+s}})};
    },function(){endScreen('You found every shadow!','Can you make a shadow with your hands?',five.map(function(a){return [a[0]+'.webp',a[0]+'!']}))});
  }

  // 10. What comes next? The pattern is said out loud, one friend at a time.
  function patternStart(){startScreen('What comes next?',['duck.webp','frog.webp','duck.webp'],[['Two friends','Ages 3 to 4',function(){pattern(['AB','AB','AB','AB','AB'])}],['Tricky','Ages 4 to 5',function(){pattern(['AB','AAB','ABB','ABC','ABC'])}]])}
  function pattern(kinds){
    var bag=shuffle(AN), end=[]; quiz('pattern',function(i){
      var kind=kinds[i], n=kind.length, L=kind==='AB'?4+i%2:6+i%2, u=[]; while(u.length<3){if(!bag.length) bag=shuffle(AN.filter(function(a){return u.indexOf(a[0])<0})); u.push(bag.shift()[0]); if(kind!=='ABC'&&u.length===2) break}
      var line=[]; for(var k=0;k<=L;k++) line.push(u['ABC'.indexOf(kind[k%n])]); var w=line[L], strip=h('div','g-strip'+(L>5?' long':'')), chant=line.slice(0,L).map(function(x){return x+'!'}).join('|')+'|What comes next?', gap=h('span','g-gap','?'); if(end.indexOf(w)<0) end.push(w); u.forEach(function(x){if(end.length<5&&end.indexOf(x)<0) end.push(x)});
      line.slice(0,L).forEach(function(x){strip.appendChild(pic(x+'.webp',x))}); strip.appendChild(gap); var turn=0;
      beat=function(t){if(t===null){turn=0; return} if(t==='What comes next?'){turn=0; move(gap,'yes'); return} for(var j=turn;j<L;j++) if(line[j]+'!'===t){turn=j+1; move(strip.children[j],'yes'); return}};
      return {text:'What comes next?',say:chant,want:w,top:strip,yes:'Yes! The '+w+' comes next!',anim:'yes',lines:['Yes! The '+w+' comes next!','Listen again.'].concat(u.map(function(x){return "That's the "+x+'.'})),
        after:function(){beat=null; gap.textContent=''; gap.className='g-gap full'; gap.appendChild(pic(w+'.webp')); [].forEach.call(strip.children,function(x,j){later(function(){move(x,'yes')},j*150)})},
        set:shuffle(u).map(function(x){return {k:x,label:x,node:pic(x+'.webp'),no:"That's the "+x+'. Listen again.',noSay:"That's the "+x+'.|Listen again.|'+chant}})};
    },function(){endScreen('You finished every pattern!','Now you make one! Clap, stomp, clap, stomp!',shuffle(end).slice(0,5).map(function(x){return [x+'.webp',x+'!']}))});
  }

  function start(){({colors:colorsStart,count:countStart,draw:drawStart,abc:abcStart,match:matchStart,trace:traceStart,lower:traceStart,digits:traceStart,letter:letterStart,num:numStart,shapes:shapesStart,memory:memoryStart,shadow:shadowStart,pattern:patternStart})[root.dataset.game]()}
  var turnT; addEventListener('resize',function(){clearTimeout(turnT); turnT=setTimeout(function(){if(innerWidth!==turnW){turnW=innerWidth; if(!bar.hidden) show()}},250)}); var turnW=innerWidth;
  addEventListener('pagehide',hush); document.addEventListener('visibilitychange',function(){if(document.hidden) hush(); else rest()}); start();
})();
