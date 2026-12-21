// Add responsive sources to both the exported HTML and its React hydration code.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const media='(pointer:coarse) and (max-width:767px), (pointer:coarse) and (max-height:520px) and (max-width:960px)';
const blank='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const names=['operations','details','rendering','graphic'];
export function mobileSite(read,base) {
  // Mobile holds offscreen downloads with an inline transparent pixel only.
  const hd=JSON.parse(readFileSync(new URL('./hd-previews.json',import.meta.url),'utf8'));
  const homePreviews={};
  for(const [path,item] of Object.entries(hd)){
    const original=read(path.slice(1));
    if(createHash('sha256').update(original).digest('hex')!==item.source)throw Error('Regenerate HD previews for '+path);
    delete item.source;
    const bytes=read('assets/hd/'+item.parts[0]).length;
    if(item.parts.length===1 && !item.motion && original.length<=bytes){delete hd[path];continue}
    if(!path.startsWith('/portfolio/media/') || path.includes('/kv68/'))homePreviews[path]='/assets/hd/'+item.parts[0];
  }
  const qr='data:image/jpeg;base64,'+read('mawen-wechat.jpg').toString('base64');
  const sizes={};
  const rescue=`<script>
    if(matchMedia(${JSON.stringify(media)}).matches){
      // If the gallery bundle stalls, release the original images natively.
      function fallback(){
        document.querySelectorAll('.piece picture').forEach(function(pic){
          pic.querySelector('img').loading='lazy';
          pic.querySelector('source')?.remove();
        });
      }
      document.querySelector('script[src$="/gallery.js"]')?.addEventListener('error',fallback);
      setTimeout(fallback,3500);
    }
  </script>`;
  const pages={};
  for(const name of names){
    const html=read('portfolio/'+name+'.html').toString();
    const body=html.match(/<body class="([^"]+)"[^>]*>([\s\S]*?)<\/body>/);
    const content=body[2].replace(/<img src="(media\/[^"]+)"([^>]+)>/g,(_,src,attrs)=>{
      const path='/portfolio/'+decodeURIComponent(src);
      const bytes=read(hd[path]?'assets/hd/'+hd[path].parts[0]:path.slice(1)).length;
      if(name==='operations')sizes[path]=bytes;
      return '<picture style="display:contents"><source media="'+media+'" srcset="'+blank+'"><img data-bytes="'+bytes+'" src="'+src+'"'+attrs+'></picture>';
    });
    pages[name]={content,cls:body[1],title:html.match(/<title>(.*?)<\/title>/)[1]};
  }
  function home(html){
    // The contact code must work even if all subsequent requests stall.
    const phone=read('assets/phone-home.js').toString().replace('/*HD_HOME*/{}',()=>JSON.stringify(homePreviews)).replace('document.currentScript.src', 'new URL('+JSON.stringify(base)+',location.href)');
    return html.replace(/const s=document.createElement\('script'\);s.src='[^']+phone-home.js';s.async=false;document.head.append\(s\)/,()=>phone)
      .replace('<link rel="preload" as="image" href="/mawen-wechat.jpg"/>','')
      .replace('src="/mawen-wechat.jpg"', 'src="'+qr+'"')
      .replace(/<link rel="preload" as="image" href="\/(?:mawen-portrait|portfolio\/covers|mawen-wechat)[^>]*>/g,
      tag=>tag.replace('<link ','<link media="(pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px)" '))
      .replace('<head>','<head><link rel="preload" as="image" href="/hero-bg-placeholder.webp" fetchpriority="high" media="'+media+'">')
      .replace(/<img src="(\/[^"]+)"[^>]*>/g,(img,src)=>{
        // Desktop preloads remain in the head. Let phones defer the lower sections.
        if(src.includes('/covers/') || src==='/mawen-wechat.jpg')img=img.replace('<img ','<img loading="lazy" ');
        if(!src.includes('/kv68/') && !src.includes('/covers/') && src!=='/mawen-portrait.png')return img;
        const target=blank;
        return '<picture style="display:contents"><source media="'+media+'" srcset="'+target+'">'+img+'</picture>';
      });
  }
  function react(js){
    let count=0;
    const result=js.replace('src:`/mawen-wechat.jpg`','src:mawenQR').replace(/\(0,i\.jsx\)\(`img`,\{src:(?:t\.src|`\/(?:mawen-portrait|portfolio\/covers)[^`]+`).*?\}\)/g,tag=>{
      count++;
      return 'mawenPicture('+tag+')';
    });
    if(count!==6)throw Error('Check exported image components: '+count);
    const playback=result.replace('  posters.forEach((poster, position) => {',`
  if(matchMedia(${JSON.stringify(media)}).matches){
    // Rotate the shuffled ring to a lighter run without changing adjacency.
    const bytes=${JSON.stringify(sizes)};
    let first=0, best=Infinity;
    for(let i=0;i<posters.length;i++){
      const sum=[0,1,2].reduce((acc,j)=>acc+bytes[decodeURIComponent(posters[(i+j)%posters.length].src)],0);
      const score=sum*(1+Math.random());
      if(score<best){best=score;first=i}
    }
    posters.push(...posters.splice(0,first));
  }
  posters.forEach((poster, position) => {`)
      .replace('orderPosters(o);','orderPosters(o);document.documentElement.dataset.postersReady="1";document.dispatchEvent(new Event("postersready"));')
      .replace('n.current=-c.current*.14','n.current=matchMedia('+JSON.stringify(media)+').matches?-1:-c.current*.14')
      .replace('let t=l.current?0:u?-.9:-.42;', 'let t=l.current||r.dataset.waitPhoto?0:u?-.9:-.42;')
      .replace('e.muted=!0,e.load(),e.play()', 'e.muted=!0,(!matchMedia('+JSON.stringify(media)+').matches||!e.currentSrc)&&e.load(),e.play()');
    return playback+`
const mawenQR=document.querySelector('.contact-qr-frame img')?.src || '/mawen-wechat.jpg';
function mawenPicture(img){
  if(img.props.src.includes('/covers/'))img=(0,i.jsx)('img',{...img.props,loading:'lazy'});
  const preview=${JSON.stringify(blank)};
  return (0,i.jsxs)('picture',{style:{display:'contents'},children:[
    (0,i.jsx)('source',{media:${JSON.stringify(media)},srcSet:preview}),img
  ]});
}`;
  }
  return (file,text)=>{
    if(file==='index.html')return home(text);
    if(file.startsWith('assets/page-'))return react(text);
    if(file.endsWith('.css')){
      return text.replace(/@font-face\s*\{[^}]*\/fonts\/(hanyi-yakuhei-85\.ttf|din-pro-[a-z]+\.otf)[^}]*\}/g,(rule,file)=>{
        const font=file.startsWith('din-')?file.replace('.otf','.woff2'):'mobile.woff2';
        const phoneRule=rule.replace(/url\([^)]+\)\s*format\("[^"]+"\)/,'url('+base+font+') format("woff2")');
        return '@media '+media+'{'+phoneRule+'}@media (pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px), (pointer:none){'+rule+'}';
      });
    }
    if(file==='portfolio/gallery.js')return readFileSync(new URL('./phone-gallery.js',import.meta.url),'utf8').replace('/*HD_GALLERY*/{}',()=>JSON.stringify(hd))+'\n'+text.replace('/*PHONE_PAGES*/null',()=>JSON.stringify(pages));
    if(file.startsWith('portfolio/')&&file.endsWith('.html')){
      const page=pages[file.split('/')[1].split('.')[0]];
      return text.replace(/(<body [^>]*>)[\s\S]*?<\/body>/,(_,tag)=>tag+page.content+rescue+'</body>')
        .replace('href="gallery.css"','href="'+base+'gallery.css"')
        .replace('src="gallery.js"','src="'+base+'gallery.js"');
    }
    return text;
  };
}

