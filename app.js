document.body.classList.add('dark')
const dialog=$('dialog'),detail=$('#detail')

function showProject({name,status,description,image,url}){
 detail.innerHTML='<img src="'+image+'" alt="'+name+' homepage"><article><small>'+status+'</small><h2>'+name+'</h2><p>'+description+'</p>'+(!url?'':'<a class="pill" target="_blank" rel="noopener" href="'+url+'">Visit site ↗</a>')+'</article>'
 dialog.showModal()
}
projects.forEach(item=>{
 const {name,status,image,url}=item,card=document.createElement(url?'a':'button')
 card.className='card'
 card.innerHTML='<span class="media"><img src="'+image+'" alt="'+name+' homepage"></span><strong>'+name+'</strong><small>'+status+(url?' · Click to visit':'')+'</small>'
 if(url){card.href=url;card.target='_blank';card.rel='noopener'}
 else card.onclick=()=>showProject(item)
 $('.grid').append(card)
})
$('.close').onclick=()=>dialog.close()
dialog.onclose=()=>{let video=$('#detail video');if(video){video.ontimeupdate=null;video.pause()}detail.replaceChildren();detail.className=''}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const menu=$('nav'),toggle=$('#toggle')
function toggleMenu(){let b=document.body.classList.toggle('open');menu.inert=!b;toggle.setAttribute('aria-expanded',b)}
toggle.onclick=toggleMenu
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.inert)toggleMenu()})
$('#copy').onclick=async function(){let old=this.textContent;try{await navigator.clipboard.writeText('ahmedaburokko@gmail.com');this.textContent='Email copied ✓';setTimeout(()=>this.textContent=old,1600)}catch{location.href='mailto:ahmedaburokko@gmail.com'}}
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{reduce=e.matches;stop()})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12})
const media=document.querySelectorAll('.media,.portrait')
media.forEach(el=>io.observe(el))
function resize(){
 // On a phone the address bar slides away while scrolling. That is not a new size.
 if(w===innerWidth&&h===stage.offsetHeight)return false
 w=innerWidth;h=stage.offsetHeight;aspect=w/h;mobile=w<=740
 if(!renderer)return true
 renderer.setPixelRatio(Math.min(door.light?1.2:1.5,devicePixelRatio,1700/w));renderer.setSize(w,h,false)
 cam.aspect=aspect;cam.updateProjectionMatrix()
 return true
}
resize();addEventListener('resize',()=>{if(resize()&&renderer&&ready)cutGlass()})
addEventListener('pointermove',e=>{
 pointer.set(e.clientX/w*2-1,1-e.clientY/h*2)
 voyager.look()
})
// The journey plays on request, in place. The page never scrolls through it.
const beats=[[0,0],[1.6,.166],[6.2,.3],[16,.47],[20,.53],[24.5,.6],[34,.765],[36,.81],[39.2,.902],[40.8,.925],[46.2,1]],finish=46.2
let playing=false,run=0,steady=false,landing=null,progress=0,prev=0
function beat(s){
 const i=Math.max(1,beats.findIndex(b=>b[0]>=s)),[a,p]=beats[i-1],[b,q]=beats[i]
 return p+(q-p)*(s-a)/(b-a)
}
function stop(){playing=false;landing=null}
function play(){
 if(run>=finish)run=0
 playing=true;steady=true;landing=null
}
$('#coolHere').onclick=()=>{run=0;scrollTo({top:journey.offsetTop,behavior:reduce?'instant':'smooth'});play()}
// The glass gave way: black for a moment, and you are already falling.
function depart(){
 if(renderer&&!ready)cutGlass()
 const gate=document.createElement('div');gate.id='gate';gate.className='through';gate.style.background='#000';document.body.append(gate)
 run=reduce||fallback?0:1.6;progress=beat(run);scrollTo({top:journey.offsetTop,behavior:'instant'});play()
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  document.body.classList.remove('departing')
  gate.animate([{opacity:1},{opacity:0}],{duration:900,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>gate.remove()
 }))
}
// Any scroll by the visitor takes over from the final step to Contact.
for(let evt of ['wheel','touchmove','keydown'])addEventListener(evt,()=>{steady=false;landing=null},{passive:true})
document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
 e.preventDefault();stop();if(!menu.inert)toggleMenu()
 $(link.hash).scrollIntoView({behavior:reduce?'instant':'smooth'})
})
// The living logo borrows the journey's graphics surface, just before the journey draws its own picture.
let atom=null,drawn=0,seenAt=-1
if(renderer)new IntersectionObserver(([e],watch)=>{if(e.isIntersecting){watch.disconnect();atom=logoAtom.show($('#atom'),renderer)}},{rootMargin:'60% 0px'}).observe($('#hook'))
else $('#hook .atom').innerHTML=$('.brand').innerHTML
// The games wait behind their buttons and open over the page.
const room=id=>{for(const r of document.querySelectorAll('dialog.room[open]'))r.close();const r=$('#'+id);r.showModal();r.scrollTop=0}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>room(b.dataset.room))
document.querySelectorAll('dialog.room').forEach(r=>{r.querySelector('.close').onclick=()=>r.close()})
function frame(ms){
 requestAnimationFrame(frame)
 let t=reduce?0:ms*.001,dt=Math.min(.06,(ms-prev)/1000);prev=ms
 atom?.(ms)
 if(playing){
  run=Math.min(finish,run+dt)
  if(run===finish){
   playing=false
   if(steady&&Math.abs(scrollY-journey.offsetTop)<h*.1)landing=ms
  }
 }
 if(landing!==null){
  // The page drops with him and is still when his shoes hit the floor.
  const k=Math.min(1,(ms-landing)/1240)
  scrollTo({top:journey.offsetTop+k*k*k*(k*(6*k-15)+10)*h,behavior:'instant'})
  if(k===1)landing=null
 }
 let y=scrollY,d=y-journey.offsetTop
 mouse.lerp(pointer,1-Math.exp(-dt*6))
  if(y<h){being.frame(dt,y/h)}
 else if(d>-h&&d<h){
 if(renderer&&canvas.parentNode!==stage)stage.append(canvas)
 const target=beat(run)
 progress+= (target-progress)*(reduce?1:1-Math.exp(-dt*12))
 // Before anyone asks for the journey its little screen only smoulders. That needs few pictures.
 if(!door.light||playing||run>0||landing!==null||Math.abs(target-progress)>.0004||scrollY!==seenAt||ms-drawn>90){drawn=ms;seenAt=scrollY;drawFlight(progress,t)}
 const controls=$('.hud'),fade=smooth(.05,.26,d/h)
 stage.classList.toggle('playing',run>0&&fade<1)
 controls.style.opacity=1-fade
 }else {if(run&&landing===null&&!(playing&&steady)){stop();run=0}progress=beat(run);$('#within').style.visibility='hidden';stage.classList.remove('playing')}
 voyager.frame(progress,d,t,reduce,landing!==null)
 if(!reduce&&!door.light)for(let el of media){let r=el.getBoundingClientRect();if(r.bottom>0&&r.top<h)el.style.translate='0 '+((r.top+r.height/2-h/2)/h*2.5)+'%'}
}
requestAnimationFrame(frame)
// Prepare the journey quietly once the opening has settled, one piece at a time, so nothing ever freezes.
let ready=false,preparing=null
function prepare(){
 return preparing||=(async()=>{
  if(!renderer)return
  const spare=new T.WebGLRenderTarget(2,2,{depthBuffer:false}),rest=()=>new Promise(r=>setTimeout(r,60))
  // A picture drawn for later use needs its own build of each program.
  const build=(scene,into)=>{renderer.setRenderTarget(into?spare:null);const done=renderer.compileAsync(scene,cam);renderer.setRenderTarget(null);return done}
  try{for(const [s,into] of [[sky,1],[wraith.scene,1],[wraith.scene,0],[glass.whole,0],[glass.broken,0]]){await build(s,into);await rest()}}catch{}
  await actor.posed;await rest();voyager.warm();await rest()
  spare.dispose();cutGlass();await rest();ready=true
  if(scrollY<journey.offsetTop-h)drawFlight(0,0)
 })()
}
// On a phone it waits until the visitor comes near it, or puts a finger on the glass.
if(door.light)new IntersectionObserver(([e],watch)=>{if(e.isIntersecting){watch.disconnect();setTimeout(prepare,250)}},{rootMargin:'40% 0px'}).observe(journey)
else if(scrollY>h*.5||location.hash)prepare();else{addEventListener('scroll',prepare,{once:true,passive:true});settled.then(()=>setTimeout(prepare,reduce?600:7500))}
$('#home h1').onclick=()=>{if(reduce)return;const name=$('.name');name.replaceWith(name.cloneNode(true))}
