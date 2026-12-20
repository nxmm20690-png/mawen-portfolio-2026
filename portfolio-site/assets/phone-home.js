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
    try {
      sessionStorage.setItem(key,JSON.stringify({
        home:location.pathname+location.search, path:link.pathname,
        y:scrollY, offset:link.getBoundingClientRect().top
      }));
    } catch {}
    location.assign(link.href);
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
