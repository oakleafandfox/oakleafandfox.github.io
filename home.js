(function(){
  // Shark pond: one question at a time, a wrong tap only wobbles, sound plays after a tap only.
  var S='nuna-kids/games/snd/',ask=document.getElementById('ask'),pond=document.getElementById('pond');
  if(pond){
    var cs=['yellow','red','blue','pink','green'],k=0,busy=false,done=false,au=null;
    var say=function(f){try{if(au)au.pause();au=new Audio(S+f+'.mp3');au.play().catch(function(){})}catch(e){}};
    // Clapping and "Hooray!" for a right answer (web audio, so it stays softer than Nuna's voice on phones too).
    var ac=null,ch={},n=0;
    var load=function(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
      ['1','2','3','big'].forEach(function(k){if(ch[k])return;ch[k]=1;fetch(S+'cheer-'+k+'.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){ac.decodeAudioData(b,function(d){ch[k]=d})}).catch(function(){ch[k]=0})})};
    var cheer=function(big){var d=ch[big?'big':n++%3+1];if(!d||d===1)return;var g=ac.createGain(),q=ac.createBufferSource();q.buffer=d;g.gain.value=big?.6:.55;q.connect(g);g.connect(ac.destination);q.start()};
    var line=function(){return 'find-the-'+cs[k]+'-shark'};
    document.getElementById('hear').addEventListener('click',function(){say(done?'can-you-find-the-sharks':line())});
    pond.querySelectorAll('.shark').forEach(function(b){b.addEventListener('click',function(){
      load();if(busy)return;
      if(done){done=false;k=0;ask.textContent='Find the yellow shark!';say(line());return}
      var c=b.dataset.c,ok=c===cs[k],cl=ok?'yes':'no';
      b.classList.remove('yes','no');void b.offsetWidth;b.classList.add(cl);
      if(!ok){ask.textContent='That\'s the '+c+' shark. Find the '+cs[k]+' one!';say('thats-the-'+c+'-shark');return}
      busy=true;ask.textContent='Yes! I\'m the '+c+' shark!';say('yes-im-the-'+c+'-shark-chomp-chomp');cheer();
      setTimeout(function(){b.classList.remove('yes');busy=false;k++;
        if(k<cs.length){ask.textContent='Find the '+cs[k]+' shark!';say(line())}
        else{done=true;cheer(true);ask.innerHTML='You found them all! <a href="nuna-kids/games/">Play more games</a>'}
      },3300);
    })});
  }
  // The phone menu closes after a choice, so it never covers the section it jumps to.
  var m=document.querySelector('details.mnav');
  if(m)m.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    m.open=false;
    // Same-page links scroll instead of loading the home page again.
    var t=/index\.html#/.test(a.getAttribute('href'))&&document.getElementById(a.hash.slice(1));
    if(t){e.preventDefault();history.pushState(null,'',a.hash);t.scrollIntoView()}
  });
  // Long book list: first 8 on arrival, the rest on request (all stay in the page for search engines).
  var g=document.getElementById('bookgrid'),b=document.getElementById('allbooks');
  // Christmas book leads the list until 25 December.
  var d=new Date(),x=g&&g.querySelector('a[href="books/christmas-activity-book.html"]');
  if(x&&d.getMonth()===11&&d.getDate()<26)g.prepend(x.closest('.card'));
  if(g&&b&&g.children.length>8){g.classList.add('short');b.hidden=false;b.addEventListener('click',function(){g.classList.remove('short');b.parentNode.remove();g.children[8].querySelector('a').focus({preventScroll:true})})}
})();
