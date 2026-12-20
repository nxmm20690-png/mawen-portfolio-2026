// Keep exactly one native image per piece, including long strips and animated originals.
function phoneGallery(cards, details, signal) {
  const connection=navigator.connection;
  const constrained=connection?.saveData || /2g|3g/.test(connection?.effectiveType) ||
    connection?.downlink<1.5 || navigator.deviceMemory<=2;
  const limit=constrained || details ? 2 : 3;
  const nearby=new Set(), active=new Set(), failed=new Set(), timers=new Map();
  const images=[];
  function distance(img){
    const r=img.closest('.piece').getBoundingClientRect();
    return Math.max(0,r.top-innerHeight,-r.bottom);
  }
  function pump(){
    if(signal.aborted || active.size>=limit || document.hidden)return;
    const queue=[...nearby].filter(img=>!img.dataset.ready && !active.has(img) &&
      !timers.has(img) && !failed.has(img)).map(img=>[img,distance(img)]).sort((a,b)=>a[1]-b[1]);
    for(const [img,gap] of queue){
      if(active.size>=limit || gap && active.size)break;
      start(img,gap);
    }
  }
  function start(img,gap){
    active.add(img);
    const attempt=Number(img.dataset.tries||0);
    img.fetchPriority=gap?'low':'high';
    const finish=()=>{
      clearTimeout(timers.get(img));
      timers.delete(img);
      active.delete(img);
      img.onload=img.onerror=null;
    };
    img.onload=()=>{
      if(signal.aborted)return;
      finish();
      failed.delete(img);
      img.dataset.ready='original';
      img.closest('.piece').classList.remove('retry');
      pump();
    };
    img.onerror=()=>{
      if(signal.aborted)return;
      finish();
      if(attempt<2){
        img.dataset.tries=attempt+1;
        timers.set(img,setTimeout(()=>{timers.delete(img);pump()},(attempt+1)*850));
      }else{
        failed.add(img);
        img.closest('.piece').classList.add('retry');
      }
      pump();
    };
    img.src=img.dataset.original+(attempt?'?retry='+attempt:'');
    // Do not repeatedly restart a large download on slow connections.
    timers.set(img,setTimeout(()=>{
      timers.delete(img);
      active.delete(img);
      if(!img.complete){failed.add(img);img.closest('.piece').classList.add('retry')}
      pump();
    },30000));
  }
  function retry(img){
    const card=img.closest('.piece');
    if(!card.classList.contains('retry'))return;
    card.classList.remove('retry');
    failed.delete(img);
    img.dataset.tries=1;
    pump();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      const img=target.querySelector('img');
      if(isIntersecting)nearby.add(img);
      else nearby.delete(img);
    }
    pump();
  },{rootMargin:(constrained?120:Math.round(innerHeight*.65))+'px 0px'});
  for(const card of cards){
    const old=card.querySelector('img');
    const img=new Image(Number(old.getAttribute('width')),Number(old.getAttribute('height')));
    img.alt=old.alt;
    img.draggable=false;
    img.decoding='async';
    img.loading='eager';
    img.dataset.original=card.href;
    old.parentElement.replaceWith(img);
    images.push(img);
    observer.observe(card);
    card.addEventListener('click',event=>{
      if(!card.classList.contains('retry'))return;
      event.preventDefault();
      event.stopImmediatePropagation();
      retry(img);
    },true);
  }
  let frame;
  function schedule(){
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;pump()});
  }
  window.addEventListener('scroll',schedule,{passive:true,signal});
  window.addEventListener('online',()=>images.forEach(retry),{signal});
  document.addEventListener('visibilitychange',pump,{signal});
  window.addEventListener('pageshow',pump,{signal});
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    cancelAnimationFrame(frame);
    for(const t of timers.values())clearTimeout(t);
    for(const img of images){
      img.onload=img.onerror=null;
      if(!img.complete)img.removeAttribute('src');
    }
  });
}
