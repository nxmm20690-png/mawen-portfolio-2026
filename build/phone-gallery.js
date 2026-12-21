// Content-addressed derivatives have immutable caching. Links always point to originals.
const hdGallery=/*HD_GALLERY*/{};
const hdURL=file=>'/assets/hd/'+file;
function phoneGallery(cards, details, signal) {
  const connection=navigator.connection;
  const constrained=connection?.saveData || /2g|3g/.test(connection?.effectiveType) ||
    connection?.downlink<1.5 || navigator.deviceMemory<=2;
  const limit=constrained ? 2 : 3;
  const nearby=new Set(), active=new Set(), failed=new Set(), timers=new Map();
  const images=[];
  function distance(img){
    const r=img.closest('.piece').getBoundingClientRect();
    return Math.max(0,r.top-innerHeight,-r.bottom);
  }
  // A fast scroll must not leave the visible row waiting behind distant files.
  function release(img){
    clearTimeout(timers.get(img));
    timers.delete(img);
    active.delete(img);
    img.onload=img.onerror=null;
    img.removeAttribute('src');
  }
  function pump(){
    if(signal.aborted || document.hidden || navigator.onLine===false || document.querySelector('.viewer[open]'))return;
    if(active.size>=limit){
      for(const img of active)if(!nearby.has(img) && distance(img)>innerHeight && !img.complete)release(img);
      if(active.size>=limit)return;
    }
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
    const url=img.dataset.preview || img.dataset.original;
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
      img.dataset.ready=img.dataset.preview?'hd':'original';
      if(img.dataset.motion && nearby.has(img))play(img);
      const card=img.closest('.piece');
      if(![...failed].some(pic=>card.contains(pic)))card.classList.remove('retry');
      pump();
    };
    img.onerror=()=>{
      if(signal.aborted)return;
      finish();
      if(attempt===1 && details && img.dataset.preview){
        // One unavailable strip must not leave a permanent gap in the design.
        const card=img.closest('.piece');
        const parts=[...card.querySelectorAll('img')];
        const first=parts[0];
        for(const part of parts){
          release(part);
          observer.unobserve(part);
          nearby.delete(part);
          failed.delete(part);
          if(part!==first)part.remove();
        }
        first.height=hdGallery[decodeURIComponent(new URL(card.href).pathname)].height;
        first.style.aspectRatio=first.width+'/'+first.height;
        delete first.dataset.preview;
        delete first.dataset.ready;
        first.dataset.tries=0;
        observer.observe(first);
        pump();
        return;
      }
      if(!attempt && img.dataset.preview && !details)delete img.dataset.preview;
      if(attempt<2){
        img.dataset.tries=attempt+1;
        timers.set(img,setTimeout(()=>{timers.delete(img);pump()},(attempt+1)*850));
      }else{
        failed.add(img);
        img.closest('.piece').classList.add('retry');
      }
      pump();
    };
    img.src=url+(attempt?'?retry='+attempt:'');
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
    if(!failed.has(img))return;
    card.classList.remove('retry');
    failed.delete(img);
    img.dataset.tries=0;
    pump();
  }
  function play(img){
    if(img.dataset.playing || !img.dataset.motion || !img.dataset.ready)return;
    img.dataset.playing='1';
    const motion=new Image();
    motion.fetchPriority='low';
    motion.onload=()=>{
      if(signal.aborted || !img.isConnected)return;
      img.src=motion.src;
      img.dataset.ready='animated';
    };
    motion.onerror=()=>{
      if(!signal.aborted && motion.src!==img.dataset.original)motion.src=img.dataset.original;
    };
    signal.addEventListener('abort',()=>{motion.onload=motion.onerror=null;motion.removeAttribute('src')},{once:true});
    motion.src=img.dataset.motion;
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      const img=target;
      if(isIntersecting){nearby.add(img);play(img)}
      else nearby.delete(img);
    }
    pump();
  },{rootMargin:(constrained?120:Math.round(innerHeight*.65))+'px 0px'});
  for(const card of cards){
    const old=card.querySelector('img');
    const item=hdGallery[decodeURIComponent(new URL(card.href).pathname)];
    const pieces=(item?.parts || [null]).map((file,index)=>{
      const w=item?.width || Number(old.getAttribute('width'));
      const h=item?Math.min(item.step,item.height-item.step*index):Number(old.getAttribute('height'));
      const img=new Image(w,h);
      img.alt=index?'':old.alt;
      img.draggable=false;
      img.decoding='async';
      img.dataset.original=card.href;
      if(file)img.dataset.preview=hdURL(file);
      if(item?.motion)img.dataset.motion=hdURL(item.motion);
      if(details)img.style.aspectRatio=w+'/'+h;
      images.push(img);
      return img;
    });
    old.parentElement.replaceWith(...pieces);
    pieces.forEach(img=>observer.observe(img));
    card.addEventListener('click',event=>{
      if(!card.classList.contains('retry'))return;
      event.preventDefault();
      event.stopImmediatePropagation();
      pieces.forEach(retry);
    },true);
  }
  let frame;
  function schedule(){
    if(!frame)frame=requestAnimationFrame(()=>{frame=0;pump()});
  }
  window.addEventListener('scroll',schedule,{passive:true,signal});
  window.addEventListener('online',()=>{
    images.forEach(retry);
    pump();
  },{signal});
  document.querySelector('.viewer').addEventListener('close',pump,{signal});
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
