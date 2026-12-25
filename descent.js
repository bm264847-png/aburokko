document.body.classList.add('dark')
const dialog=$('dialog'),detail=$('#detail')
$('.close').onclick=()=>dialog.close()
dialog.onclose=()=>{detail.replaceChildren();detail.className=''}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const menu=$('nav'),toggle=$('#toggle')
function toggleMenu(){let b=document.body.classList.toggle('open');menu.inert=!b;toggle.setAttribute('aria-expanded',b)}
toggle.onclick=toggleMenu
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.inert)toggleMenu()})
$('#copy').onclick=async function(){let old=this.textContent;try{await navigator.clipboard.writeText('ahmedaburokko@gmail.com');this.textContent=TXT.copied;setTimeout(()=>this.textContent=old,1600)}catch{location.href='mailto:ahmedaburokko@gmail.com'}}
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{reduce=e.matches;stop()})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12})
const media=document.querySelectorAll('.media,.portrait')
media.forEach(el=>io.observe(el))
// The small screen, measured without the address bar, so nothing jumps when the bar slides away.
const tall=document.createElement('i');tall.id='tall';document.body.append(tall)
const lead=$('#lead'),bezel=$('#tablet'),title=$('#within'),words=[...title.children],hud=$('.hud'),pauseKey=$('#hold')
let low=0,berth,aim
// The small screen takes the room the words leave it, in any language and under any banner.
function measure(gently){
 const land=!mobile||w>h,head=$('header'),under=head.offsetTop+head.offsetHeight+10,was=lead.hidden;lead.hidden=false
 const at=land?(low<560?.2:.27)*low:Math.max(.12*low,under),from=land?under:at+lead.offsetHeight+16,to=low-(land?20:30);lead.hidden=was
 const H=Math.max(120,Math.min(low*(land?.66:.42),w*(land?.5:1.08),(to-from)/1.052))
 aim={land,at,H,cy:land?Math.max(low*.56,from+H*.526):(from+to)/2}
 if(gently!==true||!berth||berth.land!==land)berth={...aim}
}
function resize(){
 // On a phone the address bar slides away while scrolling. That is not a new size.
 if(w===innerWidth&&h===stage.offsetHeight)return false
 w=innerWidth;h=stage.offsetHeight;low=tall.offsetHeight||h;aspect=w/h;mobile=w<=740
 cam.aspect=aspect;cam.updateProjectionMatrix()
 if(renderer){renderer.setPixelRatio(Math.min(door.light?1.5:1.5,devicePixelRatio,1900/w));renderer.setSize(w,h,false)}
 if(!run)choose()
 measure();return true
}
const shake=document.createElement('div');shake.id='tremble';shake.append(fall)
canvas.hidden=true;stage.prepend(shake,canvas)
addEventListener('pointermove',e=>{pointer.set(e.clientX/w*2-1,1-e.clientY/h*2);voyager.look()})

// ---- One clock: the seconds of the fall -------------------------------------------------
const CALM=38.3
let playing=false,run=0,steady=false,landing=null,progress=0,prev=0,burst=false,screenBox=null,stuck=0
function beat(s){
 const i=Math.max(1,beats.findIndex(b=>b[0]>=s)),[a,p]=beats[i-1],[b,q]=beats[i]
 return p+(q-p)*(s-a)/(b-a)
}
const aside=document.createElement('p');aside.id='aside';aside.setAttribute('aria-live','polite');stage.append(aside)
// The words play a game with whoever reads them, and each one lands where the picture turns hardest.
// From, to, how it moves, its color, and the color it drifts to while it is being read.
const lines=[
 [4.75,5.82,'big','#fff7ee'],[5.94,7.5,'big hit','#ff6a2a'],[7.85,9.15,'','#fff7ee'],
 [10.95,12.75,'','#a9d4ff'],[13.15,15,'','#a9d4ff','#fff7ee'],
 [15.5,16.9,'big calm','#ffd08a'],[17.2,18.1,'big sink','#f0a552'],[18.35,19.25,'big sink less','#c9702c'],[20.2,21.35,'big hit','#fff'],
 [21.9,24.35,'','#fff7ee'],[24.68,25.9,'big pop','#4aa3ff'],[25.95,26.95,'big pop','#ff3b30'],[27,27.9,'big pop','#43e08c'],[27.95,28.8,'big pop','#4aa3ff'],
 [29.2,32,'','#fff7ee','#ff7a3c'],[32.2,34.45,'','#ff7a3c'],
 [34.8,36.05,'big sink','#ff9a4d'],[36.35,38.1,'','#e6f2ff'],[38.55,40.55,'','#fff7ee'],[43.9,46.05,'','#fff7ee']
].map((l,i)=>[...l.slice(0,4),l[4]||l[3],TXT.play.fall[i]])
let said=-1
function speak(p){
 const i=run?lines.findIndex(([a,b])=>run>=a&&run<b):-1,l=lines[i]
 if(l&&i!==said){
  said=i;aside.className=l[2];aside.innerHTML=l[5];aside.style.transition='none';aside.style.color=l[3];void aside.offsetWidth
  aside.style.transition='';aside.style.setProperty('--read',(l[1]-l[0]-.5).toFixed(2)+'s');aside.style.color=l[4]
 }else if(!run)said=-1
 aside.classList.toggle('on',!!l);stage.classList.toggle('speaking',!!l&&!l[2]&&p<.92)
 stage.classList.toggle('ending',p>.96)
}
// The screen blinks by itself, and behind the lid the world has changed.
const lids=document.createElement('div');lids.id='lids';lids.setAttribute('aria-hidden','true');lids.append(document.createElement('i'),document.createElement('i'));stage.append(lids)
const blinks=[[5.86,6.14],[24.56,24.98],[34.7,35.2]]
function blink(){
 let k=0;if(run&&run<BREAK&&!reduce)for(const [a,b] of blinks)k=Math.max(k,run<a?smooth(a-.13,a,run):1-smooth(b,b+.24,run))
 lids.style.visibility=k>0?'visible':'hidden'
 if(k>0){const y=((1-k)*101).toFixed(1);lids.children[0].style.transform='translateY(-'+y+'%)';lids.children[1].style.transform='translateY('+y+'%)'}
}
const dress=(el,css)=>{if(el.worn!==css)el.style.cssText=el.worn=css}
const entrance={layout(p){
 const lift=smooth(.004,.068,p),open=reduce?Number(p>.121):smooth(.05,.166,p),{land,H,cy}=berth,W=H*(land?.66:.74)
 const cx=w*(.5+(land?(document.dir==='rtl'?-.24:.24):0)*(1-(land?Math.max(lift,open):open)))
 const width=W+(w-W)*open,height=H+(h-H)*open,y=cy+(h/2-cy)*open,rim=H*.026*(1-open),round=H*.06*(1-open),x=cx-width/2,top=y-height/2
 dress(shake,'left:'+x.toFixed(1)+'px;top:'+top.toFixed(1)+'px;width:'+width.toFixed(1)+'px;height:'+height.toFixed(1)+'px;border-radius:'+round.toFixed(1)+'px')
 bezel.hidden=open>=1;lead.hidden=open>=.98
 dress(bezel,'--edge:'+(round+rim)+'px;left:'+(x-rim)+'px;top:'+(top-rim)+'px;width:'+(width+2*rim)+'px;height:'+(height+2*rim)+'px')
 lead.style.transform='translateY('+(berth.at-1.02*low*lift)+'px)';lead.style.opacity=1-smooth(.02,.06,p)
 stage.classList.toggle('opening',p<.29)
 // "What if you could step inside?" And he does: the words fly past on both sides.
 const seen=p>.161&&p<.262;title.style.visibility=seen?'visible':'hidden'
 if(seen){
  const zoom=reduce?0:smooth(.2,.262,p);title.style.opacity=1-smooth(.236,.26,p)
  title.style.transform='translate(-50%,-50%) scale('+Math.min(9,1/(1-.93*zoom)).toFixed(3)+')'
  words.forEach((el,i)=>{const a=smooth(.162+i*.009,.19+i*.009,p);el.style.opacity=a;el.style.transform=reduce?'none':'translateY('+((1-a)*.72).toFixed(3)+'em)'})
 }
 return {cx,cy:y,width,height}
}}
// Gravity takes hold of the screen itself. It grows until the horizon, lets go in the dark, comes back among the threads,
// and strikes twice with the glass. The rhythm is that of the first ride.
function gravity(p,t){
 if(reduce)return [0,0,0]
 const breath=run<BREAK?.72+.5*Math.sin(2*Math.PI*(.40*(run-6)+.0055*(run-6)*(run-6))):1,pull=breath*(.0058*smooth(.34,.485,p)*(1-smooth(.488,.505,p))+.0062*smooth(.53,.56,p)*(1-smooth(.59,.62,p))+.0040*smooth(.745,.775,p)*(1-smooth(.80,.835,p))+.0017*smooth(.34,.42,p)*(1-smooth(.86,.9,p)))+.010*Math.exp(-Math.max(0,p-.902)*330)*(p>=.902)
 const sx=Math.sin(t*71+p*900)+.45*Math.sin(t*113+2),sy=Math.cos(t*83+p*700)+.45*Math.sin(t*127+1)
 return [sx*pull*h*.8,sy*pull*h*.8,Math.sin(t*59)*pull*34]
}
// ---- The glass gives way to light, and the light to the page --------------------------
if(renderer)renderer.autoClear=false
const dawn=document.createElement('div');dawn.id='dawn';stage.append(dawn)
const stop_=(r,at,c)=>c+' '+Math.max(0,r+at).toFixed(1)+'%'
function opens(p){
 const white=smooth(.9195,.925,p),clear=smooth(.9275,.957,p),on=white>0&&clear<1;dawn.style.visibility=on?'visible':'hidden'
 if(!on)return
 const r=clear*175-30;dawn.style.opacity=white
 dawn.style.background=clear>0?'radial-gradient(circle farthest-side at 50% 46%,'+[stop_(r,0,'#ff7a3c00'),stop_(r,9,'#e2571f66'),stop_(r,17,'#ff9a5ccc'),stop_(r,26,'#ffd9b0'),stop_(r,38,'#fff7ea')]+')':'#fff7ea'
}
// He steps out of the light, near at first, and settles into the page's own measure.
function emerge(p,t){
 const k=smooth(.925,.972,p),z=1.55+(1-1.55)*k,dpr=renderer.getPixelRatio()
 renderer.setRenderTarget(null);renderer.setViewport(0,0,w,h);renderer.setClearColor(0,0);renderer.clear()
 if(p<.976&&actor.ready)wraith.draw(p,t,{x:w/2,y:h/2+h*.05*(1-k),w:w*z,h:h*z},{x:w/2,y:h/2,w,h},null,dpr)
}
// ---- What is on the screen now --------------------------------------------------------
function draw(p,t){
 screenBox=entrance.layout(p);speak(p);blink()
 const [x,y,r]=gravity(p,t),live=run>0&&p<.925,edge=reduce||!live?1:1+.034*smooth(.32,.40,p)
 fall.style.transform=x||y||edge>1?'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+r.toFixed(3)+'deg) scale('+edge.toFixed(4)+')':'none'
 stage.style.background=p>.15&&p<.925?'#000':'none'
 const over=p>=.925
 opens(p)
 if(over&&!burst){burst=true;fall.pause();if(renderer&&!reduce)canvas.hidden=false;crash('burst')}
 if(over){shake.style.visibility='hidden';if(renderer&&!reduce)emerge(p,t)}
 else if(burst){burst=false;canvas.hidden=true;shake.style.visibility=''}
 hud.style.setProperty('--gone',Math.min(1,run/BREAK).toFixed(3))
}
function stop(){playing=false;landing=null;fall.pause();tell()}
function rewind(){stop();run=0;try{if(fall.currentTime)fall.currentTime=0}catch{}burst&&draw(0,0)}
const tell=()=>{stage.classList.toggle('auto',playing);pauseKey.setAttribute('aria-label',playing?pauseKey.dataset.pause:pauseKey.dataset.play)}
function play(){
 if(run>=finish)rewind()
 // Whoever asked for less motion skips the spinning fall and gets the still part: the hand, the glass, the light.
 if(reduce&&run<CALM){run=CALM;try{fall.currentTime=CALM}catch{}}
 playing=true;steady=true;landing=null;tell()
 if(run<BREAK){fall.preload='auto';const go=fall.play();go?.catch(e=>{if(e.name!=='AbortError'&&playing){stop()}})}
}
pauseKey.onclick=()=>playing?stop():play()
// ---- Ready before he falls ------------------------------------------------------------
let ready=false,preparing=null
function prepare(){
 return preparing||=(async()=>{
  fall.preload='auto'
  if(!renderer)return
  const spare=new T.WebGLRenderTarget(2,2,{depthBuffer:false}),rest=()=>new Promise(r=>setTimeout(r,60))
  const build=scene=>renderer.compileAsync(scene,cam)
  await actor.posed;await rest()
  try{await build(wraith.scene);await rest()
   // The outline is drawn into a picture of its own, and that needs its own build.
   renderer.setRenderTarget(spare);await build(wraith.scene);renderer.setRenderTarget(null)
   if(actor.ready)wraith.draw(.94,0,{x:w/2,y:h/2,w,h},{x:w/2,y:h/2,w,h},spare,1)}catch{}
  await rest();voyager.warm();spare.dispose();ready=true
 })()
}
const loaded=new Promise(r=>{if(fall.readyState>3)r();else fall.addEventListener('canplaythrough',r,{once:true});fall.addEventListener('error',r,{once:true})})
const patience=()=>Promise.race([Promise.all([prepare(),loaded]),new Promise(r=>setTimeout(r,9000))])
const cool=$('#coolHere'),hint=cool.querySelector('small')
cool.onclick=()=>{
 roar.wake();if(cool.classList.contains('wait'))return
 // The tap itself opens the way for the video. It starts for good once enough of it is here.
 fall.preload='auto';if(fall.readyState<3){fall.load();fall.play()?.then(()=>{if(!playing){fall.pause();fall.currentTime=0}}).catch(()=>{})}
 const go=()=>{run=0;scrollTo({top:journey.offsetTop,behavior:reduce?'instant':'smooth'});play()}
 if(ready&&fall.readyState>3||!renderer&&fall.readyState>3)return go()
 const say=hint.textContent;hint.textContent=TXT.play.hold;cool.classList.add('wait')
 patience().then(()=>{hint.textContent=say;cool.classList.remove('wait');go()})
}
setTimeout(()=>{if(cool.classList.contains('early')){cool.classList.remove('early');cool.onclick()}})
for(let evt of ['wheel','touchmove','keydown'])addEventListener(evt,()=>{steady=false;landing=null},{passive:true})
document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
 e.preventDefault();stop();if(!menu.inert)toggleMenu()
 $(link.hash).scrollIntoView({behavior:reduce?'instant':'smooth'})
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()})
// The living logo borrows the graphics surface. The games wait behind their buttons and open over the page.
let atom=null
const living=()=>{if(renderer)atom||=logoAtom.show($('#atom'),renderer);else $('#atom')?.replaceWith($('.brand svg').cloneNode(true))}
const room=id=>{for(const r of document.querySelectorAll('dialog.room[open]'))r.close();const r=$('#'+id);r.showModal();r.scrollTop=0}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{if(b.dataset.room==='storyRoom')living();room(b.dataset.room)})
document.querySelectorAll('dialog.room').forEach(r=>{r.querySelector('.close').onclick=()=>r.close()})
resize();addEventListener('resize',()=>{resize()});document.fonts.ready.then(measure)
addEventListener('words',()=>setTimeout(measure,420,true))
let shownAt=0,held=-1
function frame(ms){
 requestAnimationFrame(frame)
 let t=reduce?0:ms*.001,dt=Math.min(.06,(ms-prev)/1000);prev=ms
 atom?.(ms)
 if(playing){
  if(run<BREAK){
   // The film leads. Between two of its reports the clock runs on by itself, so nothing ticks.
   const now=fall.currentTime;if(!fall.paused&&fall.readyState>2){run+=dt;if(Math.abs(now-run)>.12)run=now;else run+=(now-run)*.08;stuck=0}else stuck+=dt
   if(now!==held)held=now
   if(run>=BREAK-.02||fall.ended||now>=BREAK-.03)run=BREAK
  }else run=Math.min(finish,run+dt)
  if(run>=finish){run=finish;playing=false;tell();if(steady&&Math.abs(scrollY-journey.offsetTop)<h*.1)landing=ms}
 }
 stage.classList.toggle('waiting',stuck>.5)
 roar.follow(run,playing&&!fall.paused&&run<BREAK||playing&&run>=BREAK)
 if(landing!==null){
  // The page drops with him and is still when his shoes hit the floor.
  const k=Math.min(1,(ms-landing)/1240);scrollTo({top:journey.offsetTop+k*k*k*(k*(6*k-15)+10)*(contact.offsetTop-journey.offsetTop),behavior:'instant'});if(k===1)landing=null
 }
 mouse.lerp(pointer,1-Math.exp(-dt*6))
 const d=scrollY-journey.offsetTop
 for(const k of ['at','H','cy'])berth[k]+=(aim[k]-berth[k])*(reduce?1:1-Math.exp(-dt*9))
 if(d>-h&&d<h){
  progress=beat(run);const fade=smooth(.05,.26,d/h)
  if(playing||run||ms-shownAt>50){shownAt=ms;draw(progress,t)}
  stage.classList.toggle('playing',run>0&&fade<1&&run<finish);hud.style.opacity=1-fade
  document.body.classList.toggle('riding',run>1.6&&run<BREAK)
 }else{if(run&&landing===null&&!(playing&&steady))rewind();progress=beat(run);title.style.visibility='hidden';stage.classList.remove('playing');document.body.classList.remove('riding')}
 // He belongs to the film until the glass breaks. Then he comes down onto the page.
 voyager.frame(progress<.925?.5:progress,d,t,reduce,landing!==null)
 if(!reduce&&!door.light)for(let el of media){let r=el.getBoundingClientRect();if(r.bottom>0&&r.top<h)el.style.translate='0 '+((r.top+r.height/2-h/2)/h*2.5)+'%'}
}
const contact=$('#contact')
requestAnimationFrame(frame)
settled.then(()=>setTimeout(prepare,thin?2500:500))
// Whoever broke the glass on the main page is already falling.
if(diving){
 const dark=document.createElement('div');dark.id='plunge';dark.setAttribute('role','status');dark.innerHTML='<i aria-hidden="true"></i><p>'+TXT.play.hold+'</p>';document.body.append(dark)
 try{history.scrollRestoration='manual';history.replaceState(null,'',location.pathname)}catch{}
 patience().then(()=>{try{fall.currentTime=1.6}catch{}run=reduce?0:1.6;scrollTo({top:journey.offsetTop,behavior:'instant'});play();document.body.classList.remove('departing');dark.animate([{opacity:1},{opacity:0}],{duration:900,easing:'ease-in-out',fill:'both'}).onfinish=()=>dark.remove()})
}
