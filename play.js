// Mini Ahmed on the About card, and the one-tap stacking game.
// One small celestial figure in nine moods.
const moods={'0,5':0,'1,5':1,'1,4':2,'2,0':3,'2,1':4,'2,2':5,'2,3':6,'2,4':7,'2,5':8}
const pose=(el,sheet,frame)=>{
 const n=moods[sheet+','+frame]
 el.style.backgroundImage='url(assets/mini.webp?v=1)'
 el.style.backgroundPosition=n%3*50+'% '+(n/3|0)*50+'%'
}
const hop=(el,high=16)=>{
 if(!reduce)el.animate([{transform:'none'},{transform:'translateY(-'+high+'px) scale(.97,1.05)',offset:.4},{transform:'scale(1.06,.93)',offset:.8},{transform:'none'}],{duration:420,easing:'ease-out'})
}

// ---- The About card ------------------------------------------------------
;(()=>{
 const mini=$('#mini'),says=$('#miniSays'),answer=$('#answer'),chips=[...document.querySelectorAll('.chips button')]
 const answers=[
  [2,1,'Learning? In your free time? <strong>Okay, teacher’s pet.</strong>'],
  [1,5,'A whole course? <strong>You couldn’t even pick lunch today.</strong>'],
  [2,2,'Talking to strangers online. <strong>Your mom warned you about this.</strong>'],
  [2,5,'Wow. Not even a goodbye. <strong>So that’s why you’re single.</strong>']
 ]
 const pokes=[[2,2,'I study software engineering so strangers can poke me.'],[2,0,'I’m not ignoring you. I’m loading.'],[0,5,'I set boundaries. You clicked through them.'],[1,5,'Again and I’ll open a pop-up. With a newsletter.'],[2,4,'Five pokes, zero emails. <a href="#play">At least play my game ↓</a>']]
 let poked=0,quietDown
 function say(text){
  says.innerHTML=text;says.classList.add('on');clearTimeout(quietDown)
  quietDown=setTimeout(()=>says.classList.remove('on'),4200)
 }
 pose(mini,2,4)
 // Telling people not to is the invitation. The sign stays up until someone does it.
 new IntersectionObserver(([e],watch)=>{
  if(!e.isIntersecting)return
  watch.disconnect()
  if(!poked){pose(mini,0,5);says.innerHTML='<strong>Don’t poke me.</strong>';says.classList.add('on')}
 },{rootMargin:'-14% 0px -22% 0px'}).observe(mini)
 mini.onclick=()=>{
  const [sheet,frame,text]=pokes[poked++%pokes.length]
  pose(mini,sheet,frame);hop(mini,22);say(text)
 }
 says.onclick=e=>{
  if(!e.target.closest('a'))return
  e.preventDefault();$('#play').scrollIntoView({behavior:reduce?'instant':'smooth'})
 }
 chips.forEach((chip,i)=>chip.onclick=()=>{
  const [sheet,frame,text]=answers[i]
  chips.forEach(c=>c.setAttribute('aria-pressed',c===chip))
  answer.innerHTML=text;pose(mini,sheet,frame);hop(mini);says.classList.remove('on')
  if(!reduce)answer.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
 })
})()

// ---- Stack the website ---------------------------------------------------
;(()=>{
 const pad=$('#pad'),g=$('#tower').getContext('2d'),coach=$('#coach'),quip=$('#quip'),end=$('#gameEnd'),hint=$('#padHint')
 const W=360,H=440,tall=30,floor=H-46,wide=204
 const names=['Footer','Contact form','Reviews','Gallery','Prices','About us','Big promise','Menu','Bigger logo','Newsletter','Cookie banner','Dark mode','Even bigger logo','Live chat','Pop-up (sorry)','Confetti','FAQ nobody reads','Secret page','Logo, but huge','Easter egg']
 const looks=[['#7d1f06','#ffe9d8'],['#fff1e6','#1a0b06'],['#e5a37c','#1a0b06'],['#ff7a3c','#220b02'],['#fff1e6','#1a0b06'],['#4b2438','#ffe6ee']]
 const lines={2:'Two sections. <strong>Some agencies would invoice now.</strong>',4:'Client: “Make the <strong>logo bigger</strong>.” It’s the only thing on the page.',7:'Client: “My nephew could do this.” <strong>So where is he?</strong>',10:'Ten. The client now prefers <strong>version one</strong>.',14:'final_v2_REAL_final. <strong>We both know it isn’t.</strong>',19:'Your boss thinks you’re in a meeting. <strong>So does mine.</strong>',25:'You’ve now outlasted <strong>all my gym memberships</strong>.',35:'Go home. <strong>They’ve changed the locks.</strong>'}
 const cheers=['Pixel perfect.','Disgustingly good.','Your mother was wrong about you.','My designer is crying. I’m the designer.','Do you have friends?']
 let state='idle',tower,block,bits=[],combo=0,score=0,best=0,cam=0,zoom=1,shake=0,seen=false,running=false,last=0,overAt=0,ratio=0,tone
 try{best=+localStorage.getItem('stackBest')||0}catch{}
 $('#best').textContent=best

 function next(){
  const top=tower[tower.length-1],left=tower.length%2
  block={x:left?-top.w*.4:W-top.w*.6,w:top.w,dir:left?1:-1,name:names[tower.length%names.length],look:looks[tower.length%looks.length]}
  block.own=block.x;block.full=block.w
 }
 function reset(){
  tower=[{x:(W-wide)/2,w:wide,own:(W-wide)/2,full:wide,name:names[0],look:looks[0]}]
  bits=[];combo=score=0;cam=0;next()
 }
 function note(step){
  if($('#sound').getAttribute('aria-pressed')!=='true')return
  try{
   tone||=new AudioContext;const o=tone.createOscillator(),v=tone.createGain(),t=tone.currentTime
   o.type='triangle';o.frequency.value=294*2**([0,2,4,7,9,12,14,16,19,21,24][Math.min(step,10)]/12)
   v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(v).connect(tone.destination);o.start();o.stop(t+.35)
  }catch{}
 }
 function burst(x,y,w,n){
  if(reduce)return
  for(let i=0;i<n;i++)bits.push({x:x+Math.random()*w,y,vx:(Math.random()-.5)*190,vy:-60-Math.random()*190,life:.5+Math.random()*.45,r:1.2+Math.random()*2.1})
 }
 function start(){
  reset();state='play';pad.style.touchAction='none';pad.setAttribute('aria-label','Drop the section')
  $('#score').textContent=0;end.hidden=true;hint.hidden=true
  quip.innerHTML='Tap to <strong>drop</strong>. Line it up.';pose(coach,2,0);wake()
  // Bring the whole board on screen before the first drop.
  const r=pad.getBoundingClientRect()
  if(r.bottom>innerHeight-8||r.top<90)scrollBy({top:r.bottom-innerHeight+14,behavior:reduce?'instant':'smooth'})
 }
 function drop(){
  const under=tower[tower.length-1],y=floor-tall*(tower.length+1)
  let left=Math.max(block.x,under.x),right=Math.min(block.x+block.w,under.x+under.w)
  if(right-left<3)return finish()
  const off=block.x-under.x
  if(Math.abs(off)<=5){
   combo++;block.x=under.x;block.own=block.x;block.w=block.full=under.w
   // Three in a row earns a little width back.
   if(combo%3===0){const grow=Math.min(16,wide-block.w);block.x-=grow/2;block.w+=grow;block.own=block.x;block.full=block.w}
   burst(block.x,y+tall,block.w,16+combo*3);note(combo);hop(coach,20);pose(coach,2,3)
   quip.innerHTML='<strong>'+cheers[(combo-1)%cheers.length]+'</strong>'+(combo>1?' ×'+combo:'');navigator.vibrate?.(12)
  }else{
   combo=0;note(0);pose(coach,2,score>6?4:0)
   const cut=off>0?{x:right,w:block.x+block.w-right}:{x:block.x,w:left-block.x}
   bits.push({...block,...cut,y,vx:Math.sign(off)*50,vy:-30,turn:0,spin:Math.sign(off)*2.4,piece:true,life:2})
   block.x=left;block.w=right-left
  }
  tower.push(block);score++;$('#score').textContent=score
  if(lines[score]&&combo<2)quip.innerHTML=lines[score]
  next()
 }
 function finish(){
  bits.push({...block,y:floor-tall*(tower.length+1),vx:block.dir*40,vy:-20,turn:0,spin:block.dir*2,piece:true,life:2})
  state='over';overAt=performance.now();shake=reduce?0:1;pad.style.touchAction='';pad.setAttribute('aria-label','Play again')
  pose(coach,1,5);hop(coach,8);navigator.vibrate?.(60)
  const record=score>best
  if(record){best=score;$('#best').textContent=best;try{localStorage.setItem('stackBest',best)}catch{}}
  $('#endScore').textContent=score+(score===1?' section':' sections')
  $('#endLine').textContent=(record&&score>2?'New best! ':'')+(score<3?'That lasted as long as my New Year’s resolutions.':score<7?'“It worked on my computer.” Beautiful last words.':score<12?'So close. We’ll put that on the gravestone.':score<20?'It died doing what it loved: almost working.':'Incredible. Nobody will believe you. Nobody asked, either.')
  quip.innerHTML='So who’s building your real one? <strong>Not you, obviously.</strong>'
  setTimeout(()=>{if(state==='over')end.hidden=false},650)
 }

 function slab(b,y){
  g.save();g.beginPath();g.roundRect(b.x,y+1,b.w,tall-2,Math.min(6,b.w/2));g.clip()
  g.fillStyle=b.look[0];g.fillRect(b.x,y,b.w,tall)
  g.fillStyle='#ffffff30';g.fillRect(b.x,y,b.w,3);g.fillStyle='#0000001c';g.fillRect(b.x,y+tall-5,b.w,5)
  // The label belongs to the whole section, so a bad cut slices through it.
  if(b.full>58){
   g.fillStyle=b.look[1];g.textAlign='center';g.textBaseline='middle';g.font='650 13px Inter, Arial'
   const size=Math.min(13,13*(b.full-16)/g.measureText(b.name).width);g.font='650 '+size+'px Inter, Arial'
   g.fillText(b.name,b.own+b.full/2,y+tall/2)
  }
  g.restore()
 }
 function draw(){
  const k=g.canvas.width/W
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H)
  const heat=Math.min(1,combo/4),glow=g.createRadialGradient(W/2,H,0,W/2,H,H*.9)
  glow.addColorStop(0,'rgba(255,122,60,'+(.16+.30*heat)+')');glow.addColorStop(1,'rgba(255,122,60,0)')
  g.fillStyle=glow;g.fillRect(0,0,W,H)
  g.save()
  if(shake>.01)g.translate(Math.sin(shake*40)*5*shake,0)
  g.translate(W/2,floor);g.scale(zoom,zoom);g.translate(-W/2,-floor+cam)
  g.fillStyle='#ffffff1f';g.fillRect(-W,floor,W*3,2)
  tower.forEach((b,i)=>{const y=floor-tall*(i+1);if(state==='over'||y+cam<H+tall)slab(b,y)})
  if(state!=='over'){
   const y=floor-tall*(tower.length+1)
   if(combo){g.shadowColor='#ff7a3c';g.shadowBlur=18*k;g.fillStyle='#ff7a3c';g.beginPath();g.roundRect(block.x,y+1,block.w,tall-2,6);g.fill();g.shadowBlur=0}
   slab(block,y)
  }
  for(const b of bits){
   if(b.piece){g.save();g.globalAlpha=Math.min(1,b.life);g.translate(b.x+b.w/2,b.y+tall/2);g.rotate(b.turn);g.translate(-b.x-b.w/2,-b.y-tall/2);slab(b,b.y);g.restore()}
   else{g.globalAlpha=Math.min(1,b.life*2);g.fillStyle=b.life>.5?'#ffe1c4':'#ff7a3c';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.globalAlpha=1}
  }
  g.restore()
 }
 function tick(now){
  if(!seen){running=false;return}
  const dt=Math.min(.034,(now-last)/1000||0);last=now
  if(state!=='over'&&!(reduce&&state==='idle')){
   const speed=state==='idle'?70:Math.min(390,135+score*7.5),low=-block.w*.42,high=W-block.w*.58
   block.x+=block.dir*speed*dt
   if(block.x>high){block.x=high;block.dir=-1}else if(block.x<low){block.x=low;block.dir=1}
   block.own=block.x
  }
  for(const b of bits){b.vy+=620*dt;b.x+=b.vx*dt;if(b.own!==undefined)b.own+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.piece)b.turn+=b.spin*dt}
  bits=bits.filter(b=>b.life>0)
  shake*=Math.exp(-dt*6)
  // When it is over, step back and look at the whole masterpiece.
  const over=state==='over',ease=reduce?1:1-Math.exp(-dt*(over?3.4:7))
  cam+=((over?0:Math.max(0,(tower.length-6)*tall))-cam)*ease
  zoom+=((over?Math.min(1,(floor-24)/(tower.length*tall)):1)-zoom)*ease
  draw();requestAnimationFrame(tick)
 }
 function wake(){if(seen&&!running){running=true;last=performance.now();requestAnimationFrame(tick)}}
 function fit(){
  const w=Math.round(pad.clientWidth*Math.min(2,devicePixelRatio))
  if(w&&w!==ratio){ratio=w;g.canvas.width=w;g.canvas.height=Math.round(w*H/W)}
 }
 // A drop answers the finger at once. Starting waits for a real click, so scrolling past never starts a game.
 pad.addEventListener('pointerdown',e=>{if(state==='play'&&e.button===0)drop()})
 pad.addEventListener('keydown',e=>{if(state==='play'&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)drop()}})
 pad.addEventListener('keyup',e=>{if(state==='play'&&e.key===' ')e.preventDefault()})
 pad.addEventListener('click',()=>{if(state==='idle'||state==='over'&&performance.now()-overAt>700)start()})
 $('#bookIt').onclick=e=>{e.preventDefault();book()}
 $('#again').onclick=()=>{start();pad.focus({preventScroll:true})}
 new ResizeObserver(()=>{fit();if(tower)draw()}).observe(pad)
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;wake()},{threshold:.15}).observe(pad)
 pose(coach,2,4);coach.onclick=()=>{hop(coach,22);quip.innerHTML='I’m <strong>management</strong>. I point at things until they break.'}
 reset()
})()
