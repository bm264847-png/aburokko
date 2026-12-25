// What the main page's scripts share.
const T=THREE,$=s=>document.querySelector(s),home=$('#home'),PI=Math.PI,{sin,cos,pow}=Math,V=T.Vector3
let renderer=true,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const settled=new Promise(r=>document.readyState==='complete'?r():addEventListener('load',r,{once:true}))
// Behind the glass waits the ride through the black hole, on the Play page. Its files are fetched as soon as somebody touches the glass.
let ahead=false
const prepare=()=>{if(ahead)return;ahead=true;for(const f of ['play'+tongue+'.html','assets/wardrobe.js?v=2','assets/moves.js?v=1','fall.js?v=6','descent.js?v=6','assets/fall/'+(innerWidth/innerHeight>.86?'wide':'tall')+'.webp?v=2']){const l=document.createElement('link');l.rel='prefetch';l.href=f;document.head.append(l)}},
 depart=()=>{const dark=document.createElement('div');dark.id='plunge';dark.innerHTML='<i></i>';document.body.append(dark);addEventListener('pageshow',()=>dark.remove(),{once:true});location.assign('play'+tongue+'.html#dive')}
// His figure under the showcase is fetched shortly before the showcase comes into view.
const dressed=settled.then(()=>new Promise((ok,no)=>new IntersectionObserver(([e],watch)=>{
 if(!e.isIntersecting)return
 watch.disconnect();const s=document.createElement('script');s.src='assets/wardrobe.js?v=2';s.onload=()=>ok(wardrobe);s.onerror=no;document.body.append(s)
},{rootMargin:'130% 0px'}).observe($('#work'))))
