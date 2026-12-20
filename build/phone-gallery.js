// Native images can paint as bytes arrive. Only schedule work near the screen.
function phoneGallery(cards, details, signal) {
  const connection=navigator.connection;
  const weak=connection?.saveData || /2g|3g/.test(connection?.effectiveType) ||
    connection?.downlink < 1.5 || navigator.deviceMemory <= 2;
  const limit=weak ? 3 : navigator.deviceMemory >= 6 ? 7 : 5;
  const near=new Set(), active=new Set(), failed=new Set();
  const timers=new Map();
  const later=(img,ms,fn)=>{
    clearTimeout(timers.get(img));
    timers.set(img,setTimeout(()=>{timers.delete(img);if(!signal.aborted)fn()},ms));
  };
  function priority(img) {
    const rect=img.getBoundingClientRect();
    return Math.max(0,rect.top-innerHeight,-rect.bottom);
  }
  function pump(){
    if(signal.aborted || active.size>=limit)return;
    const queue=[...near].filter(i=>!i.dataset.ready&&!active.has(i)&&!timers.has(i)&&!failed.has(i))
      .map(img=>[img,priority(img)]).sort((a,b)=>a[1]-b[1]);
    for(const [img,distance] of queue){
      if(active.size>=limit)break;
      start(img,distance);
    }
  }
  function start(img,distance){
    active.add(img);
    const attempt=Number(img.dataset.tries||0);
    img.fetchPriority=distance?'low':'high';
    img.loading='eager';
    const src=attempt>=2 ? img.dataset.fallback : img.dataset.thumb+(attempt?'?retry=1':'');
    const done=()=>{
      clearTimeout(timers.get(img));
      timers.delete(img);
      active.delete(img);
      img.onload=img.onerror=null;
    };
    img.onload=()=>{
      if(signal.aborted || !active.has(img))return;
      done();
      img.dataset.ready='static';
      pump();
      if(img.dataset.animation && near.has(img)) animate(img);
    };
    const error=()=>{
      if(signal.aborted || !active.has(img))return;
      done();
      img.dataset.tries=attempt+1;
      if(attempt<2)later(img,attempt?700:250,pump);
      else {
        failed.add(img);
        img.closest('.piece')?.classList.add('retry');
      }
      pump();
    };
    img.onerror=error;
    if(details && attempt>=2){
      const part=Number(img.dataset.slice)*768;
      const range=Number(img.dataset.total)-Number(img.getAttribute('height'));
      img.style.objectPosition='center '+(range?100*part/range:0)+'%';
    }
    img.src=src;
    later(img,attempt>=2?18000:weak?9000:6500,error);
  }
  // Keep the still visible while its animated counterpart is loading.
  const animations=new Map();
  function animate(img){
    if(animations.has(img)||img.dataset.ready!=='static'||signal.aborted)return;
    const motion=new Image();
    animations.set(img,motion);
    motion.fetchPriority='low';
    motion.onload=()=>{
      animations.delete(img);
      if(signal.aborted || !near.has(img))return;
      img.src=motion.src;
      img.dataset.ready='animated';
    };
    motion.onerror=()=>{
      animations.delete(img);
      if(!img.dataset.motionRetry){
        img.dataset.motionRetry='1';
        later(img,1200,()=>{if(near.has(img))animate(img)});
      }
    };
    motion.src=img.dataset.animation+(img.dataset.motionRetry?'?retry=1':'');
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target:img,isIntersecting} of entries){
      if(isIntersecting){
        near.add(img);
        if(img.dataset.animation && img.dataset.ready)animate(img);
      }else{
        near.delete(img);
        // Let in-flight thumbnails finish so a short reverse scroll is free.
        if(img.dataset.ready==='animated'){
          img.src=img.dataset.thumb;
          img.dataset.ready='static';
        }
      }
    }
    pump();
  },{rootMargin:Math.round(innerHeight*(weak ? .7 : 1.25))+'px 0px'});
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    for(const t of timers.values())clearTimeout(t);
    for(const img of [...active,...animations.values()]){
      img.onload=img.onerror=null;
      img.removeAttribute('src');
    }
  });
  function retry(card){
    for(const img of failed)if(card.contains(img)){
      failed.delete(img);
      img.dataset.tries=0;
    }
    card.classList.remove('retry');
    pump();
  }
  window.addEventListener('online',()=>cards.filter(c=>c.classList.contains('retry')).forEach(retry),{signal});
  for(const card of cards){
    const old=card.querySelector('img');
    const {preview,w,h}=old.dataset;
    card.dataset.width=old.getAttribute('width');
    card.dataset.height=old.getAttribute('height');
    const count=details?Math.ceil(h/768):1;
    const images=[];
    for(let j=0;j<count;j++){
      const img=new Image();
      img.width=Number(w);
      img.height=details?Math.min(h-768*j,768):Number(h);
      img.style.aspectRatio=img.width+' / '+img.height;
      img.alt=j?'':old.alt;
      img.draggable=false;
      img.decoding='async';
      img.dataset.thumb=preview+(details?'-'+j:'')+'.webp';
      img.dataset.fallback=card.href;
      if(details){
        // Show the matching vertical slice if the original is used as fallback.
        img.dataset.slice=j;
        img.dataset.total=h;
      }
      if(card.hasAttribute('data-motion'))img.dataset.animation=preview+'-play.webp';
      images.push(img);
    }
    old.parentElement.replaceWith(...images);
    images.forEach(img=>observer.observe(img));
    card.addEventListener('click',e=>{
      if(!card.classList.contains('retry'))return;
      e.preventDefault();
      e.stopImmediatePropagation();
      retry(card);
    },true);
  }
  // Warm only the first static thumbnails of neighbouring categories, once idle.
  if(!weak){
    const warm=()=>{
      if(signal.aborted || document.hidden || active.size || connection?.saveData)return;
      for(const [key,page] of Object.entries(phonePages)){
        if(location.pathname.replace(/\.html$/,'').endsWith('/'+key))continue;
        const random=key==='operations'||key==='rendering';
        const src=page.first ||= page.thumbs[random?Math.floor(Math.random()*page.thumbs.length):0];
        if(!src || phoneWarm.has(src))continue;
        const img=new Image();
        img.fetchPriority='low';
        phoneWarm.set(src,img);
        img.onerror=()=>phoneWarm.delete(src);
        img.src=src;
      }
    };
    const id=setTimeout(warm,2400);
    signal.addEventListener('abort',()=>clearTimeout(id));
  }
}
const phoneWarm=new Map();
