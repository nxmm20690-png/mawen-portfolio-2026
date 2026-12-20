// Add responsive sources to both the exported HTML and its React hydration code.
import {readFileSync} from 'node:fs';
const map=JSON.parse(readFileSync(new URL('./mobile-map.json',import.meta.url)));
const media='(pointer:coarse) and (max-width:767px), (pointer:coarse) and (max-height:520px) and (max-width:960px)';
const blank='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const names=['operations','details','rendering','graphic'];
export function mobileSite(read,base) {
  const urls={};
  for(const [key,value] of Object.entries(map)){
    urls[key]=base+value.name+(key.includes('/kv68/')?'-small':'')+'.webp';
  }
  const homeURLs=Object.fromEntries(Object.entries(urls).filter(([k])=>k.includes('/kv68/')||k.includes('/covers/')||k.includes('portrait')));
  // Preserve a native path to the gallery if the larger interactive bundle fails.
  const rescue=`<script>
    if(matchMedia(${JSON.stringify(media)}).matches){
      setTimeout(function(){
        document.querySelectorAll('.piece picture').forEach(function(pic){
          const img=pic.querySelector('img');
          const src=img.dataset.preview+(document.body.classList.contains('details')?'-quick':'')+'.webp';
          img.loading='lazy';
          pic.querySelector('source').srcset=src;
          img.onerror=function(){pic.querySelector('source').removeAttribute('srcset')};
        });
      },3000);
    }
  </script>`;
  const pages={};
  for(const name of names){
    const html=read('portfolio/'+name+'.html').toString();
    const body=html.match(/<body class="([^"]+)"[^>]*>([\s\S]*?)<\/body>/);
    const thumbs=[];
    const content=body[2].replace(/<img src="(media\/[^"]+)"([^>]+)>/g,(_,src,attrs)=>{
      const entry=map[decodeURIComponent('/portfolio/'+src)];
      if(!entry)throw Error('Missing phone thumbnail '+src);
      const thumb=base+entry.name+(name==='details'?'-0':'')+'.webp';
      if(!entry.motion)thumbs.push(thumb);
      const hints=' data-preview="'+base+entry.name+'" data-w="'+entry.w+'" data-h="'+entry.h+'"';
      return '<picture style="display:contents"><source media="'+media+'" srcset="'+blank+'"><img'+hints+' src="'+src+'"'+attrs+'></picture>';
    });
    pages[name]={content,thumbs,cls:body[1],title:html.match(/<title>(.*?)<\/title>/)[1]};
  }
  function home(html){
    let posters=0;
    return html.replace(/<link rel="preload" as="image" href="\/(?:mawen-portrait|portfolio\/covers|mawen-wechat)[^>]*>/g,
      tag=>tag.replace('<link ','<link media="(pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px)" '))
      .replace('<head>','<head><link rel="preload" as="image" href="/hero-bg-placeholder.webp" fetchpriority="high" media="'+media+'">')
      .replace(/<img src="(\/[^"]+)"[^>]*>/g,(img,src)=>{
        // Desktop preloads remain in the head. Let phones defer the lower sections.
        if(src.includes('/covers/') || src==='/mawen-wechat.jpg')img=img.replace('<img ','<img loading="lazy" ');
        if(!urls[decodeURIComponent(src)])return img;
        const target=src.includes('/kv68/') && posters++>=4 ? blank : urls[decodeURIComponent(src)];
        return '<picture style="display:contents"><source media="'+media+'" srcset="'+target+'">'+img+'</picture>';
      });
  }
  function react(js){
    let count=0;
    const result=js.replace('src:`/mawen-wechat.jpg`','loading:"lazy",src:`/mawen-wechat.jpg`').replace(/\(0,i\.jsx\)\(`img`,\{src:(?:t\.src|`\/(?:mawen-portrait|portfolio\/covers)[^`]+`).*?\}\)/g,tag=>{
      count++;
      return 'mawenPicture('+tag+(tag.includes('src:t.src')?',e===0&&n<4':'')+')';
    });
    if(count!==6)throw Error('Check exported image components: '+count);
    const posterUpdate="if (poster) card.querySelector('img').setAttribute('src', poster.src);";
    const playback=result.replace(posterUpdate,`if(poster){
      const source=card.querySelector('source');
      if(source && source.srcset.startsWith('/'))source.srcset=homeURLs[decodeURIComponent(poster.src)];
      card.querySelector('img').src=poster.src;
    }`).replace('let t=l.current?0:u?-.9:-.42;', 'let t=l.current||r.dataset.waitPhoto?0:u?-.9:-.42;')
      .replace('e.muted=!0,e.load(),e.play()', 'e.muted=!0,(!matchMedia('+JSON.stringify(media)+').matches||!e.currentSrc)&&e.load(),e.play()');
    return 'const homeURLs='+JSON.stringify(homeURLs)+';\n'+playback+`
function mawenPicture(img,immediate=true){
  const key=decodeURIComponent(img.props.src);
  if(key.includes('/covers/'))img=(0,i.jsx)('img',{...img.props,loading:'lazy'});
  const preview=immediate?homeURLs[key]:${JSON.stringify(blank)};
  return (0,i.jsxs)('picture',{style:{display:'contents'},children:[
    (0,i.jsx)('source',{media:${JSON.stringify(media)},srcSet:preview}),img
  ]});
}`;
  }
  return (file,text)=>{
    if(file==='index.html')return home(text);
    if(file.startsWith('assets/page-'))return react(text);
    if(file.endsWith('phone-home.js'))return text.replace('/*THUMBS*/{}',JSON.stringify(homeURLs));
    if(file.endsWith('.css')){
      return text.replace(/@font-face\s*\{[^}]*\/fonts\/(hanyi-yakuhei-85\.ttf|din-pro-[a-z]+\.otf)[^}]*\}/g,(rule,file)=>{
        const font=file.startsWith('din-')?file.replace('.otf','.woff2'):'mobile.woff2';
        const phoneRule=rule.replace(/url\([^)]+\)\s*format\("[^"]+"\)/,'url('+base+font+') format("woff2")');
        return '@media '+media+'{'+phoneRule+'}@media (pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px), (pointer:none){'+rule+'}';
      });
    }
    if(file==='portfolio/gallery.js')return readFileSync(new URL('./phone-gallery.js',import.meta.url),'utf8')+'\n'+text.replace('/*PHONE_PAGES*/null',()=>JSON.stringify(pages));
    if(file.startsWith('portfolio/')&&file.endsWith('.html')){
      const page=pages[file.split('/')[1].split('.')[0]];
      return text.replace(/(<body [^>]*>)[\s\S]*?<\/body>/,(_,tag)=>tag+page.content+rescue+'</body>')
        .replace('href="gallery.css"','href="'+base+'gallery.css"')
        .replace('src="gallery.js"','src="'+base+'gallery.js"');
    }
    return text;
  };
}

