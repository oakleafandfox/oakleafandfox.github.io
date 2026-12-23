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
})();
