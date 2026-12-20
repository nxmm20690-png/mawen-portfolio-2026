import{r as e}from"./rolldown-runtime-S-ySWqyJ.js";import{i as t,r as n}from"./framework-DjPHiq1u.js";var r=e(t(),1),i=n();function a({id:e,lines:t}){let n=(0,r.useRef)(null),a=(0,r.useRef)([]),o=(0,r.useRef)({x:0,y:0,active:!1}),s=(0,r.useRef)({x:0,y:0});(0,r.useEffect)(()=>{let e=0,t=()=>{let r=n.current;if(!r)return;let i=r.getBoundingClientRect(),c=i.left+i.width/2,l=i.top+i.height/2,u=o.current.active?o.current.x:c,d=o.current.active?o.current.y:l;s.current.x+=(u-s.current.x)*.12,s.current.y+=(d-s.current.y)*.12;let f=Math.max(i.width*.34,180);a.current.forEach(e=>{if(!e)return;let t=e.getBoundingClientRect(),n=s.current.x-(t.left+t.width/2),r=s.current.y-(t.top+t.height/2),i=o.current.active?Math.max(0,1-Math.hypot(n,r)/f):0,a=i*i*(3-2*i);e.style.transform=`scaleX(${1+a*.34}) scaleY(${1-a*.11})`,e.style.fontWeight=`${Math.round(500+a*200)}`,e.style.letterSpacing=`${a*-.035}em`}),e=requestAnimationFrame(t)},r=n.current;if(r){let e=r.getBoundingClientRect();s.current={x:e.left+e.width/2,y:e.top+e.height/2}}return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},[]);let c=e=>{o.current={x:e.clientX,y:e.clientY,active:!0}},l=0;return(0,i.jsx)(`h2`,{id:e,ref:n,className:`text-pressure`,onPointerEnter:c,onPointerMove:c,onPointerLeave:()=>{o.current.active=!1},children:t.map((e,t)=>(0,i.jsx)(`span`,{className:`text-pressure-line`,children:e.map((e,n)=>(0,i.jsx)(`span`,{className:`text-pressure-segment${e.accent?` is-accent`:``}${e.arrow?` is-arrow`:``}`,children:Array.from(e.text).map(e=>{let t=l++;return(0,i.jsx)(`span`,{className:`text-pressure-char`,ref:e=>{a.current[t]=e},children:e===` `?`\xA0`:e},t)})},`${t}-${n}`))},t))})}
var o = [
  {
    "src": "/portfolio/media/kv68/0127531be4dce4b16c6757cb3137c881.jpg",
    "title": "KV 海报 01",
    "english": "KEY VISUAL",
    "fileName": "0127531be4dce4b16c6757cb3137c881.jpg",
    "art": "cc606ba8f764cb37"
  },
  {
    "src": "/portfolio/media/kv68/03a6a1ddead0ca7fdb5d3d0e25c12153.jpg",
    "title": "KV 海报 02",
    "english": "KEY VISUAL",
    "fileName": "03a6a1ddead0ca7fdb5d3d0e25c12153.jpg",
    "art": "f63adac2001ab394"
  },
  {
    "src": "/portfolio/media/kv68/0f871ba11e174f0b98119839eff34eaa.jpg",
    "title": "KV 海报 03",
    "english": "KEY VISUAL",
    "fileName": "0f871ba11e174f0b98119839eff34eaa.jpg",
    "art": "b227b5bb0b7835bf"
  },
  {
    "src": "/portfolio/media/kv68/190f466091135a9945bf192b54e04b3b.jpg",
    "title": "KV 海报 04",
    "english": "KEY VISUAL",
    "fileName": "190f466091135a9945bf192b54e04b3b.jpg",
    "art": "e74f1600e9adc6ed"
  },
  {
    "src": "/portfolio/media/kv68/2e303ace76dbf094668c3945c3e07f98.jpg",
    "title": "KV 海报 05",
    "english": "KEY VISUAL",
    "fileName": "2e303ace76dbf094668c3945c3e07f98.jpg",
    "art": "b19d110c63831797"
  },
  {
    "src": "/portfolio/media/kv68/45f6f925a13f51c3478c4a864a93ac93.jpg",
    "title": "KV 海报 06",
    "english": "KEY VISUAL",
    "fileName": "45f6f925a13f51c3478c4a864a93ac93.jpg",
    "art": "c846a07fa9b94cb7"
  },
  {
    "src": "/portfolio/media/kv68/5171c206b237ed2e110d31d9aaa3e9ae.jpg",
    "title": "KV 海报 07",
    "english": "KEY VISUAL",
    "fileName": "5171c206b237ed2e110d31d9aaa3e9ae.jpg",
    "art": "213f49a26558bd91"
  },
  {
    "src": "/portfolio/media/kv68/5379219f189103873ac07b1b752ece77.jpg",
    "title": "KV 海报 08",
    "english": "KEY VISUAL",
    "fileName": "5379219f189103873ac07b1b752ece77.jpg",
    "art": "db9ebe25b70d734b"
  },
  {
    "src": "/portfolio/media/kv68/56f2ad8d7573ffb4b9c24279c03273d9.jpg",
    "title": "KV 海报 09",
    "english": "KEY VISUAL",
    "fileName": "56f2ad8d7573ffb4b9c24279c03273d9.jpg",
    "art": "a9d1285cca550b39"
  },
  {
    "src": "/portfolio/media/kv68/56fa35cd9f0751cb255ceb7005ee47dd.jpg",
    "title": "KV 海报 10",
    "english": "KEY VISUAL",
    "fileName": "56fa35cd9f0751cb255ceb7005ee47dd.jpg",
    "art": "d1fad23cac624ac1"
  },
  {
    "src": "/portfolio/media/kv68/62390c6f027fce6a7f588eb235a9da18.jpg",
    "title": "KV 海报 11",
    "english": "KEY VISUAL",
    "fileName": "62390c6f027fce6a7f588eb235a9da18.jpg",
    "art": "68c5eb3755ce4c94"
  },
  {
    "src": "/portfolio/media/kv68/7afef8b5cf9d574a54678e2a769be7c4.jpg",
    "title": "KV 海报 12",
    "english": "KEY VISUAL",
    "fileName": "7afef8b5cf9d574a54678e2a769be7c4.jpg",
    "art": "606308aecbe4a4ef"
  },
  {
    "src": "/portfolio/media/kv68/9dd3aee3dbd8fd37ee18b261d3da487d.jpg",
    "title": "KV 海报 13",
    "english": "KEY VISUAL",
    "fileName": "9dd3aee3dbd8fd37ee18b261d3da487d.jpg",
    "art": "d8ab412539b7ae89"
  },
  {
    "src": "/portfolio/media/kv68/a5b85c90cb122e5a30e6b3aa12a37fdb.jpg",
    "title": "KV 海报 14",
    "english": "KEY VISUAL",
    "fileName": "a5b85c90cb122e5a30e6b3aa12a37fdb.jpg",
    "art": "f2f6e37e6eeae3ff"
  },
  {
    "src": "/portfolio/media/kv68/ac4527dab51b18ff67a89ca782c6913c.jpg",
    "title": "KV 海报 15",
    "english": "KEY VISUAL",
    "fileName": "ac4527dab51b18ff67a89ca782c6913c.jpg",
    "art": "2bba93daca7cf957"
  },
  {
    "src": "/portfolio/media/kv68/c8af18e38ca038621b2a70dc8f7c345c.jpg",
    "title": "KV 海报 16",
    "english": "KEY VISUAL",
    "fileName": "c8af18e38ca038621b2a70dc8f7c345c.jpg",
    "art": "3fe6073a6d79aecd"
  },
  {
    "src": "/portfolio/media/kv68/cf9936a0d0a873890953d6ab14fcb389.jpg",
    "title": "KV 海报 17",
    "english": "KEY VISUAL",
    "fileName": "cf9936a0d0a873890953d6ab14fcb389.jpg",
    "art": "fc4e2ff3c4d91dd1"
  },
  {
    "src": "/portfolio/media/kv68/d526f3b21f7d77bad28aaecba81307d0.jpg",
    "title": "KV 海报 18",
    "english": "KEY VISUAL",
    "fileName": "d526f3b21f7d77bad28aaecba81307d0.jpg",
    "art": "334ab3699ca15519"
  },
  {
    "src": "/portfolio/media/kv68/d9bfce91f50153d76c63272df75e5568.jpg",
    "title": "KV 海报 19",
    "english": "KEY VISUAL",
    "fileName": "d9bfce91f50153d76c63272df75e5568.jpg",
    "art": "9b897f5509564cb6"
  },
  {
    "src": "/portfolio/media/kv68/ded11d81c7d1deb0000f837a65ba87b8.jpg",
    "title": "KV 海报 20",
    "english": "KEY VISUAL",
    "fileName": "ded11d81c7d1deb0000f837a65ba87b8.jpg",
    "art": "36557e473a6d8b6d"
  },
  {
    "src": "/portfolio/media/kv68/eb377b141f64c70014dd84e4230df989.jpg",
    "title": "KV 海报 21",
    "english": "KEY VISUAL",
    "fileName": "eb377b141f64c70014dd84e4230df989.jpg",
    "art": "f24a1bc5048e36ab"
  },
  {
    "src": "/portfolio/media/kv68/ee49a7da008f76f515a3f967c65cf3c1.jpg",
    "title": "KV 海报 22",
    "english": "KEY VISUAL",
    "fileName": "ee49a7da008f76f515a3f967c65cf3c1.jpg",
    "art": "9a794970a6ba9f5d"
  },
  {
    "src": "/portfolio/media/kv68/f7b73152e38aad2dfe3249826f8a4964.jpg",
    "title": "KV 海报 23",
    "english": "KEY VISUAL",
    "fileName": "f7b73152e38aad2dfe3249826f8a4964.jpg",
    "art": "6cd9d629c0295b81"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(1).jpg",
    "title": "KV 海报 24",
    "english": "KEY VISUAL",
    "fileName": "KV (1).jpg",
    "art": "da6d8922c1507c50"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(1).png",
    "title": "KV 海报 25",
    "english": "KEY VISUAL",
    "fileName": "KV (1).png",
    "art": "8cfe7ed017a4f6a0"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(10).jpg",
    "title": "KV 海报 26",
    "english": "KEY VISUAL",
    "fileName": "KV (10).jpg",
    "art": "6d1e981b6d6306eb"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(13).jpg",
    "title": "KV 海报 27",
    "english": "KEY VISUAL",
    "fileName": "KV (13).jpg",
    "art": "041168a017d52dc2"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(14).jpg",
    "title": "KV 海报 28",
    "english": "KEY VISUAL",
    "fileName": "KV (14).jpg",
    "art": "8f3fab75e51f3493"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(16).jpg",
    "title": "KV 海报 29",
    "english": "KEY VISUAL",
    "fileName": "KV (16).jpg",
    "art": "a5d5b7608217ec28"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(19).jpg",
    "title": "KV 海报 30",
    "english": "KEY VISUAL",
    "fileName": "KV (19).jpg",
    "art": "25aa68cdafd5dbef"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(2).jpg",
    "title": "KV 海报 31",
    "english": "KEY VISUAL",
    "fileName": "KV (2).jpg",
    "art": "128c50f0a85decad"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(21).jpg",
    "title": "KV 海报 32",
    "english": "KEY VISUAL",
    "fileName": "KV (21).jpg",
    "art": "4cc8ff70f3628413"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(22).jpg",
    "title": "KV 海报 33",
    "english": "KEY VISUAL",
    "fileName": "KV (22).jpg",
    "art": "a08b49b5670ef4e4"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(23).jpg",
    "title": "KV 海报 34",
    "english": "KEY VISUAL",
    "fileName": "KV (23).jpg",
    "art": "9dcb0963aaa88dbe"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(24).jpg",
    "title": "KV 海报 35",
    "english": "KEY VISUAL",
    "fileName": "KV (24).jpg",
    "art": "bc28deba286e1a38"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(27).jpg",
    "title": "KV 海报 36",
    "english": "KEY VISUAL",
    "fileName": "KV (27).jpg",
    "art": "98f35f3cc3a57cab"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(28).jpg",
    "title": "KV 海报 37",
    "english": "KEY VISUAL",
    "fileName": "KV (28).jpg",
    "art": "7ca8a8446ee2f4fd"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(3).jpg",
    "title": "KV 海报 38",
    "english": "KEY VISUAL",
    "fileName": "KV (3).jpg",
    "art": "0d861789fdf752be"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(30).jpg",
    "title": "KV 海报 39",
    "english": "KEY VISUAL",
    "fileName": "KV (30).jpg",
    "art": "a66b26c3deacfcce"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(31).jpg",
    "title": "KV 海报 40",
    "english": "KEY VISUAL",
    "fileName": "KV (31).jpg",
    "art": "d0b8097684bed732"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(32).jpg",
    "title": "KV 海报 41",
    "english": "KEY VISUAL",
    "fileName": "KV (32).jpg",
    "art": "10ab5d16db03c076"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(33).jpg",
    "title": "KV 海报 42",
    "english": "KEY VISUAL",
    "fileName": "KV (33).jpg",
    "art": "4f8db74978b8c040"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(34).jpg",
    "title": "KV 海报 43",
    "english": "KEY VISUAL",
    "fileName": "KV (34).jpg",
    "art": "3db4a26f61640c30"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(35).jpg",
    "title": "KV 海报 44",
    "english": "KEY VISUAL",
    "fileName": "KV (35).jpg",
    "art": "7fd9d87a45433a7e"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(36).jpg",
    "title": "KV 海报 45",
    "english": "KEY VISUAL",
    "fileName": "KV (36).jpg",
    "art": "84f52ed694cf3201"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(37).jpg",
    "title": "KV 海报 46",
    "english": "KEY VISUAL",
    "fileName": "KV (37).jpg",
    "art": "cf9f76b0764312fd"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(38).jpg",
    "title": "KV 海报 47",
    "english": "KEY VISUAL",
    "fileName": "KV (38).jpg",
    "art": "d19816ca665ce6c1"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(39).jpg",
    "title": "KV 海报 48",
    "english": "KEY VISUAL",
    "fileName": "KV (39).jpg",
    "art": "c2bfc5e83dc913dc"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(4).jpg",
    "title": "KV 海报 49",
    "english": "KEY VISUAL",
    "fileName": "KV (4).jpg",
    "art": "cc5f1515cce6e77f"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(41).jpg",
    "title": "KV 海报 50",
    "english": "KEY VISUAL",
    "fileName": "KV (41).jpg",
    "art": "cb7c7ce64f2c07bc"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(43).jpg",
    "title": "KV 海报 51",
    "english": "KEY VISUAL",
    "fileName": "KV (43).jpg",
    "art": "0d861789fdf752be"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(45).jpg",
    "title": "KV 海报 52",
    "english": "KEY VISUAL",
    "fileName": "KV (45).jpg",
    "art": "cc5f1515cce6e77f"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(46).jpg",
    "title": "KV 海报 53",
    "english": "KEY VISUAL",
    "fileName": "KV (46).jpg",
    "art": "6a5555f2e2725d53"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(47).jpg",
    "title": "KV 海报 54",
    "english": "KEY VISUAL",
    "fileName": "KV (47).jpg",
    "art": "da6d8922c1507c50"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(50).jpg",
    "title": "KV 海报 55",
    "english": "KEY VISUAL",
    "fileName": "KV (50).jpg",
    "art": "4114091ebe3c850e"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(51).jpg",
    "title": "KV 海报 56",
    "english": "KEY VISUAL",
    "fileName": "KV (51).jpg",
    "art": "35c2ca7c56cac539"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(52).jpg",
    "title": "KV 海报 57",
    "english": "KEY VISUAL",
    "fileName": "KV (52).jpg",
    "art": "06fbd89594a872c3"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(54).jpg",
    "title": "KV 海报 58",
    "english": "KEY VISUAL",
    "fileName": "KV (54).jpg",
    "art": "49ac9e1adabdec88"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(55).jpg",
    "title": "KV 海报 59",
    "english": "KEY VISUAL",
    "fileName": "KV (55).jpg",
    "art": "d9cc2ee41bf655dc"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(56).jpg",
    "title": "KV 海报 60",
    "english": "KEY VISUAL",
    "fileName": "KV (56).jpg",
    "art": "d3509a5e3bc83f11"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(57).jpg",
    "title": "KV 海报 61",
    "english": "KEY VISUAL",
    "fileName": "KV (57).jpg",
    "art": "3759402e38940618"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(58).jpg",
    "title": "KV 海报 62",
    "english": "KEY VISUAL",
    "fileName": "KV (58).jpg",
    "art": "47cc4e58cbd65c9c"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(6).jpg",
    "title": "KV 海报 63",
    "english": "KEY VISUAL",
    "fileName": "KV (6).jpg",
    "art": "cf9f76b0764312fd"
  },
  {
    "src": "/portfolio/media/kv68/KV%20(7).jpg",
    "title": "KV 海报 64",
    "english": "KEY VISUAL",
    "fileName": "KV (7).jpg",
    "art": "05d7ae94c6cd1e24"
  },
  {
    "src": "/portfolio/media/kv68/simple%E9%A6%96%E9%A1%B5_01.jpg",
    "title": "KV 海报 65",
    "english": "KEY VISUAL",
    "fileName": "simple首页_01.jpg",
    "art": "c51c94405d832c72"
  },
  {
    "src": "/portfolio/media/kv68/simple%E9%A6%96%E9%A1%B5_02.jpg",
    "title": "KV 海报 66",
    "english": "KEY VISUAL",
    "fileName": "simple首页_02.jpg",
    "art": "7b72e425ac13d096"
  },
  {
    "src": "/portfolio/media/kv68/simple%E9%A6%96%E9%A1%B5_04.jpg",
    "title": "KV 海报 67",
    "english": "KEY VISUAL",
    "fileName": "simple首页_04.jpg",
    "art": "ddf6abdef7c95ba8"
  },
  {
    "src": "/portfolio/media/kv68/simple%E9%A6%96%E9%A1%B5_06.jpg",
    "title": "KV 海报 68",
    "english": "KEY VISUAL",
    "fileName": "simple首页_06.jpg",
    "art": "7a6f1cf4c786f20a"
  }
];
function orderPosters(posters) {
  for (let attempt = 0; attempt < 60; attempt++) {
    for (let end = posters.length - 1; end > 0; end--) {
      const pick = Math.floor(Math.random() * (end + 1));
      [posters[end], posters[pick]] = [posters[pick], posters[end]];
    }
    if (posters.every((poster, position) => {
      for (let offset = 1; offset <= 7; offset++) {
        if (poster.art === posters[(position + offset) % posters.length].art) return false;
      }
      return true;
    })) break;
  }
  posters.forEach((poster, position) => {
    poster.title = 'KV 海报 ' + String(position + 1).padStart(2, '0');
  });
  document.querySelectorAll('.gallery-group .work-card').forEach(card => {
    const poster = posters[Number(card.dataset.workIndex)];
    if (poster) card.querySelector('img').setAttribute('src', poster.src);
  });
}
orderPosters(o);


function s(){let e=(0,r.useRef)(null),t=(0,r.useRef)(null),n=(0,r.useRef)(0),s=(0,r.useRef)(0),c=(0,r.useRef)(0),l=(0,r.useRef)(!1),u=(0,r.useRef)(0),d=(0,r.useRef)(0),f=(0,r.useRef)(!1),p=(0,r.useRef)(null),m=(0,r.useRef)(null),h=(0,r.useRef)(null),g=(0,r.useRef)(null),_=(0,r.useRef)(null),v=(0,r.useRef)(null),y=(0,r.useRef)(!1),b=(0,r.useRef)(null),x=(0,r.useRef)(null),[S,C]=(0,r.useState)(`/hero-bg-mobile-720.mp4`),[w,T]=(0,r.useState)(!1),[E,D]=(0,r.useState)(!1),[O,k]=(0,r.useState)(null);(0,r.useEffect)(()=>{let r=e.current,i=t.current,a=r?.closest(`.work-gallery`);if(!r||!i||!a)return;let o=0,u=!1,d=-.42,f=window.scrollY,p=()=>{c.current=i.getBoundingClientRect().width,n.current===0&&c.current>0&&(n.current=-c.current*.14)},h=e=>{s.current=Math.max(-34,Math.min(34,s.current-e*.034))},g=e=>{if(e.ctrlKey||document.querySelector(`.work-modal-backdrop`))return;let t=e.deltaMode===1?16:e.deltaMode===2?window.innerHeight:1,n=e.deltaX*t,r=e.deltaY*t;if(Math.abs(n)>Math.abs(r)&&Math.abs(n)>0){e.preventDefault(),h(n);return}if(!window.matchMedia(`(max-width: 767px)`).matches&&!(!(window.scrollY<=2)||r===0)){if(r>0&&o<960){e.preventDefault(),o=Math.min(960,o+r),h(r);return}if(r<0){e.preventDefault(),o=Math.max(0,o+r),h(r);return}}},_=()=>{let e=window.scrollY;e<=2&&f>2&&(o=0),f=e},v=()=>{u=!0},y=()=>{u=!1},b=()=>{let e=c.current;if(e>0){let t=l.current?0:u?-.9:-.42;d+=(t-d)*.055,n.current+=s.current+d,s.current*=l.current?.94:.86,Math.abs(s.current)<.02&&(s.current=0),n.current<=-e?n.current+=e:n.current>0&&(n.current-=e),r.style.transform=`translate3d(${n.current}px, 0, 0)`}m.current=window.requestAnimationFrame(b)};p();let x=new ResizeObserver(p);return x.observe(i),a.addEventListener(`pointerenter`,v),a.addEventListener(`pointerleave`,y),window.addEventListener(`wheel`,g,{passive:!1}),window.addEventListener(`scroll`,_,{passive:!0}),m.current=window.requestAnimationFrame(b),()=>{x.disconnect(),a.removeEventListener(`pointerenter`,v),a.removeEventListener(`pointerleave`,y),window.removeEventListener(`wheel`,g),window.removeEventListener(`scroll`,_),m.current!==null&&window.cancelAnimationFrame(m.current)}},[]),(0,r.useEffect)(()=>{let e=Array.from(document.querySelectorAll(`.scroll-reveal`));if(!e.length)return;let t=[],n=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;n.unobserve(e.target);let r=window.setTimeout(()=>{e.target.classList.add(`is-revealed`)},40);t.push(r)})},{threshold:.18,rootMargin:`0px`});e.forEach(e=>e.classList.remove(`is-revealed`)),document.documentElement.classList.add(`reveal-effects-ready`);let r=requestAnimationFrame(()=>{e.forEach(e=>n.observe(e))});return()=>{cancelAnimationFrame(r),t.forEach(e=>window.clearTimeout(e)),n.disconnect(),document.documentElement.classList.remove(`reveal-effects-ready`)}},[]),(0,r.useEffect)(()=>{if(!O)return;let e=e=>{e.key===`Escape`&&k(null)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[O]),(0,r.useEffect)(()=>{let e=window.matchMedia(`(min-width: 1181px) and (hover: hover) and (pointer: fine)`),t=()=>{let t=navigator.maxTouchPoints>0||`ontouchstart`in window;C(window.innerWidth<=767?`/hero-bg-mobile-720.mp4`:e.matches&&!t?`/hero-bg-4k.mp4`:`/hero-bg-mobile.mp4`)};return t(),window.addEventListener(`resize`,t,{passive:!0}),()=>window.removeEventListener(`resize`,t)},[]),(0,r.useEffect)(()=>{let e=_.current,t=v.current;if(!e)return;e.loop=!0,e.autoplay=!0,e.defaultMuted=!0,e.muted=!0,e.playsInline=!0,e.setAttribute(`playsinline`,`true`),e.setAttribute(`webkit-playsinline`,`true`),t&&(t.loop=!0,t.volume=1);let n=()=>{e.currentTime=0,e.play().catch(()=>void 0)},r=()=>{document.visibilityState===`visible`&&e.paused&&e.play().catch(()=>void 0)},i=()=>{document.visibilityState===`visible`&&e.paused&&e.play().catch(()=>void 0),document.visibilityState===`visible`&&y.current&&t?.paused&&t.play().catch(()=>{y.current=!1,T(!1)})};return e.addEventListener(`ended`,n),e.addEventListener(`canplay`,r),e.addEventListener(`stalled`,r),window.addEventListener(`pageshow`,r),document.addEventListener(`pointerdown`,r,{passive:!0}),document.addEventListener(`touchstart`,r,{passive:!0}),document.addEventListener(`visibilitychange`,i),()=>{e.removeEventListener(`ended`,n),e.removeEventListener(`canplay`,r),e.removeEventListener(`stalled`,r),window.removeEventListener(`pageshow`,r),document.removeEventListener(`pointerdown`,r),document.removeEventListener(`touchstart`,r),document.removeEventListener(`visibilitychange`,i),t?.pause()}},[]),(0,r.useEffect)(()=>{let e=_.current;e&&(e.muted=!0,e.load(),e.play().catch(()=>void 0))},[S]);let A=e=>{if(e.button!==0)return;let t=e.target.closest(`[data-work-index]`)?.dataset.workIndex;p.current=t===void 0?null:Number(t),l.current=!0,f.current=!1,u.current=e.clientX,d.current=e.clientX,s.current=0,e.currentTarget.setPointerCapture(e.pointerId)},j=e=>{if(!l.current)return;let t=e.clientX-u.current;Math.abs(e.clientX-d.current)>7&&(f.current=!0),u.current=e.clientX,n.current+=t,s.current=t*.48},M=()=>{let e=p.current;l.current=!1,p.current=null,!f.current&&e!==null&&o[e]&&k(o[e])},N=()=>{l.current=!1,p.current=null},P=e=>{(e.key===`ArrowRight`||e.key===`ArrowLeft`)&&(e.preventDefault(),s.current+=e.key===`ArrowRight`?-18:18)},F=e=>{if(e.pointerType!==`mouse`)return;let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;b.current={x:n,y:r},h.current?.style.setProperty(`--cursor-x`,`${Math.max(112,Math.min(t.width-112,n))}px`),h.current?.style.setProperty(`--cursor-y`,`${Math.max(24,Math.min(t.height-24,r))}px`),h.current?.style.setProperty(`--cursor-tilt`,`0deg`),D(!0)},I=e=>{if(e.pointerType!==`mouse`)return;let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=b.current??{x:n,y:r},a=Math.atan2(r-i.y,n-i.x),o=Math.max(-13,Math.min(13,Math.sin(a)*9+Math.cos(a)*4));h.current?.style.setProperty(`--cursor-x`,`${Math.max(112,Math.min(t.width-112,n))}px`),h.current?.style.setProperty(`--cursor-y`,`${Math.max(24,Math.min(t.height-24,r))}px`),h.current?.style.setProperty(`--cursor-tilt`,`${o.toFixed(2)}deg`),b.current={x:n,y:r}},L=()=>{b.current=null,D(!1)},R=()=>{let e=_.current,t=v.current,n=!w;if(e&&(e.muted=!0),t){if(!n){t.pause(),y.current=!1,T(!1);return}e&&Number.isFinite(t.duration)&&t.duration>0&&(t.currentTime=e.currentTime%t.duration),t.volume=1,y.current=!0,T(!0),t.play().catch(()=>{y.current=!1,T(!1)})}},z=(e,t)=>{e.preventDefault();let n=document.getElementById(t);if(!n)return;x.current!==null&&cancelAnimationFrame(x.current);let r=window.scrollY,i=t===`home`?0:78,a=Math.max(0,n.getBoundingClientRect().top+window.scrollY-i),o=a-r;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){window.scrollTo(0,a),window.history.replaceState(null,``,`#${t}`);return}let s=performance.now(),c=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,l=e=>{let n=Math.min((e-s)/900,1);window.scrollTo(0,r+o*c(n)),n<1?x.current=requestAnimationFrame(l):(x.current=null,window.history.replaceState(null,``,`#${t}`))};x.current=requestAnimationFrame(l)};return(0,i.jsxs)(`main`,{className:`portfolio-page`,children:[(0,i.jsxs)(`header`,{className:`site-header`,"aria-label":`主导航`,children:[(0,i.jsxs)(`a`,{className:`brand`,href:`#home`,"aria-label":`返回首页`,onClick:e=>z(e,`home`),children:[(0,i.jsx)(`span`,{className:`brand-mark`,"aria-hidden":`true`,children:(0,i.jsx)(`img`,{src:`/anma-ip-v2.webp`,alt:``})}),(0,i.jsx)(`span`,{className:`brand-name`,children:`Hi, I am 马文`})]}),(0,i.jsxs)(`nav`,{className:`primary-nav`,"aria-label":`作品集导航`,children:[(0,i.jsx)(`a`,{href:`#experience`,onClick:e=>z(e,`experience`),children:`工作经历`}),(0,i.jsx)(`a`,{href:`#works`,onClick:e=>z(e,`works`),children:`个人作品`}),(0,i.jsx)(`a`,{href:`#strengths`,onClick:e=>z(e,`strengths`),children:`个人优势`})]}),(0,i.jsx)(`a`,{className:`contact`,href:`#contact`,"aria-label":`前往联系方式`,onClick:e=>z(e,`contact`),children:(0,i.jsx)(`span`,{className:`contact-label`,children:`联系方式`})})]}),(0,i.jsxs)(`section`,{className:`portfolio-shell`,id:`home`,"aria-label":`马文 PORTFOLIO`,children:[(0,i.jsx)(`div`,{ref:g,className:`hero-media`,"aria-hidden":`true`,children:(0,i.jsx)(`video`,{ref:_,src:S,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:`auto`,disablePictureInPicture:!0,disableRemotePlayback:!0,onPlaying:()=>g.current?.classList.add(`is-playing`)})}),(0,i.jsx)(`audio`,{ref:v,src:`/hero-bg-4k-audio.mp3`,loop:!0,preload:`metadata`,"aria-hidden":`true`}),(0,i.jsx)(`div`,{className:`hero-shade`,"aria-hidden":`true`}),(0,i.jsxs)(`button`,{className:`sound-toggle${w?` is-on`:``}`,type:`button`,"aria-label":w?`关闭背景视频声音`:`打开背景视频声音`,"aria-pressed":w,onClick:R,children:[(0,i.jsxs)(`span`,{className:`sound-toggle-bars`,"aria-hidden":`true`,children:[(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{}),(0,i.jsx)(`i`,{})]}),(0,i.jsx)(`span`,{children:w?`SOUND ON`:`SOUND OFF`})]}),(0,i.jsx)(`section`,{className:`work-gallery`,"aria-label":`作品画廊，可使用鼠标滚轮、拖动或键盘方向键浏览`,tabIndex:0,onKeyDown:P,onPointerDown:A,onPointerMove:j,onPointerUp:M,onPointerCancel:N,children:(0,i.jsx)(`div`,{className:`gallery-track`,ref:e,children:[0,1].map(e=>(0,i.jsx)(`div`,{className:`gallery-group`,ref:e===0?t:void 0,"aria-hidden":e===1,children:o.map((t,n)=>(0,i.jsx)(`figure`,{className:`work-card`,role:`button`,tabIndex:e===0?0:-1,"data-work-index":n,"aria-label":e===0?`查看作品：${t.title} / ${t.english}`:void 0,onKeyDown:n=>{e===0&&(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),n.stopPropagation(),k(t))},children:(0,i.jsx)(`img`,{src:t.src,alt:e===0?`${t.title} / ${t.english}`:``,draggable:!1,decoding:`async`,loading:n<9?`eager`:`lazy`})},`${e}-${t.src}`))},e))})})]}),O&&(0,i.jsx)(`div`,{className:`work-modal-backdrop`,onMouseDown:e=>{e.target===e.currentTarget&&k(null)},children:(0,i.jsxs)(`section`,{className:`work-modal`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`work-modal-title`,children:[(0,i.jsx)(`div`,{className:`work-modal-info`,children:(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`p`,{className:`work-modal-kicker`,children:`SELECTED WORK`}),(0,i.jsx)(`h2`,{id:`work-modal-title`,children:O.title}),(0,i.jsx)(`p`,{className:`work-modal-english`,children:O.english}),(0,i.jsx)(`p`,{className:`work-modal-file`,children:O.fileName})]})}),(0,i.jsx)(`div`,{className:`work-modal-image`,children:(0,i.jsx)(`img`,{src:O.src,alt:`${O.title} / ${O.english}`})}),(0,i.jsx)(`div`,{className:`work-modal-side`,"aria-hidden":`true`}),(0,i.jsx)(`button`,{className:`work-modal-close`,type:`button`,"aria-label":`关闭作品预览`,onClick:()=>k(null),children:(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`×`})})]})}),(0,i.jsxs)(`section`,{className:`experience-section`,id:`experience`,"aria-labelledby":`experience-title`,children:[(0,i.jsx)(`div`,{className:`experience-glow`,"aria-hidden":`true`}),(0,i.jsxs)(`div`,{className:`experience-inner scroll-reveal`,children:[(0,i.jsxs)(`header`,{className:`experience-heading`,children:[(0,i.jsx)(`p`,{children:`个人经历`}),(0,i.jsxs)(`h2`,{id:`experience-title`,children:[`WORK EXPERIENCE `,(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↘`})]})]}),(0,i.jsxs)(`div`,{className:`experience-profile`,children:[(0,i.jsxs)(`figure`,{className:`experience-portrait${E?` is-cursor-active`:``}`,onPointerEnter:F,onPointerMove:I,onPointerLeave:L,children:[(0,i.jsx)(`img`,{src:`/mawen-portrait.png`,alt:`马文的个人形象照`}),(0,i.jsx)(`span`,{ref:h,className:`experience-cursor-tag${E?` is-visible`:``}`,"aria-hidden":`true`,children:(0,i.jsx)(`span`,{className:`experience-cursor-tag-inner`,children:`8 年品牌视觉经验 · 马文`})})]}),(0,i.jsxs)(`div`,{className:`experience-about`,children:[(0,i.jsx)(`p`,{className:`experience-eyebrow`,children:`ABOUT ME`}),(0,i.jsx)(`h3`,{children:`Hi, I am 马文`}),(0,i.jsx)(`p`,{className:`experience-intro`,children:`拥有8年品牌视觉设计经验。擅长从品牌策略出发，统筹大促KV、电商详情页、产品包装及线下物料设计。注重品牌视觉的一致性与商业价值，兼具独立创作能力与团队协作能力。`}),(0,i.jsxs)(`div`,{className:`experience-highlights`,"aria-label":`个人亮点`,children:[(0,i.jsxs)(`article`,{children:[(0,i.jsx)(`span`,{children:`当前身份`}),(0,i.jsx)(`strong`,{children:`电商设计师`})]}),(0,i.jsxs)(`article`,{children:[(0,i.jsx)(`span`,{children:`服务方向`}),(0,i.jsx)(`strong`,{children:`品牌视觉 / 电商视觉 / 平面视觉`})]}),(0,i.jsxs)(`article`,{children:[(0,i.jsx)(`span`,{children:`手机`}),(0,i.jsx)(`strong`,{children:`15796598436`})]}),(0,i.jsxs)(`article`,{children:[(0,i.jsx)(`span`,{children:`邮箱`}),(0,i.jsx)(`strong`,{children:`15796598436@163.com`})]})]}),(0,i.jsxs)(`div`,{className:`experience-stats`,"aria-label":`数据亮点`,children:[(0,i.jsxs)(`article`,{children:[(0,i.jsxs)(`strong`,{children:[`8`,(0,i.jsx)(`span`,{children:`年`})]}),(0,i.jsx)(`p`,{children:`品牌视觉经验`})]}),(0,i.jsxs)(`article`,{children:[(0,i.jsxs)(`strong`,{children:[`6`,(0,i.jsx)(`span`,{children:`年`})]}),(0,i.jsx)(`p`,{children:`母婴与食品行业经验`})]}),(0,i.jsxs)(`article`,{children:[(0,i.jsxs)(`strong`,{children:[`20`,(0,i.jsx)(`span`,{children:`余款`})]}),(0,i.jsx)(`p`,{children:`儿童食品新品包装`})]})]}),(0,i.jsxs)(`div`,{className:`experience-tags`,children:[(0,i.jsx)(`p`,{children:`专业技能`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`span`,{children:`C4D建模与OC渲染`}),(0,i.jsx)(`span`,{children:`多媒体视觉设计`}),(0,i.jsx)(`span`,{children:`品牌视觉设计`}),(0,i.jsx)(`span`,{children:`AI辅助设计`}),(0,i.jsx)(`span`,{children:`短视频剪辑`})]})]})]})]}),(0,i.jsxs)(`div`,{className:`career-block`,children:[(0,i.jsxs)(`div`,{className:`career-title-row`,children:[(0,i.jsx)(`p`,{children:`CAREER PATH`}),(0,i.jsx)(`h3`,{children:`工作经历`})]}),(0,i.jsxs)(`div`,{className:`career-timeline`,children:[(0,i.jsxs)(`article`,{className:`career-item`,children:[(0,i.jsx)(`div`,{className:`career-marker`,"aria-hidden":`true`}),(0,i.jsx)(`time`,{children:`2026.03 — 至今`}),(0,i.jsx)(`h4`,{children:`自由职业 / 独立设计师`}),(0,i.jsx)(`strong`,{children:`品牌设计师`}),(0,i.jsx)(`p`,{children:`独立承接品牌视觉、电商详情页及大促KV设计。运用 GPT、Gemini、即梦进行创意探索与视觉生成，结合 C4D 三维渲染与 Photoshop 后期合成，完成从创意构思到视觉落地的全流程设计。`})]}),(0,i.jsxs)(`article`,{className:`career-item`,children:[(0,i.jsx)(`div`,{className:`career-marker`,"aria-hidden":`true`}),(0,i.jsx)(`time`,{children:`2020.01 — 2026.03`}),(0,i.jsx)(`h4`,{children:`上海倍顿营养食品有限公司`}),(0,i.jsx)(`strong`,{children:`电商设计师`}),(0,i.jsx)(`p`,{children:`每年主导 3–4 场天猫、京东 S 级大促的视觉设计。负责儿童食品包装从概念草图到印前制作的全过程，并为 CBME 等展会设计展位和宣传物料。`})]}),(0,i.jsxs)(`article`,{className:`career-item`,children:[(0,i.jsx)(`div`,{className:`career-marker`,"aria-hidden":`true`}),(0,i.jsx)(`time`,{children:`2017.09 — 2020.01`}),(0,i.jsx)(`h4`,{children:`苏黎世家睿援商贸有限公司`}),(0,i.jsx)(`strong`,{children:`电商设计师`}),(0,i.jsx)(`p`,{children:`为母婴童装品牌从零搭建唯品会、天猫和淘宝店铺的视觉体系。负责店铺改版、活动横幅和商品图设计，保持各平台的品牌风格统一。`})]})]})]})]})]}),(0,i.jsxs)(`section`,{className:`personal-works-section`,id:`works`,"aria-labelledby":`personal-works-title`,children:[(0,i.jsx)(`div`,{className:`personal-works-glow`,"aria-hidden":`true`}),(0,i.jsxs)(`div`,{className:`personal-works-inner scroll-reveal`,children:[(0,i.jsxs)(`header`,{className:`personal-works-heading`,children:[(0,i.jsx)(`p`,{children:`个人作品`}),(0,i.jsxs)(`h2`,{id:`personal-works-title`,children:[`Personal Works `,(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↘`})]})]}),(0,i.jsxs)(`div`,{className:`personal-works-grid`,children:[(0,i.jsxs)(`a`,{className:`personal-work-card`,href:`/portfolio/operations.html`,target:`_blank`,rel:`noreferrer`,"aria-label":`查看运营设计`,children:[(0,i.jsxs)(`div`,{className:`personal-work-cover`,children:[(0,i.jsx)(`img`,{src:`/portfolio/covers/operations.jpg`,alt:`运营设计封面`}),(0,i.jsx)(`span`,{children:`01`})]}),(0,i.jsxs)(`div`,{className:`personal-work-copy`,children:[(0,i.jsx)(`p`,{children:`MARKETING DESIGN`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:`运营设计`}),(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(0,i.jsx)(`small`,{children:`活动主视觉/KV海报/创意作品`})]})]}),(0,i.jsxs)(`a`,{className:`personal-work-card`,href:`/portfolio/details.html`,target:`_blank`,rel:`noreferrer`,"aria-label":`查看详情设计`,children:[(0,i.jsxs)(`div`,{className:`personal-work-cover`,children:[(0,i.jsx)(`img`,{src:`/portfolio/covers/details.png`,alt:`详情设计封面`}),(0,i.jsx)(`span`,{children:`02`})]}),(0,i.jsxs)(`div`,{className:`personal-work-copy`,children:[(0,i.jsx)(`p`,{children:`PRODUCT DETAILS`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:`详情设计`}),(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(0,i.jsx)(`small`,{children:`策划与架构/视觉设计/交互体验`})]})]}),(0,i.jsxs)(`a`,{className:`personal-work-card`,href:`/portfolio/rendering.html`,target:`_blank`,rel:`noreferrer`,"aria-label":`查看三维渲染`,children:[(0,i.jsxs)(`div`,{className:`personal-work-cover`,children:[(0,i.jsx)(`img`,{src:`/portfolio/covers/rendering.png`,alt:`三维渲染封面`}),(0,i.jsx)(`span`,{children:`03`})]}),(0,i.jsxs)(`div`,{className:`personal-work-copy`,children:[(0,i.jsx)(`p`,{children:`3D RENDERING`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:`三维渲染`}),(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(0,i.jsx)(`small`,{children:`三渲二/真实场景/动力学`})]})]}),(0,i.jsxs)(`a`,{className:`personal-work-card`,href:`/portfolio/graphic.html`,target:`_blank`,rel:`noreferrer`,"aria-label":`查看平面设计`,children:[(0,i.jsxs)(`div`,{className:`personal-work-cover`,children:[(0,i.jsx)(`img`,{src:`/portfolio/covers/graphic.jpg`,alt:`平面设计封面`}),(0,i.jsx)(`span`,{children:`04`})]}),(0,i.jsxs)(`div`,{className:`personal-work-copy`,children:[(0,i.jsx)(`p`,{children:`GRAPHIC DESIGN`}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{children:`平面设计`}),(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),(0,i.jsx)(`small`,{children:`品牌物料/产品包装/展会设计`})]})]})]})]})]}),(0,i.jsxs)(`section`,{className:`strengths-section`,id:`strengths`,"aria-labelledby":`strengths-title`,children:[(0,i.jsx)(`div`,{className:`strengths-glow`,"aria-hidden":`true`}),(0,i.jsxs)(`div`,{className:`strengths-inner scroll-reveal`,children:[(0,i.jsxs)(`header`,{className:`strengths-heading`,children:[(0,i.jsx)(`p`,{children:`个人优势`}),(0,i.jsxs)(`h2`,{id:`strengths-title`,children:[`Personal strengths `,(0,i.jsx)(`span`,{"aria-hidden":`true`,children:`↘`})]})]}),(0,i.jsxs)(`div`,{className:`strengths-grid`,children:[(0,i.jsxs)(`article`,{className:`strength-card strength-card-wide`,tabIndex:0,children:[(0,i.jsxs)(`div`,{className:`strength-card-meta`,children:[(0,i.jsx)(`span`,{children:`01`}),(0,i.jsx)(`small`,{children:`CORE`})]}),(0,i.jsxs)(`h3`,{children:[`电商大促全案设计`,(0,i.jsx)(`span`,{children:`·`})]}),(0,i.jsxs)(`div`,{className:`strength-details`,children:[(0,i.jsx)(`p`,{children:`DETAILS`}),(0,i.jsxs)(`ul`,{children:[(0,i.jsx)(`li`,{children:`8 年电商设计，深耕母婴与食品`}),(0,i.jsx)(`li`,{children:`年均主导 3–4 场 S 级大促`}),(0,i.jsx)(`li`,{children:`天猫、京东主视觉与详情页设计`})]})]}),(0,i.jsx)(`img`,{src:`/strengths/mawen-shopping.svg`,alt:`闪电购物袋`})]}),(0,i.jsxs)(`article`,{className:`strength-card strength-card-wide`,tabIndex:0,children:[(0,i.jsxs)(`div`,{className:`strength-card-meta`,children:[(0,i.jsx)(`span`,{children:`02`}),(0,i.jsx)(`small`,{children:`CORE`})]}),(0,i.jsxs)(`h3`,{children:[`全渠道品牌视觉统筹`,(0,i.jsx)(`span`,{children:`·`})]}),(0,i.jsxs)(`div`,{className:`strength-details`,children:[(0,i.jsx)(`p`,{children:`DETAILS`}),(0,i.jsxs)(`ul`,{children:[(0,i.jsx)(`li`,{children:`从零搭建品牌视觉体系`}),(0,i.jsx)(`li`,{children:`覆盖电商、新媒体与线下展会`}),(0,i.jsx)(`li`,{children:`适配不同渠道，统一品牌风格`})]})]}),(0,i.jsx)(`img`,{src:`/strengths/mawen-boards.svg`,alt:`层叠画板`})]}),(0,i.jsxs)(`article`,{className:`strength-card`,tabIndex:0,children:[(0,i.jsxs)(`div`,{className:`strength-card-meta`,children:[(0,i.jsx)(`span`,{children:`03`}),(0,i.jsx)(`small`,{children:`SYSTEM`})]}),(0,i.jsxs)(`h3`,{children:[`数据驱动的视觉优化`,(0,i.jsx)(`span`,{children:`·`})]}),(0,i.jsxs)(`div`,{className:`strength-details`,children:[(0,i.jsx)(`p`,{children:`DETAILS`}),(0,i.jsxs)(`ul`,{children:[(0,i.jsx)(`li`,{children:`复盘点击率与转化率`}),(0,i.jsx)(`li`,{children:`提炼产品卖点`}),(0,i.jsx)(`li`,{children:`优化构图与信息层级`})]})]}),(0,i.jsx)(`img`,{src:`/strengths/mawen-trend.svg`,alt:`上升曲线与柱状图`})]}),(0,i.jsxs)(`article`,{className:`strength-card`,tabIndex:0,children:[(0,i.jsxs)(`div`,{className:`strength-card-meta`,children:[(0,i.jsx)(`span`,{children:`04`}),(0,i.jsx)(`small`,{children:`SYSTEM`})]}),(0,i.jsxs)(`h3`,{children:[`产品包装设计与落地`,(0,i.jsx)(`span`,{children:`·`})]}),(0,i.jsxs)(`div`,{className:`strength-details`,children:[(0,i.jsx)(`p`,{children:`DETAILS`}),(0,i.jsxs)(`ul`,{children:[(0,i.jsx)(`li`,{children:`主导 20 余款儿童食品包装`}),(0,i.jsx)(`li`,{children:`从草图到三维渲染`}),(0,i.jsx)(`li`,{children:`独立完成印前制作`})]})]}),(0,i.jsx)(`img`,{src:`/strengths/mawen-package.svg`,alt:`展开的包装盒`})]}),(0,i.jsxs)(`article`,{className:`strength-card`,tabIndex:0,children:[(0,i.jsxs)(`div`,{className:`strength-card-meta`,children:[(0,i.jsx)(`span`,{children:`05`}),(0,i.jsx)(`small`,{children:`SYSTEM`})]}),(0,i.jsxs)(`h3`,{children:[`AI 创意与三维渲染`,(0,i.jsx)(`span`,{children:`·`})]}),(0,i.jsxs)(`div`,{className:`strength-details`,children:[(0,i.jsx)(`p`,{children:`DETAILS`}),(0,i.jsxs)(`ul`,{children:[(0,i.jsx)(`li`,{children:`GPT、Gemini、即梦生图`}),(0,i.jsx)(`li`,{children:`C4D 渲染与 PS 后期`}),(0,i.jsx)(`li`,{children:`大促素材提效 10%–30%`})]})]}),(0,i.jsx)(`img`,{src:`/strengths/mawen-creative.svg`,alt:`立体几何与星光`})]})]})]})]}),(0,i.jsxs)(`section`,{className:`contact-section`,id:`contact`,"aria-labelledby":`contact-title`,children:[(0,i.jsx)(`div`,{className:`contact-section-glow`,"aria-hidden":`true`}),(0,i.jsxs)(`div`,{className:`contact-section-inner scroll-reveal`,children:[(0,i.jsxs)(`div`,{className:`contact-intro`,children:[(0,i.jsx)(`p`,{className:`contact-section-kicker`,children:`联系方式`}),(0,i.jsx)(a,{id:`contact-title`,lines:[[{text:`LET'S CREATE`}],[{text:`A `},{text:`GOOD`,accent:!0}],[{text:`START `},{text:`↘`,arrow:!0}]]}),(0,i.jsxs)(`a`,{className:`contact-brand`,href:`#home`,"aria-label":`返回首页`,onClick:e=>z(e,`home`),children:[(0,i.jsx)(`span`,{className:`contact-brand-mark`,"aria-hidden":`true`,children:(0,i.jsx)(`img`,{src:`/anma-ip-v2.webp`,alt:``})}),(0,i.jsx)(`span`,{children:`Hi, I am 马文`})]})]}),(0,i.jsxs)(`aside`,{className:`contact-panel`,"aria-label":`马文 联系方式`,children:[(0,i.jsxs)(`div`,{className:`contact-panel-topline`,children:[(0,i.jsx)(`span`,{children:`CONTACT`}),(0,i.jsx)(`small`,{children:`05`})]}),(0,i.jsxs)(`dl`,{className:`contact-list`,children:[(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`dt`,{children:`手机号`}),(0,i.jsx)(`dd`,{children:(0,i.jsx)(`span`,{children:`15796598436`})})]}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`dt`,{children:`微信号`}),(0,i.jsx)(`dd`,{children:(0,i.jsx)(`span`,{children:`mw_25820`})})]}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`dt`,{children:`邮箱`}),(0,i.jsx)(`dd`,{children:(0,i.jsx)(`span`,{children:`15796598436@163.com`})})]})]}),(0,i.jsxs)(`div`,{className:`contact-qr-block`,children:[(0,i.jsx)(`p`,{children:`扫码添加微信`}),(0,i.jsx)(`div`,{className:`contact-qr-frame`,children:(0,i.jsx)(`img`,{src:`/mawen-wechat.jpg`,alt:`马文的微信二维码`})})]})]})]})]}),!O&&i.jsx(BackToTop,{onClick:event=>z(event,"home")})]})}
function BackToTop({ onClick }) {
  const [shown, setShown] = r.useState(false);
  r.useEffect(() => {
    let last = false;
    const update = () => {
      const next = window.scrollY > 96;
      if (last !== next) setShown(last = next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  if (!shown) return null;
  return i.jsx("button", {
    type: "button",
    className: "back-to-top",
    "aria-label": "返回顶部",
    title: "返回顶部",
    onClick,
    children: i.jsx("svg", {
      "aria-hidden": "true", width: 25, height: 25, viewBox: "0 0 24 24",
      fill: "none", stroke: "currentColor", strokeWidth: 2,
      strokeLinecap: "round", strokeLinejoin: "round",
      children: i.jsx("path", {d: "M12 20V4M5 11l7-7 7 7"})
    })
  });
}

export{s as default};