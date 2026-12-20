// Bundled into the gallery by publish-portfolio.mjs. Each category owns its requests.
function phoneGallery(cards, details, signal) {
  const waiting = new Set(), pending = new Map(), blobs = new Set();
  const failures = new Set();
  const visible = new Set();
  function priority(img) {
    const r=img.getBoundingClientRect();
    return Math.max(0,r.top-innerHeight,-r.bottom)+(img.dataset.play ? 1200 : 0);
  }
  function pump(){
    if(signal.aborted) return;
    while(pending.size<4 && waiting.size){
      const img=[...waiting].sort((a,b)=>priority(a)-priority(b))[0];
      waiting.delete(img);
      if(visible.has(img)) download(img);
    }
  }
  async function download(img){
    const controller=new AbortController();
    pending.set(img,controller);
    const timeout=setTimeout(()=>controller.abort(),18000);
    try {
      const response=await fetch(img.dataset.play || img.dataset.thumb,{signal:controller.signal});
      if(!response.ok)throw Error(response.status);
      const blob=await response.blob();
      if(signal.aborted||!visible.has(img))return;
      const url=URL.createObjectURL(blob);
      blobs.add(url);
      const probe=new Image();
      probe.src=url;
      await probe.decode();
      if(signal.aborted||!visible.has(img))return;
      img.src=url;
      img.dataset.ready=img.dataset.play?'animated':'static';
      img.dataset.tries=0;
      failures.delete(img);
      const card=img.closest('.piece');
      if(![...failures].some(pic=>visible.has(pic)&&card.contains(pic)))card.classList.remove('retry');
      if(img.dataset.animation && !img.dataset.play){
        img.dataset.play=img.dataset.animation;
        waiting.add(img);
      }
    } catch {
      if(signal.aborted||!visible.has(img))return;
      if(controller.signal.aborted && !signal.aborted && controller.signal.reason==='offscreen'){waiting.add(img);return}
      failures.add(img);
      const tries=Number(img.dataset.tries||0)+1;
      img.dataset.tries=tries;
      if(tries<=2)setTimeout(()=>{
        if(!signal.aborted && failures.has(img) && visible.has(img))queue(img);
      },tries*900);
      else if(!img.dataset.ready)img.closest('.piece')?.classList.add('retry');
    } finally {
      clearTimeout(timeout);
      pending.delete(img);
      pump();
    }
  }
  function queue(img){
    if(!pending.has(img)) waiting.add(img);
    pump();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target:img,isIntersecting} of entries){
      if(isIntersecting){
        visible.add(img);
        if(!pending.has(img) && (!img.dataset.ready || img.dataset.play && img.dataset.ready!=='animated'))waiting.add(img);
      }else{
        visible.delete(img);
        waiting.delete(img);
        pending.get(img)?.abort('offscreen');
      }
    }
    pump();
  },{rootMargin:'240px 0px'});
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    for(const ctrl of pending.values())ctrl.abort();
    for(const url of blobs)URL.revokeObjectURL(url);
  });
  window.addEventListener('online',()=>{
    for(const img of failures) if(visible.has(img))queue(img);
  },{signal});
  for(const card of cards){
    const old=card.querySelector('img');
    const {preview,w,h}=old.dataset;
    card.dataset.width=old.getAttribute('width');
    card.dataset.height=old.getAttribute("height");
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
      if(card.hasAttribute('data-motion'))img.dataset.animation=preview+'-play.webp';
      images.push(img);
    }
    old.parentElement.replaceWith(...images);
    images.forEach(img=>observer.observe(img));
    card.addEventListener('click',e=>{
      if(!card.classList.contains('retry'))return;
      e.preventDefault();
      e.stopImmediatePropagation();
      card.classList.remove('retry');
      for(const img of images)if(visible.has(img)&&failures.has(img)){
        img.dataset.tries=0;
        queue(img);
      }
    },true);
  }
}

