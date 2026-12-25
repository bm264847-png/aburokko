// Two pages, one visit. The About page wakes up behind the main one while the visitor
// reads, so going in and out is a soft fade between two living pages. Nothing reloads.
// Where that is not possible, the links simply open the page as usual.
// Every page exists in three languages: about.html, about-ar.html, about-tr.html.
const tongue=document.documentElement.lang==='en'?'':'-'+document.documentElement.lang
const door=(()=>{
 const inside=self.name==='inside'&&parent!==self,real=requestAnimationFrame.bind(self),root=document.documentElement
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,api={inside,real,sky:null}
 // Phones and tablets get the same picture for a fraction of the work.
 api.light=matchMedia('(hover:none) and (pointer:coarse)').matches||innerWidth<=740
 root.classList.toggle('light',api.light)
 // A page nobody sees stops drawing, and continues where it was.
 let held=null
 self.requestAnimationFrame=f=>held?held.push(f):real(f)
 const rest=()=>{if(!held){held=[];dispatchEvent(new Event('rest'))}}
 const wake=()=>{if(held){const list=held;held=null;list.forEach(f=>real(f));dispatchEvent(new Event('wake'))}}
 // The film needs the whole phone for itself. The music may go on.
 api.hold=()=>{held=held||[]};api.free=wake
 const shut=()=>{if(document.body.classList.contains('open'))document.querySelector('#toggle').click()}
 const target=e=>{
  const link=e.target.closest?.('a[href]')
  return !link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey?'':link.getAttribute('href')
 }
 if(inside){
  root.classList.add('inside')
  const tell=m=>parent.postMessage({door:m},'*')
  tell({hello:1})
  api.leave=hash=>tell({leave:hash||'#home'})
  addEventListener('click',e=>{const to=target(e);if(/^index(-\w\w)?\.html/.test(to)){e.preventDefault();api.leave(to.split('#')[1]&&'#'+to.split('#')[1])}})
  addEventListener('hush',e=>tell({hush:e.detail}))
  addEventListener('message',e=>{
   const m=e.source===parent&&e.data?.door;if(!m)return
   if(m.enter){scrollTo({top:0,behavior:'instant'});dispatchEvent(new CustomEvent('enter',{detail:m.logo}));wake()}
   if(m.rest){rest();shut()}
   if('hush' in m)dispatchEvent(new CustomEvent('hushed',{detail:m.hush}))
  })
  // The space behind both pages is drawn once, by the main page.
  let edge=0
  const look=()=>tell({sky:{y:scrollY/innerHeight,covered:scrollY<edge}})
  addEventListener('scroll',look,{passive:true})
  addEventListener('load',()=>{
   const first=document.querySelector('#start'),size=()=>{edge=first.offsetHeight-innerHeight*1.02}
   size();addEventListener('resize',size)
   const began=performance.now(),scene=document.querySelector('#scene')
   ;(function check(){
    if(scene&&!(scene.classList.contains('ready')&&document.body.classList.contains('drawn'))&&performance.now()-began<5000)return setTimeout(check,60)
    let n=4;real(function next(){if(n--)return real(next);rest();tell({ready:1})})
   })()
  })
  return api
 }
 let refused=false,greeted=false,logo=false
 const work=()=>!refused&&!api.light&&document.querySelector('#hook')&&!((navigator.deviceMemory||8)<3||navigator.connection?.saveData)
 let frame=null,ready=false,open=false,wanted=false,pushed=false,veil=null,late=0
 const tell=m=>frame?.contentWindow?.postMessage({door:m},'*')
 const load=()=>{
  if(frame||!work())return
  frame=document.createElement('iframe');frame.id=frame.name='inside';frame.title='About Ahmed Aburokko';frame.src='about'+tongue+'.html'
  frame.tabIndex=-1;frame.setAttribute('aria-hidden','true')
  // Some places do not allow a page within a page. Then the link works the plain way.
  frame.onload=()=>setTimeout(()=>{if(greeted)return;refused=true;frame.remove();if(wanted)location.assign('about'+tongue+'.html'+(logo?'#logo':''))},250)
  document.body.append(frame)
 }
 // Between the two pages lies the same deep space: one melts into it, the other comes out.
 const sky=()=>document.querySelector('#space'),moving=[]
 const fade=(el,steps,delay,duration)=>{
  if(!el)return
  const a=el.animate(steps,{delay:calm?0:delay,duration:calm?160:duration,easing:'cubic-bezier(.3,.1,.25,1)',fill:'both'});moving.push(a);return a.finished.catch(()=>{})
 }
 const settle=()=>{while(moving.length)moving.pop().cancel()}
 const scaled=(o,k)=>calm?{opacity:o}:{opacity:o,transform:'scale('+k+')'}
 const show=()=>{
  wanted=false;clearTimeout(late);open=true;settle()
  api.sky={y:scrollY/innerHeight,covered:false};rest()
  frame.classList.remove('asleep');frame.tabIndex=0;frame.removeAttribute('aria-hidden')
  root.classList.add('between');tell({enter:1,logo})
  fade(sky(),[{opacity:0},{opacity:1}],0,280)
  fade(frame,[scaled(0,1.035),scaled(1,1)],170,520).then(()=>{
   if(!open)return
   frame.classList.add('shown');root.classList.add('away');settle();veil?.remove();veil=null;shut();frame.focus({preventScroll:true})
  })
 }
 api.enter=(push=true)=>{
  if(open||wanted)return
  if(!work())return location.assign('about'+tongue+'.html'+(logo?'#logo':''))
  load();wanted=true
  if(push)try{history.scrollRestoration='manual';history.pushState({about:1},'');pushed=history.state?.about===1}catch{pushed=false}
  if(ready)return show()
  // Tapped before it was awake: the page dims until it is.
  veil=document.createElement('div');veil.id='veil';document.body.append(veil)
  late=setTimeout(()=>{if(wanted)location.assign('about'+tongue+'.html'+(logo?'#logo':''))},9000)
 }
 const close=hash=>{
  if(!open)return
  open=false;settle();root.classList.remove('away');api.sky=null
  if(hash)(document.querySelector(hash)||document.body).scrollIntoView({behavior:'instant'})
  // The main page is already moving again behind the stars when they part.
  wake()
  fade(frame,[scaled(1,1),scaled(0,1.02)],0,280)
  const done=()=>{
   if(open)return
   settle();root.classList.remove('between');frame.classList.remove('shown');frame.classList.add('asleep')
   frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');tell({rest:1})
  }
  const last=fade(sky(),[{opacity:1},{opacity:0}],210,460)
  last?last.then(done):setTimeout(done,320)
 }
 addEventListener('message',e=>{
  const m=frame&&e.source===frame.contentWindow&&e.data?.door;if(!m)return
  greeted=true
  if(m.ready){ready=true;if(wanted)show();else frame.classList.add('asleep')}
  if(m.sky&&open)api.sky=m.sky
  if('hush' in m)dispatchEvent(new CustomEvent('hushed',{detail:m.hush}))
  if(m.leave){
   close(/^#[\w-]+$/.test(m.leave)?m.leave:'#home')
   if(pushed){pushed=false;history.back()}
  }
 })
 addEventListener('hush',e=>tell({hush:e.detail}))
 addEventListener('pagehide',()=>{try{history.scrollRestoration='auto'}catch{}})
 addEventListener('popstate',e=>{
  if(open&&!e.state?.about){pushed=false;close()}
  else if(!open&&e.state?.about){pushed=true;api.enter(false)}
 })
 addEventListener('click',e=>{const to=target(e);if(/^about(-\w\w)?\.html/.test(to)&&work()){e.preventDefault();logo=/#logo/.test(to);api.enter()}})
 document.addEventListener('DOMContentLoaded',()=>{
  if(api.light||!document.querySelector('#hook')){
   // Fetched while the visitor reads, opened only when asked for.
   const near=document.querySelector('#words')
   if(near)new IntersectionObserver(([e],watch)=>{if(!e.isIntersecting||navigator.connection?.saveData)return;watch.disconnect()
    for(const [as,href] of [['document','about'+tongue+'.html'],['style','about.css?v=loop2'],['script','aura.js?v=8'],['script','glass.js?v=12'],['script','blaze.js?v=fire8'],['script','about.js?v=16'],['script','assets/ember.js?v=4']]){const l=document.createElement('link');l.rel='prefetch';l.as=as;l.href=href;document.head.append(l)}
   },{rootMargin:'60% 0px'}).observe(near)
   return
  }
  if(!work())return
  if(history.state?.about)try{history.replaceState(null,'')}catch{}
  // Wake it only in a quiet moment, shortly before it is needed.
  let moved=0,near=false
  addEventListener('scroll',()=>{moved=performance.now()},{passive:true})
  const quietly=()=>{
   if(frame)return
   if(!near||performance.now()-moved<450||document.readyState!=='complete'||document.querySelector('.stage.playing'))return void(near&&setTimeout(quietly,200))
   self.requestIdleCallback?requestIdleCallback(load,{timeout:900}):load()
  }
  new IntersectionObserver(([e])=>{const was=near;near=e.isIntersecting;if(near&&!was)quietly()},{rootMargin:'90% 0px'}).observe(document.querySelector('#hook'))
  document.querySelector('#toggle').addEventListener('click',()=>setTimeout(load,800))
 })
 return api
})();
// The header and reveal use the same interwoven vector.
(()=>{
 const brand=document.querySelector('.brand'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const art=brand.innerHTML,early='early' in document.currentScript.dataset // cover the loading, do not wait for it
 if(reduced)return
 function thread(el){
  const order=[6,7,5,5,3,4,2,4,5,7,6,5,3,2,1,1,0,0,0]
  el.querySelectorAll('path').forEach((line,i)=>{
   line.style.setProperty('--delay',order[i]*68+'ms')
   line.style.setProperty('--angle',(i%2?-1:1)*(order[i]*2+7)+'deg')
   line.style.setProperty('--lift',i<7?'-7%':'7%')
  })
 }
 thread(brand)
 addEventListener('pageshow',()=>document.body.classList.remove('departing'))
 addEventListener('click',e=>{
 let link=e.target.closest('a[href]')
 if(!link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!link.getAttribute('href').match(/^(about|index|websites|english|play)(-\w\w)?\.html/))return
 e.preventDefault();document.body.classList.add('departing')
 setTimeout(()=>location.assign(link.href+(link.hash||!/about(-\w\w)?\.html$/.test(link.href)?'':'#start')),390)
 })
 let rest,replay=()=>{brand.classList.remove('spin');void brand.offsetWidth;brand.classList.add('spin');clearTimeout(rest);rest=setTimeout(()=>brand.classList.remove('spin'),1500)}
 // On phones the floating logo moves in one shared step, so the screen can rest in between.
 if(door.light&&!reduced)setInterval(()=>{
  if(document.hidden||brand.classList.contains('spin')||document.body.classList.contains('riding'))return
  for(const a of brand.getAnimations({subtree:true}))if(/^logo/.test(a.animationName)){if(a.playState!=='paused')a.pause();a.currentTime=performance.now()}
 },50)
 brand.onpointerenter=brand.onfocus=replay
 brand.onpointermove=e=>{let r=brand.getBoundingClientRect();brand.style.transform='perspective(130px) rotateY('+((e.clientX-r.left)/r.width-.5)*26+'deg)'}
 brand.onpointerleave=()=>brand.style.transform=''
 if(!document.documentElement.classList.contains('cosmic')||door.inside||location.hash||performance.getEntriesByType('navigation')[0]?.type==='back_forward'||/(about|index|websites|english|play)(-\w\w)?\.html$/.test(document.referrer))return
 function reveal(){
 const splash=document.createElement('div')
 splash.className='splash';splash.innerHTML='<div class="lock spin">'+art+'<div class="waves"><i></i><i></i><i></i></div></div><div class="signature">Ahmed Aburokko</div><button>'+TXT.skip+'</button>'
 document.body.append(splash)
 let lock=splash.querySelector('.lock')
 thread(lock)
 let close=()=>{splash.remove();document.removeEventListener('keydown',keyboard);removeEventListener('wheel',close)}
 function keyboard(e){if(['Escape','Tab','Enter',' '].includes(e.key))close()}
 document.addEventListener('keydown',keyboard);addEventListener('wheel',close,{passive:true});splash.onpointerdown=close;splash.querySelector('button').onclick=close
 const began=performance.now(),lift=()=>{
 if(!splash.isConnected)return
 // On the opening, wait for the scene behind the logo, but never for long.
 if(document.documentElement.classList.contains('cosmic')&&!(typeof being!=='undefined'&&being.ready)&&performance.now()-began<6500)return setTimeout(lift,120)
 // The opening crushes the logo into its own pupil and explodes into the page.
 if(typeof being!=='undefined'&&being.collapse?.(close)){splash.classList.add('lift','crushed');setTimeout(close,3200);return}
 let r=brand.getBoundingClientRect(),l=lock.getBoundingClientRect()
 let dx=r.x+r.width/2-l.x-l.width/2,dy=r.y+r.height/2-l.y-l.height/2
 splash.classList.add('lift')
 lock.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale('+r.width/l.width+')',color:getComputedStyle(brand).color}],{duration:810,easing:'cubic-bezier(.76,0,.18,1)',fill:'forwards'}).onfinish=close
 }
 setTimeout(lift,2300)
 }
 if(document.readyState==="loading"&&!early)document.addEventListener("DOMContentLoaded",reveal,{once:true});else reveal()
})()