(() => {
  if (!window.matchMedia) return;
  const root=document.documentElement;
  const chapters=[...document.querySelectorAll('[data-chapter]')].map(track=>({
    track, stage:track.querySelector('.chapter-stage'), position:null, painted:-1
  }));
  if(!chapters.length) return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(min-width:681px) and (min-height:570px)');
  const mobile=matchMedia('(max-width:680px) and (min-height:651px)');
  let raf=0,last=0,enabled=false;
  const clamp=n=>Math.min(1,Math.max(0,n));
  const queue=()=>{if(enabled&&!raf)raf=requestAnimationFrame(draw);};
  function draw(now){
    raf=0;
    const f=1-Math.exp(-Math.max(8,Math.min(42,last?now-last:16))/69);
    last=now;
    let again=false;
    // Read layout in one pass, then write motion values. This avoids interleaving
    // one chapter's style changes with the next chapter's measurements.
    const targets=chapters.map(c=>{
      const rect=c.track.getBoundingClientRect();
      const runway=rect.height-c.stage.offsetHeight;
      return runway<30 ? null : clamp(-rect.top/runway);
    });
    for(let i=0;i<chapters.length;i++){
      const c=chapters[i],target=targets[i];
      if(target===null)continue;
      if(c.position===null||Math.abs(c.position-target)>.76)c.position=target;
      else c.position+=(target-c.position)*f;
      if(Math.abs(c.position-target)<.001)c.position=target;else again=true;
      if(Math.abs(c.position-c.painted)<.0004)continue;
      const p=c.position,v=p*p*(3-2*p),name=c.track.dataset.chapter;
      c.painted=p;
      const vars={'--progress':p.toFixed(4),'--turn':(v*(name==='writing'?7:86)).toFixed(2)+'deg',
        '--drift':((.5-v)*36).toFixed(2)+'px','--scale':((name==='about'?.87:.72)+v*(name==='about'?.18:.48)).toFixed(3),
        '--light':(.39+v*.51).toFixed(3),'--fan':v.toFixed(4)};
      for(const [key,value] of Object.entries(vars))c.stage.style.setProperty(key,value);
      const phase=p<.32?'opening':p<.72?'expanding':'settled';
      if(c.track.dataset.phase!==phase)c.track.dataset.phase=phase;
    }
    if(again)queue();
  }
  function configure(){
    enabled=!reduce.matches&&(desktop.matches||mobile.matches);
    root.classList.toggle('chapters-on',enabled);
    if(raf)cancelAnimationFrame(raf);
    raf=last=0;
    for(const c of chapters){c.position=null;c.painted=-1;c.stage.removeAttribute('style');delete c.track.dataset.phase;}
    queue();
  }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue,{passive:true});
  [reduce,desktop,mobile].forEach(m=>m.addEventListener?.('change',configure));
  configure();
})();
