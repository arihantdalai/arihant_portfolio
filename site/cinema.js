(() => {
  const root = document.documentElement;
  const track = document.querySelector('.hero-track');
  const viewport = document.querySelector('.cinema-viewport');
  const galleryTrack = document.querySelector('.gallery-track');
  const gallery = document.querySelector('.project-gallery');
  if (!track || !viewport || !window.matchMedia) return;
  const stages = [...viewport.querySelectorAll('[data-words]')];
  const hero = viewport.querySelector('.lunar-hero');
  const statement = viewport.querySelector('.statement-scene');
  const light = viewport.querySelector('.light-scene');
  const cue = document.querySelector('.cinema-tools .scroll-cue');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const shortLandscape = matchMedia('(max-height: 490px) and (orientation: landscape)');
  const clamp = x => Math.max(0,Math.min(1,x));
  const smooth = (a,b,x) => {const n=clamp((x-a)/(b-a));return n*n*(3-2*n);};
  let enabled = false, raf = 0, lastTab = -1, manual = false;
  let position = null, frameTime = 0, introPlayed = false, renderedP = -1;
  const styled = new WeakMap();
  function css(el, key, value){
    let props=styled.get(el);
    if(!props){props=new Map();styled.set(el,props);}
    const next=String(value);
    if(props.get(key)!==next){el.style.setProperty(key,next);props.set(key,next);}
  }
  const words = new Map();
  for(const el of stages) {
    const phrase=el.textContent.trim();
    const spans=phrase.split(/\s+/).map((word,i)=>{
      const span=document.createElement('span');
      span.className='scene-word';
      span.textContent=word;
      span.style.setProperty('--word-i',i);
      span.setAttribute('aria-hidden','true');
      return span;
    });
    el.replaceChildren(...spans.flatMap((s,i)=>i ? [document.createTextNode(' '),s] : [s]));
    el.setAttribute('aria-label',phrase);
    words.set(el.dataset.words,spans);
  }
  const revealEls=[...document.querySelectorAll('[data-reveal]')];
  let observer;
  function wordRange(id,p,entrance,exit){
    const spanList=words.get(id);
    spanList.forEach((span,i)=>{
      const fraction=i/(spanList.length-1 || 1);
      const start=entrance[0]+(entrance[1]-entrance[0])*fraction;
      const show=smooth(start,start+entrance[2],p);
      const leave=exit ? smooth(exit[0]+fraction*exit[1],exit[0]+fraction*exit[1]+exit[2],p) : 0;
      const amount=show*(1-leave);
      css(span,'--word-a',amount.toFixed(3));
      css(span,'--word-b',((1-amount)*7.5).toFixed(1)+'px');
      css(span,'--word-y',((1-show)*9-leave*5).toFixed(1)+'px');
    });
  }
  function draw(now=performance.now()){
    raf=0;
    if(!enabled) return;
    const tr=track.getBoundingClientRect();
    const room=Math.max(1,tr.height-viewport.offsetHeight);
    const target=clamp(-tr.top/room);
    const elapsed=Math.min(40,Math.max(8,now-(frameTime||now-16)));
    frameTime=now;
    // Ease only the visual response, never the native scroll or its input.
    if(position===null || Math.abs(target-position)>.42) position=target;
    else position+=(target-position)*(1-Math.exp(-elapsed/62));
    if(Math.abs(target-position)<.00035) position=target;
    if(position!==target) queue();
    const p=position;
    if(p!==renderedP){
      renderedP=p;
      const num=(k,v)=>css(viewport,k,v);
      const heroWords=smooth(.036,.202,p);
      const eclipse=smooth(.172,.375,p);
      const halo=smooth(.145,.366,p);
      const aperture=smooth(.827,.992,p);
      const rx=.18+103*aperture, ry=10+111*aperture;
      num('--hero-copy-fade',(1-heroWords).toFixed(3));
      num('--hero-copy-rise',(-23*heroWords).toFixed(1)+'px');
      num('--sky-dim',eclipse.toFixed(3));
      num('--shadow-x',(-121+121*eclipse).toFixed(1)+'%');
      num('--shadow-feather',(.91*eclipse).toFixed(3));
      num('--light-loss',halo.toFixed(3));
      num('--moon-scale',(1+.035*smooth(.055,.292,p)).toFixed(4));
      num('--mask-rx',rx.toFixed(2)+'%');num('--mask-ry',ry.toFixed(2)+'%');
      num('--black-a',smooth(.305,.397,p).toFixed(3));
      num('--aperture-a',smooth(.809,.858,p).toFixed(3));
      num('--needle-a',(smooth(.703,.797,p)*(1-smooth(.836,.929,p))).toFixed(3));
      num('--needle-h',(.53+.57*smooth(.67,.792,p)).toFixed(3));
      wordRange('statement',p,[.342,.502,.108],[.639,.158,.084]);
      wordRange('light',p,[.880,.957,.043]);
      const phase=p < .34 ? 'lunar' : p < .81 ? 'statement' : p < .984 ? 'aperture' : 'daylight';
      if(viewport.dataset.phase!==phase)viewport.dataset.phase=phase;
    }
    hero.toggleAttribute('inert',target>.29);
    statement.toggleAttribute('inert',target<.31 || target>.78);
    light.toggleAttribute('inert',target<.81);
    if(cue){
      if(target>.30){if(!cue.hasAttribute('aria-hidden')){cue.setAttribute('aria-hidden','true');cue.tabIndex=-1;}}
      else if(cue.hasAttribute('aria-hidden')){cue.removeAttribute('aria-hidden');cue.removeAttribute('tabindex');}
    }
    if(galleryTrack&&gallery){
      const rect=galleryTrack.getBoundingClientRect();
      const sticky=galleryTrack.querySelector('.gallery-pin');
      const pinTop=Number.parseFloat(getComputedStyle(sticky).top)||0;
      const length=galleryTrack.offsetHeight-sticky.offsetHeight;
      if(rect.top>innerHeight || rect.bottom<0) manual=false;
      if(length>30 && rect.bottom>pinTop && !manual && !galleryTrack.contains(document.activeElement)){
        const v=clamp((pinTop-rect.top)/length);
        const i=Math.min(2,Math.floor(v*3.001));
        if(i!==lastTab){lastTab=i;gallery.dispatchEvent(new CustomEvent('gallery:scroll',{detail:i}));}
      }
    }
  }
  function queue(){if(enabled&&!raf)raf=requestAnimationFrame(draw);}
  function configure(){
    const next=!media.matches && !shortLandscape.matches;
    const before=track.getBoundingClientRect();
    const wasOn=enabled;
    enabled=next;
    root.classList.toggle('cinema-on', enabled);
    position=null; renderedP=-1; frameTime=0;
    observer?.disconnect();
    if(enabled){
      if(!introPlayed){introPlayed=true;root.classList.add('intro-start');}
      if('IntersectionObserver' in window){
        observer=new IntersectionObserver(entries=>entries.forEach(e=>{
          if(e.isIntersecting){e.target.classList.add('in-frame');observer.unobserve(e.target);}
        }),{threshold:.11});
        revealEls.forEach(n=>{if(!n.classList.contains('in-frame')){n.classList.add('reveal-target');observer.observe(n);}});
      }
      draw();
    }else{
      if(raf)cancelAnimationFrame(raf);
      raf=0;
      hero.removeAttribute('inert');statement.removeAttribute('inert');light.removeAttribute('inert');
      cue?.removeAttribute('aria-hidden');if(cue)cue.removeAttribute('tabindex');
      revealEls.forEach(n=>n.classList.remove('reveal-target'));
      if(wasOn && before.top<0 && before.bottom>innerHeight)window.scrollTo({top:Math.max(0,scrollY+before.top),behavior:'instant'});
    }
  }
  gallery?.addEventListener('gallery:manual',()=>{manual=true;lastTab=-1;});
  addEventListener('scroll',queue,{passive:true}); addEventListener('resize',queue,{passive:true});
  media.addEventListener?.('change',configure);
  shortLandscape.addEventListener?.('change',configure);
  configure();
})();
