const profiles=[
 ['Web designer','What do your visitors <strong>actually come for</strong>? A course, a table, a <strong>first lesson</strong>? I design the page around that decision. Then we can talk about making the logo bigger.'],
 ['Software team manager','Is your team <strong>stuck on a decision</strong>, or just on its ninth meeting about it? I manage the software team at Istanbul Consulting Group (ICG) and study software engineering. I can help you <strong>weigh the options</strong> and <strong>plan the next build</strong>.'],
 ['English teacher & communication coach','Which <strong>conversation</strong> are you avoiding right now? Bring that one. I draw on <strong>almost a decade</strong> of teaching English and my experience in <strong>sales</strong> to help you practice it.'],
 ['Photographer','What does your <strong>profile picture</strong> say about you? People often see it <strong>before they read a word</strong>. If yours is cropped from a wedding, we should talk.']
]
const skills=[
 ['Web design','Page structure','Visual design','Interaction design','Development'],
 ['Technology','Software engineering','Team management','AI workflows','AI training'],
 ['Coaching','English conversation','Business English','Communication skills','Sales conversations'],
 ['Photography','Portraits','Light','Composition','Visual storytelling']
]
let slide=0,changed=-2000,prev=0,p=0,drag=null
const profile=$('#profile'),header=$('header')
function change(n){
 slide=(slide+n+profiles.length)%profiles.length;changed=performance.now()
 $('#initial').textContent=profiles[slide][0][0]
 $('#role').textContent=profiles[slide][0];$('#bio').innerHTML=profiles[slide][1]
 $('#number').textContent='[[ 00'+(slide+1)+' / 004 ]]'
 if(!quiet)$('.caption').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:420})
}
change(0)
profile.onpointerdown=e=>{if(!e.target.closest('.switch')){drag=[e.clientX,e.clientY];profile.setPointerCapture(e.pointerId)}}
profile.onpointerup=e=>{if(!drag)return;let dx=e.clientX-drag[0];if(Math.abs(e.clientY-drag[1])<60)change(Math.abs(dx)>25?-Math.sign(dx):e.clientX<W/2?-1:1);drag=null}
profile.onpointercancel=()=>drag=null


$('#left').onclick=()=>change(-1);$('#right').onclick=()=>change(1)
addEventListener('keydown',e=>{if(p>.8&&scrollY<$('#start').offsetHeight-H*.7&&e.key.startsWith('Arrow')&&['Left','Right'].includes(e.key.slice(5)))change(e.key==='ArrowLeft'?-1:1)})
for(const item of projects){
 const link=document.createElement('a'),tag=document.createElement('span')
 link.href=item.url||'index.html#work'
 if(item.url){link.target='_blank';link.rel='noopener'}
 link.textContent=item.name+' ';tag.textContent=item.status+' ↗'
 link.append(tag);$('#siteList').append(link)
}
// The words light up where the pointer is. Without one, the light wanders over them by itself.
const lit=$('#spectral');let lamp=[.2,.5],lampSeen=-9e3,lampOn=false,lampLast=0
lit.parentNode.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=lit.getBoundingClientRect();lampSeen=performance.now();lamp=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]})
new IntersectionObserver(([e])=>lampOn=e.isIntersecting).observe(lit)
let lu=.2,lv=.5
function shine(now){
 if(!lampOn||now-lampLast<30)return
 lampLast=now
 const own=now-lampSeen>1600,x=own?.5+.5*Math.sin(now*.00062):lamp[0],y=own?.5+.34*Math.sin(now*.00105):lamp[1],k=quiet?1:own?.07:.22
 lu+=((quiet?.35:x)-lu)*k;lv+=((quiet?.5:y)-lv)*k
 lit.style.setProperty('--u',(lu*100).toFixed(2)+'%');lit.style.setProperty('--v',(lv*100).toFixed(2)+'%')
}
// Playing-card suits: heart, spade, diamond, club.
const suits=[
 'M12 21.2C7.4 17.3 2 13.2 2 8.3 2 5.2 4.3 3 7.1 3 9.100 3 10.900 4.100 12 6 13.100 4.100 14.900 3 16.900 3 19.700 3 22 5.200 22 8.300 22 13.200 16.600 17.300 12 21.200Z',
 'M12 2C16 6.300 21.800 9.600 21.800 14.100 21.800 16.800 19.800 18.700 17.400 18.700 15.700 18.700 14.200 17.900 13.200 16.500 13.400 18.900 14.300 20.700 15.900 22H8.100C9.700 20.700 10.600 18.900 10.800 16.500 9.800 17.900 8.300 18.700 6.600 18.700 4.200 18.700 2.200 16.800 2.200 14.100 2.200 9.600 8 6.300 12 2Z',
 'M12 1.500C14.200 5.400 16.700 8.800 19.800 12 16.700 15.200 14.200 18.600 12 22.500 9.800 18.600 7.300 15.200 4.200 12 7.300 8.800 9.800 5.400 12 1.500Z',
 'M12 2A4.700 4.700 0 0 1 15.600 9.700 4.700 4.700 0 1 1 13.300 15.900C13.500 18.500 14.400 20.600 16 22H8C9.600 20.600 10.500 18.500 10.700 15.900A4.700 4.700 0 1 1 8.400 9.700 4.700 4.700 0 0 1 12 2Z'
].map(d=>'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+d+'"/></svg>')
skills.forEach(([name,...list],i)=>{
 let label='<strong>'+name+'<b>'+suits[i]+'</b></strong>'
 $('#deck').insertAdjacentHTML('beforeend','<button class="playing" aria-label="'+name+'" aria-pressed="false"><div class="'+(i%2?'pale':'warm')+'"><em>'+suits[i]+'</em>'+label+list.map(l=>'<span>'+l+'</span>').join('')+label+'</div><div class="back">'+$('.brand').innerHTML+'</div></button>')
})
const cards=[...document.querySelectorAll('.playing')],comet=document.querySelectorAll('#skills .pin>svg path')
cards.forEach(card=>card.onclick=()=>{card.setAttribute('aria-pressed',card.getAttribute('aria-pressed')!=='true')})
const bits=$('#bits'),c=bits.getContext('2d')
let swarm=Array.from({length:innerWidth>740?2400:1500},()=>({u:Math.random(),v:Math.random(),x:0,y:0,dx:0,dy:0}))
// Embers settle at the bottom like sand, and jump away from the pointer.
function scatter(t){
 if(bits.width!==W||bits.height!==H){bits.width=W;bits.height=H}
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
 const s=2.2+W/1100
 for(let tone=0;tone<3;tone++){
  c.fillStyle=['#ffe3cc','#ff9a5c','#b9481a'][tone]
  for(let i=tone;i<swarm.length;i+=3){
   const b=swarm[i],x=b.u*W,y=H*(1-b.v*(.24+.07*Math.sin(7*b.u+t)+.6*Math.pow(2*b.u-1,8)))
   const dx=x+b.x-px*W,dy=y+b.y-py*H,r=Math.hypot(dx,dy)
   b.dx=(b.dx-b.x*.02+(r<100?dx*.071:0))*.91;b.dy=(b.dy-b.y*.02+(r<100?dy*.071:0))*.91
   b.x+=b.dx;b.y+=b.dy
   const a=t+i,k=Math.cos(a),n=Math.sin(a);c.setTransform(k,n,-n,k,x+b.x,y+b.y)
   c.fillRect(-s/2,-s/2,s,s);if(i%2){c.fillRect(-s,-.5,s*2,1);c.fillRect(-.5,-s,1,s*2)}
  }
 }
}
const menu=$('nav'),toggle=$('#toggle')
function toggleMenu(){let b=document.body.classList.toggle('open');menu.inert=!b;toggle.setAttribute('aria-expanded',b)}
toggle.onclick=toggleMenu
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.inert)toggleMenu()})
function go(y){scrollTo({top:y,behavior:quiet?'instant':'smooth'})}
let playing=null
const play=$('#explore')
function pauseLight(){playing=null;play.textContent='▶ Sit back, I’ll scroll for you'}
function scrubLight(now){
 if(playing===null)return
 const at=Math.min(.89,(now-playing)/28000)
 scrollTo(0,at*($('#start').offsetHeight-H))
 if(at>=.89)pauseLight()
}
play.onclick=()=>{
 if(playing!==null)return pauseLight()
 playing=performance.now()-p*28000;play.textContent='Ⅱ Pause'
}
for(const event of ['wheel','touchstart','keydown'])addEventListener(event,e=>{if(!play.contains(e.target))pauseLight()},{passive:true})
document.addEventListener('click',e=>{if(!play.contains(e.target))pauseLight()})
document.querySelectorAll('a[href^="#"]').forEach(el=>el.onclick=e=>{e.preventDefault();if(!menu.inert)toggleMenu();go($(el.hash).offsetTop)})
$('form').onsubmit=e=>{e.preventDefault();location.href='mailto:ahmedaburokko@gmail.com?body='+encodeURIComponent($('#note').value)}
let overscroll=0
addEventListener('wheel',e=>{
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2&&e.deltaY>0&&menu.inert){
 overscroll+=e.deltaY;if(overscroll>550){overscroll=0;door.inside?door.leave('#work'):location.href='index.html#work'}
 }else overscroll=0
},{passive:true})
// Measured when the layout changes, not on every frame.
let first,deckTop,deckHigh,contactTop
const deck=$('#skills'),measure=()=>{first=$('#start').offsetHeight;deckTop=deck.offsetTop;deckHigh=deck.offsetHeight;contactTop=$('#contact').offsetTop}
measure();new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure)
// The story is told one line at a time. What it is about is shown, never explained.
const tale=[...document.querySelectorAll('#theory .lines p')],omens=[...document.querySelectorAll('#theory .sign')]
let told=-1
function tell(){
 const eye=H*(W<741?.62:.54);let best=0,gap=1e9
 tale.forEach((line,i)=>{const r=line.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-eye);if(d<gap){gap=d;best=i}})
 if(best===told)return
 told=best;tale.forEach((line,i)=>line.classList.toggle('on',i===best))
 omens.forEach((sign,i)=>sign.classList.toggle('on',i===+tale[best].dataset.omen))
}
$('#theory').classList.add('telling')
new IntersectionObserver(([e])=>{removeEventListener('scroll',tell);if(e.isIntersecting){addEventListener('scroll',tell,{passive:true});tell()}}).observe($('#theory'))
// Whoever came for the logo does not have to find it: the page scrolls itself there.
let soon=0
const guide=()=>{if(quiet)return;clearTimeout(soon);soon=setTimeout(()=>{if(scrollY<H*.2&&playing===null)play.click()},1100)}
for(const event of ['wheel','touchstart','keydown','rest'])addEventListener(event,()=>clearTimeout(soon),{passive:true})
addEventListener('enter',e=>{p=0;pauseLight();clearTimeout(soon);if(e.detail)guide()})
// Nobody gets a straight answer.
const replies=['Yes.','It hasn’t blinked at you yet. I’d take that as a good sign.','He never called back, so I can’t ask him.','You’re the first person to ask twice.','Lower your voice.']
let asked=0
$('#planned').onclick=()=>{const r=$('#reply');r.textContent=replies[asked++%replies.length];$('#planned').textContent='Ask again';if(!quiet)r.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})}
function animate(now){
 requestAnimationFrame(animate)
 let dt=Math.min(.08,(now-prev)/1000);prev=now
 scrubLight(now);let t=quiet?0:now/1000,y=scrollY
 if(y<first){
 p+=(clamp(y/(first-H))-p)*(quiet?1:1-Math.exp(-dt*11))
 let intro=ease(.012,.078,p),end=ease(.78,.84,p)
 $('h1').style.opacity=1-intro;$('h1').style.translate='0 '+intro*30+'%'
 play.style.opacity=playing!==null?1:1-ease(.73,.80,p);play.inert=playing===null&&p>.80
 $('#spark').style.opacity=ease(.185,.215,p)-ease(.285,.315,p)
 $('#statement').style.opacity=ease(.485,.52,p)-ease(.565,.618,p)
 $('#profileIntro').style.opacity=ease(.686,.722,p)-ease(.755,.802,p)
 profile.style.opacity=end;profile.inert=end<.5

 paint(p,t,dt,now,slide,quiet?0:1-ease(0,520,now-changed))
 }
 let d=clamp((y-deckTop)/(deckHigh-H)),spread=ease(.25,.72,d)
 if(y+H>deckTop&&y<deckTop+deckHigh){
 $('#skills h2').style.translate='0 '+(-470*ease(.13,.42,d))+'%';$('#skills h2').style.opacity=1-ease(.17,.37,d)
 comet.forEach(l=>l.style.strokeDashoffset=1-2*ease(.18,1,d))
 cards.forEach((card,i)=>{
 let flip=ease(.25+i*.055,.58+i*.055,d),m=W<741,open=card.getAttribute('aria-pressed')==='true',hover=card.matches(':hover')
 let x=spread*(m?(i%2-.5)*W*.45:(i-1.5)*W*.23),cy=(1-spread)*H*.35+(m?(Math.floor(i/2)-.5)*card.offsetHeight*1.1*spread:0)
 card.style.transform='translate('+x+'px,'+(cy-(hover?10:0))+'px) rotateZ('+((i-1.5)*(1-spread)*5)+'deg) rotateY('+(180*(1-flip)+(open?180:0)+(hover?(px-.5)*22:0))+'deg)'
 })
 }
 shine(now);if(Math.abs(y-contactTop)<H)scatter(t)
 
}
const built=!gpu?[]:scenes.map(([scene,into])=>{gpu.setRenderTarget(into);const done=gpu.compileAsync(scene,cam);gpu.setRenderTarget(null);return done})
Promise.race([Promise.all(built),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{document.body.classList.add('drawn');requestAnimationFrame(animate);if(!door.inside&&location.hash==='#logo')guide()})
