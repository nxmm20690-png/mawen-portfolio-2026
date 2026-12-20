// Add responsive sources to both the exported HTML and its React hydration code.
import {readFileSync} from 'node:fs';
const map=JSON.parse(readFileSync(new URL('./mobile-map.json',import.meta.url)));
const media='(pointer:coarse) and (max-width:767px), (pointer:coarse) and (max-height:520px) and (max-width:960px)';
const blank='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
const names=['operations','details','rendering','graphic'];
export function mobileSite(read,base) {
  const urls={};
  for(const [key,value] of Object.entries(map)){
    urls[key]=base+value.name+(key.includes('/kv68/')?'-small':'')+'.webp';
  }
  const pages={};
  for(const name of names){
    const html=read('portfolio/'+name+'.html').toString();
    const body=html.match(/<body class="([^"]+)"[^>]*>([\s\S]*?)<\/body>/);
    const content=body[2].replace(/<img src="(media\/[^"]+)"([^>]+)>/g,(_,src,attrs)=>{
      const entry=map[decodeURIComponent('/portfolio/'+src)];
      if(!entry)throw Error('Missing phone thumbnail '+src);
      const hints=' data-preview="'+base+entry.name+'" data-w="'+entry.w+'" data-h="'+entry.h+'"';
      return '<picture style="display:contents"><source media="'+media+'" srcset="'+blank+'"><img'+hints+' src="'+src+'"'+attrs+'></picture>';
    });
    pages[name]={content,cls:body[1],title:html.match(/<title>(.*?)<\/title>/)[1]};
  }
  function home(html){
    return html.replace(/<link rel="preload" as="image" href="\/(?:mawen-portrait|portfolio\/covers|mawen-wechat)[^>]*>/g,
      tag=>tag.replace('<link ','<link media="(pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px)" '))
      .replace('<head>','<head><link rel="preload" as="image" href="/hero-bg-placeholder.webp" fetchpriority="high" media="'+media+'">')
      .replace(/<img src="(\/[^"]+)"[^>]*>/g,(img,src)=>{
        if(!urls[decodeURIComponent(src)])return img;
        const target=blank;
        return '<picture style="display:contents"><source media="'+media+'" srcset="'+target+'">'+img+'</picture>';
      });
  }
  function react(js){
    let count=0;
    const result=js.replace(/\(0,i\.jsx\)\(`img`,\{src:(?:t\.src|`\/(?:mawen-portrait|portfolio\/covers)[^`]+`).*?\}\)/g,tag=>{
      count++;
      return 'mawenPicture('+tag+')';
    });
    if(count!==6)throw Error('Check exported image components: '+count);
    const playback=result.replace('e.muted=!0,e.load(),e.play()', 'e.muted=!0,(!matchMedia('+JSON.stringify(media)+').matches||!e.currentSrc)&&e.load(),e.play()');
    return playback+'\nfunction mawenPicture(img){return (0,i.jsxs)("picture",{style:{display:"contents"},children:[(0,i.jsx)("source",{media:'+JSON.stringify(media)+',srcSet:"'+blank+'"}),img]})}\n'
  }
  return (file,text)=>{
    if(file==='index.html')return home(text);
    if(file.startsWith('assets/page-'))return react(text);
    if(file.endsWith('phone-home.js'))return text.replace('/*THUMBS*/{}',JSON.stringify(Object.fromEntries(Object.entries(urls).filter(([k])=>k.includes('/kv68/')||k.includes('/covers/')||k.includes('portrait')))));
    if(file.endsWith('.css')){
      const rule=text.match(/@font-face\s*\{[^}]*hanyi-yakuhei-85.ttf[^}]*\}/)?.[0];
      if(rule)return text.replace(rule,'@media '+media+'{'+rule.replace(/url\([^)]+\)\s*format\("truetype"\)/,'url('+base+'mobile.woff2) format("woff2")')+'}@media (pointer:fine), (min-width:961px), (min-width:768px) and (min-height:521px), (pointer:none){'+rule+'}');
    }
    if(file==='portfolio/gallery.js')return readFileSync(new URL('./phone-gallery.js',import.meta.url),'utf8')+'\n'+text.replace('/*PHONE_PAGES*/null',()=>JSON.stringify(pages));
    if(file.startsWith('portfolio/')&&file.endsWith('.html')){
      const page=pages[file.split('/')[1].split('.')[0]];
      return text.replace(/(<body [^>]*>)[\s\S]*?<\/body>/,(_,tag)=>tag+page.content+'</body>')
        .replace('href="gallery.css"','href="'+base+'gallery.css"')
        .replace('src="gallery.js"','src="'+base+'gallery.js"');
    }
    return text;
  };
}

