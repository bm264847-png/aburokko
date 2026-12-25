// The English page opens with his face and a small sheet of excuses. Peel one, stick it on him, and he answers.
// A tap sends it to a free spot on his face; dragging puts it exactly where you let go.
;(()=>{
 const wall=document.querySelector('.wall');if(!wall)return
 const $=s=>wall.querySelector(s),mug=$('.mug'),face=$('.mug img'),reply=$('.reply'),sheet=$('.sheet'),last=$('.sheet .go'),all=[...wall.querySelectorAll('.excuse')]
 const calm=matchMedia('(prefers-reduced-motion:reduce)'),hello=reply.innerHTML
 // In parts of the picture: hair, temple, jaw and chin. Never over his eyes or his smile.
 const spots=[[.33,.13,-8],[.72,.24,7],[.82,.6,-6],[.36,.93,5]];let count=0,timer
 // The bubble is as tall as his longest answer from the start, so nothing on the page jumps.
 const fit=()=>{const now=reply.innerHTML;reply.style.minHeight='';let h=0;for(const t of [hello,reply.dataset.end,...all.map(b=>b.dataset.say)]){reply.innerHTML=t;h=Math.max(h,reply.offsetHeight)}reply.innerHTML=now;reply.style.minHeight=h+'px'}
 fit();document.fonts?.ready.then(fit);let wide=innerWidth;addEventListener('resize',()=>{if(innerWidth!==wide){wide=innerWidth;fit()}})
 function say(t){
  reply.innerHTML=t
  if(!calm.matches)reply.animate([{scale:.94,opacity:.2},{scale:1.02,opacity:1,offset:.6},{scale:1,opacity:1}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})
 }
 function stick(b,x,y,turn){
  const from=b.getBoundingClientRect(),first=!b.classList.contains('on'),held=document.activeElement===b
  if(first){const slot=b.parentNode;slot.style.height=slot.offsetHeight+'px';b.style.width=b.offsetWidth+'px';mug.append(b);b.classList.add('on');b.setAttribute('aria-pressed','true');count++;if(held)b.focus({preventScroll:true})}
  b.style.translate='';b.style.left=x*100+'%';b.style.top=y*100+'%';b.style.setProperty('--turn',turn+'deg')
  const to=b.getBoundingClientRect(),dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2,far=Math.hypot(dx,dy)
  if(!calm.matches){
   const time=far<30?180:Math.min(620,300+far*.7)
   b.animate(far<30?[{scale:1.1},{scale:.8},{scale:.88}]:[{translate:`calc(-50% + ${dx}px) calc(-50% + ${dy}px)`,scale:1.06},{translate:`calc(-50% + ${dx*.4}px) calc(-50% + ${dy*.4-46}px)`,scale:1.16,offset:.55},{translate:'-50% -50%',scale:.8,offset:.9},{translate:'-50% -50%',scale:.88}],{duration:time,easing:'cubic-bezier(.45,.05,.3,1)'})
   face.animate([{transform:'none'},{transform:`rotate(${x<.5?-2.2:2.2}deg) scale(.985)`,offset:.3},{transform:`rotate(${x<.5?1:-1}deg)`,offset:.65},{transform:'none'}],{duration:460,delay:time*.86,easing:'ease-out'})
   setTimeout(()=>navigator.vibrate?.(14),time*.88)
  }
  answer(b)
 }
 // Once the sheet is empty there is nothing left to say but yes.
 function answer(b){
  clearTimeout(timer);say(b.dataset.say)
  if(count===all.length&&last.hidden)timer=setTimeout(()=>{
   say(reply.dataset.end);last.hidden=false;sheet.classList.add('empty')
   if(!calm.matches)last.animate([{scale:.6,opacity:0},{scale:1.08,opacity:1,offset:.65},{scale:1}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'})
  },4200)
 }
 for(const b of all){
  let start=null,moved=false
  b.onpointerdown=e=>{if(e.button)return;start=[e.clientX,e.clientY];moved=false}
  b.onpointermove=e=>{
   if(!start)return
   const x=e.clientX-start[0],y=e.clientY-start[1]
   if(!moved){if(Math.hypot(x,y)<9)return;moved=true;b.setPointerCapture(e.pointerId);b.classList.add('held');sheet.classList.add('front')}
   b.style.translate=b.classList.contains('on')?`calc(-50% + ${x}px) calc(-50% + ${y}px)`:`${x}px ${y}px`
  }
  const drop=e=>{
   if(!start)return
   start=null;if(!moved)return
   b.classList.remove('held');sheet.classList.remove('front')
   const r=face.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
   if(e.type==='pointerup'&&x>-.04&&x<1.04&&y>-.04&&y<1.04){stick(b,Math.min(.95,Math.max(.05,x)),Math.min(.97,Math.max(.03,y)),Math.round((x-.5)*16)||4);return}
   const was=b.style.translate;b.style.translate='';if(!calm.matches)b.animate([{translate:was},{translate:b.classList.contains('on')?'-50% -50%':'0 0'}],{duration:320,easing:'cubic-bezier(.2,.9,.3,1.2)'})
  }
  b.onpointerup=drop;b.onpointercancel=drop
  b.onclick=()=>{
   if(moved){moved=false;return}
   b.classList.contains('on')?answer(b):stick(b,...spots[all.indexOf(b)])
  }
 }
})()
