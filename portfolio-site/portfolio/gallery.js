const phonePages=/*PHONE_PAGES*/null;
function mountGallery(){
  const lifetime=new AbortController();
  const {signal}=lifetime;
  const cards = [...document.querySelectorAll('.piece')];
  const grid = document.querySelector('.grid');
  const order = document.body.dataset.shuffle;
  if (order) {
    function shuffle(items) {
      for (let end = items.length - 1; end > 0; end--) {
        const pick = Math.floor(Math.random() * (end + 1));
        [items[end], items[pick]] = [items[pick], items[end]];
      }
      return items;
    }
    if (order === 'rendering') {
      const animated = card => card.hasAttribute('data-motion');
      const motion = shuffle(cards.filter(animated));
      const still = shuffle(cards.filter(card => !animated(card)));
      const gaps = motion.length + 1;
      const counts = shuffle(Array.from({length: gaps}, (_, position) =>
        Math.floor(still.length / gaps) + Number(position < still.length % gaps)));
      cards.length = 0;
      for (const count of counts) {
        cards.push(...still.splice(0, count));
        if (motion.length) cards.push(motion.pop());
      }
    } else {
      for (let attempt = 0; attempt < 40; attempt++) {
        shuffle(cards);
        if (cards.every((card, position) => !cards.slice(Math.max(0, position - 4), position)
          .some(previous => previous.dataset.art === card.dataset.art))) break;
      }
    }
    if(phonePages && matchMedia('(pointer:coarse) and (max-width:767px), (pointer:coarse) and (max-height:520px) and (max-width:960px)').matches){
      // Keep random ordering and the existing spacing between animated pieces.
      const first=cards.filter(card=>!card.hasAttribute('data-motion')).slice(0,12)
        .sort((a,b)=>Number(a.querySelector('img').dataset.bytes)-Number(b.querySelector('img').dataset.bytes)).slice(0,3);
      for(const [pos,card] of first.entries()){
        const n=cards.indexOf(card);
        [cards[pos],cards[n]]=[cards[n],cards[pos]];
        if(order==='operations' && cards.some((item,i)=>cards.slice(Math.max(0,i-4),i)
          .some(other=>other.dataset.art===item.dataset.art))) [cards[pos],cards[n]]=[cards[n],cards[pos]];
      }
    }
    cards.forEach((card, position) => {
      const pic = card.querySelector('img');
      pic.loading = position < (order === 'operations' ? 7 : 4) ? 'eager' : 'lazy';
      pic.alt = pic.alt.replace(/\d+$/, String(position + 1).padStart(2, '0'));
      card.setAttribute('aria-label', '放大查看' + pic.alt);
    });
    grid.append(...cards);
  }
  const details = document.body.classList.contains('details');
  const toTop = document.querySelector('.back-to-top');
  const root = document.documentElement;
  const viewer = document.querySelector('.viewer');
  const stage = viewer.querySelector('.stage');
  const image = stage.querySelector('img');
  const announcement = viewer.querySelector('[aria-live]');
  const close = viewer.querySelector('.close');
  const follow = document.querySelector('.pointer');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
  const phone = matchMedia('(pointer:coarse) and (max-width:767px), (pointer:coarse) and (max-height:520px) and (max-width:960px)');
  const mobile=phone.matches && phonePages;
  if(mobile) {
    phoneGallery(cards,details,signal);
    let saved;
    try { saved=JSON.parse(sessionStorage.getItem('mawen-return')); } catch {}
    const ref=document.referrer?new URL(document.referrer):null;
    const route=path=>path?.replace(/\.html$/,'');
    const fromHome=history.state?.mawenHome ||
      (saved && ref?.origin===location.origin && route(saved.path)===route(location.pathname)
        && ref.pathname===saved.home.split('?')[0]);
    if(fromHome) history.replaceState({...history.state,mawenHome:true},'');
    document.querySelector('nav').addEventListener('click',e=>{
      const a=e.target.closest('a');
      if(!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)return;
      if(a.classList.contains('home')){
        if(fromHome){e.preventDefault();history.back()}
        return;
      }
      const target=route(a.pathname);
      const name=target.split('/').pop();
      const page=phonePages[name];
      if(!page)return;
      e.preventDefault();
      if(target===route(location.pathname))return;
      lifetime.abort();
      history.replaceState(history.state,'',target);
      document.title=page.title;
      document.body.className=page.cls;
      if(['rendering','operations'].includes(name)) document.body.dataset.shuffle=name;
      else delete document.body.dataset.shuffle;
      document.body.innerHTML=page.content;
      window.scrollTo({top:0,behavior:'instant'});
      mountGallery();
    });
  }
  const ease = 'cubic-bezier(.22,1,.36,1)';
  let index = 0;
  let opener;
  let swipe = null;
  let wheelSum = 0;
  let lastWheel = -Infinity;
  let wheelFired = false;
  let topFrame = 0;

  // Place each piece in the shortest column. Dimensions in the markup reserve
  // its full height before loading, keeping GIFs and reading order intact.
  if (document.body.classList.contains('masonry')) {
    let cachedWidth = 0;
    let cachedColumns = 0;
    let cachedGap = 0;
    function layout() {
      const style = getComputedStyle(grid);
      const count = Number(style.getPropertyValue('--columns'));
      const gap = parseFloat(style.columnGap);
      const width = grid.getBoundingClientRect().width;
      if (!width || !count || !Number.isFinite(gap)) return;
      if (cachedWidth === width && cachedColumns === count && cachedGap === gap) return;
      cachedWidth = width;
      cachedColumns = count;
      cachedGap = gap;
      const colWidth = (width - (count - 1) * gap) / count;
      const heights = Array(count).fill(0);
      grid.classList.add('packed');
      for (const card of cards) {
        const pic = card.querySelector('img');
        const ratio = pic.naturalWidth ? pic.naturalHeight / pic.naturalWidth
          : Number(pic.getAttribute('height')) / Number(pic.getAttribute('width'));
        const col = heights.indexOf(Math.min(...heights));
        card.style.width = colWidth + 'px';
        card.style.top = heights[col] + 'px';
        card.style.left = col * (colWidth + gap) + 'px';
        heights[col] += colWidth * ratio + gap;
      }
      grid.style.height = Math.max(...heights) - gap + 'px';
    }
    grid.addEventListener('load', event => {
      const pic = event.target;
      if (pic.tagName !== 'IMG') return;
      if (!mobile && pic.naturalWidth * pic.getAttribute('height') !== pic.naturalHeight * pic.getAttribute('width')) {
        cachedWidth = 0;
        layout();
      }
    }, true);
    layout();
    if ('ResizeObserver' in window) {
      const resize=new ResizeObserver(layout);
      resize.observe(grid);
      signal.addEventListener('abort',()=>resize.disconnect());
    }
    window.addEventListener('resize',layout,{passive:true,signal});
  }

  function cancelTop() {
    cancelAnimationFrame(topFrame);
    topFrame = 0;
  }
  function goToTop() {
    cancelTop();
    const y = window.scrollY;
    if (reduced.matches) { window.scrollTo(0,0); return; }
    const start = performance.now();
    function frame(now) {
      const t = Math.max(0,Math.min(1,(now-start)/900));
      const progress = t < .5 ? 4*t*t*t : 1 - (-2*t+2)**3/2;
      window.scrollTo(0, y*(1-progress));
      topFrame = t < 1 ? requestAnimationFrame(frame) : 0;
    }
    topFrame = requestAnimationFrame(frame);
  }
  toTop.addEventListener('click',goToTop);
  for (const type of ['wheel','pointerdown','touchstart','keydown']) {
    window.addEventListener(type, cancelTop,{passive:true,signal});
  }
  scrolled();
  window.addEventListener('scroll', scrolled, {passive:true,signal});

  // The static links stay usable while the page is loading and without JavaScript.
  if (!cards.length || !viewer.showModal) return;
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal.unobserve(entry.target);
        entry.target.animate([
          {opacity:.45, transform:'translateY(22px) scale(.988)', filter:'blur(9px)'},
          {opacity:1, transform:'none', filter:'blur(0px)'}
        ], {duration:540, delay:Math.min(delay,160), easing:ease, fill:'backwards'});
        delay += 53;
      }
    }, {rootMargin:'0px 0px 40px'});
    for (const card of cards) reveal.observe(card);
    signal.addEventListener('abort',()=>reveal.disconnect());
  }

  function stopFollow() {
    root.classList.remove('use-pointer');
    follow.classList.remove('on');
  }
  function point(event) {
    if (event.pointerType !== 'mouse' || !finePointer.matches || reduced.matches || viewer.open) return;
    follow.style.setProperty('--x', event.clientX + 'px');
    follow.style.setProperty('--y', event.clientY + 'px');
    follow.classList.add('on');
    root.classList.add('use-pointer');
  }
  function scrolled() {
    root.classList.toggle('is-scrolled', scrollY > 24);
    toTop.hidden = scrollY <= 96;
    stopFollow();
  }
  window.addEventListener('blur', stopFollow,{signal});
  signal.addEventListener('abort',cancelTop);

  let viewerRetry, pendingOriginal, paintStrip;
  function cancelOriginal(){
    clearTimeout(viewerRetry);
    if(pendingOriginal){
      pendingOriginal.onload=pendingOriginal.onerror=null;
      pendingOriginal.removeAttribute('src');
      pendingOriginal=null;
    }
    if(paintStrip)stage.removeEventListener('scroll',paintStrip);
    paintStrip=null;
    image.style.background='';
  }
  signal.addEventListener('abort',cancelOriginal);
  function display(next, direction) {
    if(phone.matches) resetZoom();
    index = (next + cards.length) % cards.length;
    const card = cards[index];
    const preview = card.querySelector('img');
    image.alt = preview.alt;
    if (details) {
      image.width = preview.naturalWidth || Number(preview.getAttribute('width'));
      image.height = preview.naturalHeight || Number(preview.getAttribute('height'));
    }
    if (mobile) {
      cancelOriginal();
      image.onload=image.onerror=null;
      const meta=hdGallery[decodeURIComponent(new URL(card.href).pathname)];
      if(details && meta && preview.dataset.preview){
        image.width=meta.width;
        image.height=meta.height;
        // Show the current strip immediately without requesting the other slices.
        const strip=card.querySelector('.detail-strip');
        paintStrip=()=>{
          const ratio=strip.scrollHeight/Math.max(1,image.offsetHeight);
          const offset=stage.scrollTop*ratio;
          const layers=[];
          for(const part of strip.querySelectorAll('img')){
            if(!part.dataset.ready && (part.offsetTop+part.offsetHeight<offset || part.offsetTop>offset+stage.clientHeight*ratio*1.5))continue;
            const y=100*part.offsetTop/Math.max(1,strip.scrollHeight-part.offsetHeight);
            layers.push('url("'+part.dataset.preview+'") 0 '+y+'% / 100% auto no-repeat');
          }
          image.style.background=layers.join(',');
        };
        stage.addEventListener('scroll',paintStrip,{passive:true});
        image.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+meta.width+'" height="'+meta.height+'"/>');
      } else image.src=preview.currentSrc || preview.dataset.preview || card.href;
      const full=pendingOriginal=new Image();
      full.fetchPriority='high';
      let retries=0;
      full.onload=()=>{
        if(full!==pendingOriginal || !viewer.open)return;
        image.onload=()=>{
          if(paintStrip)stage.removeEventListener('scroll',paintStrip);
          image.style.background='';
          image.onload=null;
        };
        image.src=full.src;
      };
      full.onerror=()=>{
        if(++retries<=2)viewerRetry=setTimeout(()=>{
          if(viewer.open && pendingOriginal===full)full.src=card.href+'?retry='+retries;
        },850*retries);
        else announcement.textContent='原图加载失败，请重新打开作品重试';
      };
      full.src=card.href;
    } else image.src=card.href;
    if (details) {
      const strip = card.querySelector('.detail-strip');
      // Keep the top visible line of the clicked thumbnail in view on enlargement.
      const fraction = direction ? 0 : strip.scrollTop / Math.max(1,strip.scrollHeight);
      const restore = () => { stage.scrollTop = fraction * image.offsetHeight; paintStrip?.(); };
      restore();
      image.onload = mobile ? () => {restore();image.onload=null} : restore;
    }
    announcement.textContent = image.alt + '，共 ' + cards.length + ' 张';
    image.getAnimations().forEach(a => a.cancel());
    if (!reduced.matches) {
      const from = direction ? 'translateX(' + (direction*30) + 'px)' : 'scale(.955)';
      image.animate([{opacity:.28, transform:from}, {opacity:1, transform:'none'}], {duration:280, easing:ease});
    }
    if(mobile)return;
    for (const offset of [-1,1]) {
      const neighbor = cards[(index+offset+cards.length) % cards.length].querySelector('img');
      neighbor.loading = 'eager';
    }
  }

  function openAt(i) {
    opener = cards[i];
    stopFollow();
    wheelSum = 0;
    wheelFired = false;
    lastWheel = -Infinity;
    viewer.showModal();
    display(i, 0);
  }
  function step(direction) { display(index + direction, direction); }

  cards.forEach((card, i) => {
    const strip = card.querySelector('.detail-strip');
    strip?.addEventListener('scroll',stopFollow,{passive:true});
    card.addEventListener('pointerenter',point);
    card.addEventListener('pointermove',point);
    card.addEventListener('pointerleave',stopFollow);
    card.addEventListener('click',e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      openAt(i);
    });
    card.addEventListener('keydown', e => {
      if (strip && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const end = strip.scrollHeight - strip.clientHeight;
        if ((dir > 0 && strip.scrollTop < end-1) || (dir < 0 && strip.scrollTop > 1)) {
          e.preventDefault();
          strip.scrollBy({top:dir*strip.clientHeight*.33, behavior:reduced.matches?'instant':'smooth'});
        }
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        openAt(i);
      }
    });
  });

  viewer.querySelector('.prev').addEventListener('click',()=>step(-1));
  viewer.querySelector('.next').addEventListener('click',()=>step(1));
  close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click', e => {
    if (!phone.matches && (e.target === viewer || e.target === stage)) viewer.close();
  });
  viewer.addEventListener('keydown',e => {
    if (details && ['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)) {
      e.preventDefault();
      const by = {ArrowDown:70,ArrowUp:-70,PageDown:stage.clientHeight*.85,PageUp:-stage.clientHeight*.85,Home:-stage.scrollHeight,End:stage.scrollHeight};
      stage.scrollBy({top:by[e.key], behavior:reduced.matches?'instant':'smooth'});
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
    }
    // Escape is handled by the native modal dialog.
  });
  viewer.addEventListener('close', () => {
    if(phone.matches) resetZoom();
    swipe = null;
    cancelOriginal();
    image.onerror = image.onload = null;
    image.removeAttribute('src');
    opener?.focus({preventScroll:true});
  });

  // One step per wheel gesture, including the trailing trackpad inertia.
  viewer.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) return;
    if (details && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
      if (!stage.contains(e.target)) {
        e.preventDefault();
        stage.scrollTop += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1);
      }
      return;
    }
    e.preventDefault();
    const now = performance.now();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
    if (!delta) return;
    if (now-lastWheel > 155 || Math.sign(wheelSum)!==Math.sign(delta)) {
      wheelSum = 0;
      wheelFired = false;
    }
    lastWheel = now;
    wheelSum += delta;
    if (!wheelFired && Math.abs(wheelSum)>=34) {
      wheelFired = true;
      step(Math.sign(wheelSum));
    }
  }, {passive:false});

  let scale=1, tx=0, ty=0, lastTap=null, gesture=null;
  function resetZoom(){
    gesture=lastTap=null;
    scale=1;tx=ty=0;
    stage.classList.remove('zoomed');
    image.style.removeProperty('transform');
  }
  function center(touches){
    const a=touches[0],b=touches[1]||a;
    return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
      distance:Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)};
  }
  function transform(point,origin,zoom){
    image.getAnimations().forEach(a=>a.cancel());
    const bounds=stage.getBoundingClientRect(),r=image.getBoundingClientRect();
    const next=Math.min(4,Math.max(1,zoom));
    function axis(value,start,end,offset,span,length){
      const extent=length*next/scale;
      const desired=end-(start-offset)*next/scale;
      const placed=extent<span ? (span-extent)/2 : Math.max(span-extent,Math.min(0,desired));
      return value+placed-offset;
    }
    tx=axis(tx,origin.x-bounds.left,point.x-bounds.left,r.left-bounds.left,stage.clientWidth,r.width);
    ty=axis(ty,origin.y-bounds.top,point.y-bounds.top,r.top-bounds.top,stage.clientHeight,r.height);
    scale=next;
    stage.classList.toggle('zoomed',scale>1);
    image.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';
  }
  function unzoom(){
    const top=details ? (stage.scrollTop-ty)/scale : 0;
    resetZoom();
    if(details) stage.scrollTop=top;
  }
  function startTouch(e){
    const point=center(e.touches);
    gesture={start:point,prev:point,time:performance.now(),multi:e.touches.length>1,
      moved:false,pan:scale>1,photo:e.target===image};
    if(gesture.multi){lastTap=null;if(e.cancelable)e.preventDefault()}
  }
  stage.addEventListener('touchmove',e=>{
    if(!phone.matches||!gesture)return;
    const p=center(e.touches),g=gesture;
    if(Math.hypot(p.x-g.start.x,p.y-g.start.y)>9)g.moved=true;
    if(g.multi || g.pan){
      if(e.cancelable)e.preventDefault();
      if(e.touches.length===2 && g.prev.distance>0)transform(p,g.prev,scale*p.distance/g.prev.distance);
      else if(e.touches.length===1 && scale>1)transform(p,g.prev,scale);
    }
    g.prev=p;
  },{passive:false});
  function endTouch(e){
    const g=gesture;
    if(!g)return;
    if(e.touches.length){g.prev=center(e.touches);g.multi=true;return}
    gesture=null;
    const p=center(e.changedTouches),now=performance.now();
    const dx=p.x-g.start.x,dy=p.y-g.start.y;
    if(g.multi){if(scale<=1.02)unzoom();return}
    if(g.moved || Math.hypot(dx,dy)>9){
      lastTap=null;
      if(!g.pan && Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);
      return;
    }
    if(!g.photo || now-g.time>300){lastTap=null;return}
    if(e.cancelable)e.preventDefault();
    if(lastTap && now-lastTap.time<330 && Math.hypot(lastTap.x-p.x,lastTap.y-p.y)<32){
      lastTap=null;
      if(scale>1)unzoom();else transform(p,p,2);
    } else lastTap={...p,time:now};
  }
  stage.addEventListener('touchstart',e=>{
    if(phone.matches){startTouch(e);return}
    swipe = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:!phone.matches});
  stage.addEventListener('touchend', e=>{
    if(phone.matches){endTouch(e);return}
    if (!swipe || e.touches.length) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - swipe.clientX;
    const dy = end.clientY - swipe.clientY;
    swipe = null;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) step(dx<0?1:-1);
  }, {passive:!phone.matches});
  stage.addEventListener('touchcancel',()=>{ swipe=gesture=lastTap=null; });
}
mountGallery();
