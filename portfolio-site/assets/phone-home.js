(() => {
  // Some mobile media loaders reject a full HTTP 200 response to a range
  // request. Retry the same small film as a local blob only after an error.
  let objectURL, retrying = false;
  async function recoverFilm(video) {
    if (!(video instanceof HTMLVideoElement) || !video.error || retrying || objectURL ||
        !video.matches('.hero-media video') || ![2,4].includes(video.error.code)) return;
    const source = video.src;
    if (source !== location.origin + '/hero-bg-mobile-720.mp4') return;
    retrying = true;
    try {
      const response = await fetch(source);
      if (!response.ok) return;
      const blob = await response.blob();
      if (!video.isConnected || video.src !== source || !video.error) return;
      objectURL = URL.createObjectURL(blob);
      video.src = objectURL;
      video.muted = true;
      video.playsInline = true;
      await video.play();
    } catch {
      // Existing touch handlers can resume autoplay when a gesture is required.
    } finally {
      retrying = false;
    }
  }
  document.addEventListener('error', e => recoverFilm(e.target), true);
  recoverFilm(document.querySelector('.hero-media video'));
  window.addEventListener('pagehide', e => {
    if (!e.persisted && objectURL) URL.revokeObjectURL(objectURL);
  });
  const bundle = document.currentScript.src;
  const previews = /*THUMBS*/{};
  const failed = new Set();
  const watched = new WeakMap();
  const nearby = new Set();
  function holdIfPending() {
    const track=document.querySelector('.gallery-track');
    if (!track) return;
    const pending=[...nearby].some(img=>img.isConnected && !failed.has(img) &&
      (!img.complete || img.naturalWidth<=1));
    if (pending) track.dataset.waitPhoto='1';
    else delete track.dataset.waitPhoto;
  }
  function loadPreview(img) {
    const src = previews[decodeURIComponent(img.getAttribute('src'))];
    const source = img.parentElement?.querySelector('source');
    if (!src || !source || (watched.get(img)===src && source.srcset.split('?')[0]===src)) return;
    watched.set(img,src);
    img.loading='eager';
    failed.delete(img);
    const ready = () => {
      if (img.naturalWidth > 1) failed.delete(img);
      holdIfPending();
    };
    img.onload = ready;
    let attempts = 0;
    img.onerror = () => {
      if (source.srcset.split('?')[0] !== src) return;
      failed.add(img);
      holdIfPending();
      if (++attempts <= 2) setTimeout(() => {
        if (img.isConnected && failed.has(img) && source.srcset.split('?')[0] === src) source.srcset = src+'?retry='+attempts;
      }, attempts * 1100);
      else source.removeAttribute('srcset'); // fall back to original
    };
    if(source.srcset!==src)source.srcset=src;
    else if(img.complete && img.naturalWidth===0)img.onerror();
  }
  window.addEventListener('online', () => {
    for (const img of failed) if (img.isConnected) {
      watched.delete(img);
      loadPreview(img);
    }
  });
  function startImages() {
    let warmed=false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          nearby.delete(entry.target);
          continue;
        }
        const img=entry.target;
        loadPreview(img);
        const poster=img.closest('.work-card');
        if (poster) {
          nearby.add(img);
          // The shell clips the track. Warm its neighbours before they enter the clip.
          for (const side of ['previousElementSibling','nextElementSibling']) {
            let adjacent=poster;
            for(let i=0;i<(navigator.connection?.saveData?1:2);i++){
              adjacent=adjacent[side] || (side==='nextElementSibling'?poster.parentElement.firstElementChild:poster.parentElement.lastElementChild);
              if (!adjacent?.matches('.work-card'))break;
              loadPreview(adjacent.querySelector('img'));
            }
          }
        }
        if(!warmed && img.closest('.personal-work-cover') && !navigator.connection?.saveData){
          warmed=true;
          for(const file of ['gallery.css','gallery.js']){
            const link=document.createElement('link');
            link.rel='prefetch';
            link.href=new URL(file,bundle);
            document.head.append(link);
          }
        }
      }
      holdIfPending();
    }, {rootMargin:'650px 0px'});
    function watch(img) {
      observer.unobserve(img);
      observer.observe(img);
    }
    document.querySelectorAll('picture img').forEach(watch);
    // A stalled request must not disable manual swiping or pause autoplay indefinitely.
    const track = document.querySelector('.gallery-track');
    if(track){
      const timer=setInterval(()=>{
        if(!track.isConnected){clearInterval(timer);return}
        if(!track.dataset.waitPhoto)return;
        for(const img of nearby)if(!img.complete && img.isConnected) {
          if(!img.dataset.since)img.dataset.since=performance.now();
          else if(performance.now()-Number(img.dataset.since)>7000)img.onerror?.();
        }
      },1500);
    }
    // React can replace the exported nodes when it hydrates the shuffled carousel.
    new MutationObserver(records=>{
      for(const change of records){
        if(change.type==='attributes' && change.target.matches('picture img'))watch(change.target);
        for(const node of change.addedNodes){
          if(node.nodeType!==1)continue;
          if(node.matches('picture img'))watch(node);
          node.querySelectorAll('picture img').forEach(watch);
        }
      }
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',startImages);
  else startImages();
  const nav = performance.getEntriesByType('navigation')[0]?.type;
  const reload = nav === 'reload';
  const key = 'mawen-return';
  function restore(event) {
    if (reload && !event.persisted) {
      const top=()=>scrollTo({top:0,behavior:'instant'});
      top();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        top();
        history.scrollRestoration='auto';
      }));
      return;
    }
    if (!event.persisted && nav !== 'back_forward' && location.hash !== '#works') return;
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
    } catch {}
    if (!saved || saved.home !== location.pathname + location.search) return;
    const item = [...document.querySelectorAll('.personal-work-card')].find(a=>a.pathname===saved.path);
    const position = () => {
      const y = item ? item.getBoundingClientRect().top + scrollY - saved.offset : saved.y;
      scrollTo({top:y,behavior:'instant'});
    };
    if (!event.persisted || Math.abs(scrollY-saved.y)>3) position();
  }
  if(document.readyState==='complete') restore({persisted:false});
  window.addEventListener('pageshow',restore);
  document.addEventListener('click',event=>{
    const link=event.target.closest('a.personal-work-card');
    if(!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (document.querySelector('.personal-work-card[aria-busy]')) return;
    try {
      sessionStorage.setItem(key,JSON.stringify({
        home:location.pathname+location.search, path:link.pathname,
        y:scrollY, offset:link.getBoundingClientRect().top
      }));
    } catch {}
    link.setAttribute('aria-busy','true');
    const reset = () => link.removeAttribute('aria-busy');
    window.addEventListener('pageshow',reset,{once:true});
    setTimeout(reset,4000);
    location.assign(link.href.replace(/\.html$/, ''));
  },true);
  function initCards(){
    const cards = [...document.querySelectorAll('.strength-card')];
    function set(card, open) {
      card.setAttribute('aria-expanded',String(open));
      card.querySelector('.strength-details').setAttribute('aria-hidden',String(!open));
    }
    cards.forEach(card=>{
      set(card,false);
      card.setAttribute('role','button');
      card.addEventListener('click',()=>{
        const expand = card.getAttribute('aria-expanded')!=='true';
        const before=card.getBoundingClientRect().top;
        cards.forEach(c=>set(c,c===card && expand));
        if(expand && before<170) card.scrollIntoView({block:'nearest'});
      });
      card.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click()}
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initCards);
  else initCards();
})();
