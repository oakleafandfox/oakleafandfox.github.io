// No cookies, no analytics. YouTube is contacted only after someone presses play.
(function(){
  document.querySelectorAll('.play').forEach(function(b){
    var id=b.dataset.yt; if(b.dataset.next&&Date.now()>=Date.parse(b.dataset.at)) id=b.dataset.next;
    var w=document.querySelector('[data-watch]'); if(w) w.href='https://www.youtube.com/watch?v='+id;
    b.addEventListener('click',function(){
      var f=document.createElement('iframe'),d=document.createElement('div');
      f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1';
      f.title=b.dataset.title; f.allow='autoplay; encrypted-media; fullscreen'; f.allowFullscreen=true; f.referrerPolicy='strict-origin-when-cross-origin';
      d.className='play'; d.appendChild(f); b.replaceWith(d); f.focus();
    });
  });
  var pills=document.querySelectorAll('.pill'),items=document.querySelectorAll('.songs .song');
  function pick(t){pills.forEach(function(p){p.setAttribute('aria-pressed',p.dataset.t===t)});items.forEach(function(i){i.classList.toggle('none',t!=='all'&&i.dataset.t!==t)})}
  pills.forEach(function(p){p.addEventListener('click',function(){pick(p.dataset.t)})});
  // Activity finder: works on the page only, nothing is stored or sent.
  var A=[].slice.call(document.querySelectorAll('.act')),el=function(i){return document.getElementById(i)},fa=el('fa'),fm=el('fm'),fw=el('fw');
  if(fa){
    fa.form.hidden=false;var all=el('all');
    var show=function(only){var n=0;A.forEach(function(a){var g=a.dataset.a.split(' '),ok=(!fa.value||(+fa.value>=+g[0]&&+fa.value<=+g[1]))&&(!fm.value||+a.dataset.m<=+fm.value)&&(!fw.value||a.dataset.w.split(' ').indexOf(fw.value)>-1);a.ok=ok;if(ok)n++;a.classList.toggle('none',only?a!==only:!ok)});all.classList.toggle('none',!only&&n===A.length);
      el('count').textContent=only?'Here is one to try. Change a box above to see more.':n?n+(n===1?' game':' games'):'Nothing fits all three. Try “any moment” or a different age.';return A.filter(function(a){return a.ok})};
    [fa,fm,fw].forEach(function(x){x.addEventListener('change',function(){show()})});
    all.addEventListener('click',function(){fa.value=fm.value=fw.value='';show()});
    var last;el('one').addEventListener('click',function(){var l=show();if(!l.length)return;var p=l.length>1?l.filter(function(a){return a!==last}):l;last=p[Math.floor(Math.random()*p.length)];show(last);last.scrollIntoView({block:'start'})});
    var from=function(){var h=location.hash.slice(1);if([].some.call(fw.options,function(o){return o.value&&o.value===h})){fw.value=h;show();el('count').scrollIntoView({block:'start',behavior:'instant'})}else if(h&&el(h)){fa.value=fm.value=fw.value='';show();el(h).scrollIntoView({behavior:'instant'})}};from();addEventListener('hashchange',from);
  }
})();
