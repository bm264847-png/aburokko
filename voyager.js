// He leaves the picture here: before the fall, and after the glass, down to "Let's talk".
const voyager=(()=>{
 const contact=$('#contact'),title=$('#contact>a'),eyes=$('.eyes'),{LEAVE,HIT,DONE,PTS}=actor
 const el=document.createElement('canvas');el.id='traveler';el.hidden=true;el.setAttribute('aria-hidden','true');document.body.append(el)
 const shadow=document.createElement('div');shadow.className='footing';contact.append(shadow)
 const mix=(a,b,v)=>a+(b-a)*v,near=(a,b)=>a+Math.round((b-a)/(2*PI))*2*PI
 let dock,show,lt=0,last=-1,following=false,clock=0,planted=false,odd=0,deep=0
 // Weight decides where he stands: one sole holds the floor while the body moves over it.
 const drift=[],reach=[]
 function rehearse(){
  const r=actor.row(),N=Math.ceil(DONE*60),L=[],R=[]
  for(let i=0;i<=N;i++){
   const q=actor.joints(actor.leap.at(i/60,r)),low=[q[29],q[37]]
   L[i]=q[36];R[i]=q[28];reach[i]=22*Math.log(Math.exp(low[0]/22)+Math.exp(low[1]/22))
  }
  drift[N]=0
  for(let i=N;i>0;i--){const left=smooth(2.5,2.95,i/60);drift[i-1]=i/60<HIT-.06?drift[i]:drift[i]+(L[i]-L[i-1])*left+(R[i]-R[i-1])*(1-left)}
 }
 const read=(a,t)=>{const f=Math.max(0,Math.min(a.length-1.001,t*60)),i=f|0;return mix(a[i],a[i+1],f-i)}
 function measure(){
  if(!drift.length)rehearse()
  const r=title.getBoundingClientRect(),f=contact.getBoundingClientRect(),s=getComputedStyle(title),arrow=document.dir==='rtl'&&title.lastElementChild
  const test=document.createElement('canvas').getContext('2d')
  test.font=s.fontWeight+' '+s.fontSize+' Inter, Arial'
  const m=test.measureText(arrow?arrow.textContent:'L'),size=Math.min(w*(mobile?.366:.295),h*.59),k=size/1024,range=document.createRange()
  range.setStart(title.firstChild,0);range.setEnd(title.firstChild,1)
  let ex=range.getBoundingClientRect().left+parseFloat(s.fontSize)*.116
  let ey=r.top-f.top+(r.height-m.actualBoundingBoxAscent)/2
  // Arabic begins on the other side, so there he leans on the arrow instead.
  if(arrow){
   const dot=document.createElement('i');dot.style.cssText='display:inline-block;width:0;height:0';arrow.append(dot)
   ex=arrow.getBoundingClientRect().left-m.actualBoundingBoxLeft;ey=dot.getBoundingClientRect().bottom-f.top-m.actualBoundingBoxAscent;dot.remove()
  }
  // His elbow rests on the first letter.
  const x=ex-size*(478-290)/1024,y=ey+size*(512-327)/1024
  shadow.style.cssText='width:'+size*.43+'px;height:'+size*.048+'px;left:'+(x-size*.24)+'px;top:'+(y+size*.46)+'px'
  const px=x-6*k,py=y-57*k
  dock={x:px,floor:py+reach[reach.length-1]*k,size,eyes:eyes.getBoundingClientRect().top-f.top+eyes.offsetHeight/2}
  deep=Math.ceil(Math.max(h,dock.floor+size*.12))
 }
 function gaze(x,y){eyes.style.setProperty('--x',x+'%');eyes.style.setProperty('--y',y+'%')}

 // His own small stage, so he can walk out of the picture and stand on the page.
 function open(){
  const r=new T.WebGLRenderer({canvas:el,alpha:true,antialias:!door.light,powerPreference:'high-performance'});r.outputColorSpace=T.LinearSRGBColorSpace;r.setClearColor(0,0);r.debug.checkShaderErrors=false
  const u=actor.fields(),man=actor.body(u),scene=new T.Scene;u.bare.value=1;scene.add(...man.pair)
  Object.assign(u,{age:{value:-1},dot:{value:4}})
  // The floor answers: a low ring of ember dust.
  const n=innerWidth<=740?170:320,seed=[],g=new T.BufferGeometry
  for(let i=0;i<n;i++)seed.push(rand(),rand(),rand(),rand())
  g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('seed',new T.Float32BufferAttribute(seed,4))
  const dust=new T.Points(g,new T.ShaderMaterial({...actor.blend,uniforms:u,vertexShader:`uniform float age,dot;uniform vec2 ground,unit;attribute vec4 seed;varying vec4 c;
  void main(){
   float a=max(0.,age),side=seed.x<.5?-1.:1.,run=1.-exp(-a*(2.2+2.6*seed.y)),deep=seed.w*2.-1.;
   vec2 p=vec2(side*(60.+(150.+560.*seed.z*seed.z)*run),deep*(14.+34.*run)-(30.+190.*seed.y*seed.y)*sin(min(3.14,a*(2.3+1.6*seed.w)))*(1.-.55*seed.z));
   gl_Position=vec4(ground+vec2(p.x,-p.y)*unit,0.,1.);
   float life=smoothstep(0.,.04,age)*pow(max(0.,1.-a/(.9+1.*seed.w)),1.6);
   c=vec4(mix(vec3(1.,.72,.42),vec3(.78,.22,.06),clamp(a*1.3,0.,1.))*life*(.35+.65*seed.y),life*.25);
   gl_PointSize=dot*(.35+1.2*seed.y*seed.y)*(1.+a*.5);
  }`,fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=c*smoothstep(.5,.05,d);}'}))
  const ring=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({...actor.blend,uniforms:u,vertexShader:'uniform vec2 ground,unit;varying vec2 q;void main(){q=position.xy;gl_Position=vec4(ground+position.xy*vec2(760.,118.)*unit,0.,1.);}',fragmentShader:`uniform float age;varying vec2 q;void main(){
   float a=max(0.,age),l=length(q),f=.12+.86*(1.-exp(-a*4.2)),w=.05+.16*a;
   float r=exp(-pow((l-f)/w,2.))*exp(-a*4.6)*step(0.,age),glow=exp(-l*l*7.)*exp(-a*3.4)*step(0.,age);
   gl_FragColor=vec4((vec3(1.,.55,.24)*r*.75+vec3(1.,.42,.15)*glow*.55)*smoothstep(1.,.8,l),0.);}`}))
  u.ground={value:new T.Vector2};for(const o of [dust,ring])o.material.uniforms.ground=u.ground
  ring.renderOrder=0;dust.renderOrder=4;ring.frustumCulled=dust.frustumCulled=false;scene.add(ring,dust)
  let W=0,H=0
  return {r,u,man,scene,ring,dust,fit(){
   if(W===w&&H===deep)return
   W=w;H=deep;r.setPixelRatio(Math.min(door.light?1.5:mobile?2:1.5,devicePixelRatio,2100/w));r.setSize(W,H)
  }}
 }
 function warm(){
  if(show!==undefined||!renderer||reduce||!actor.ready)return
  try{show=open();if(!dock)measure();show.fit();for(let i=0;i<8;i++){show.man.pair[0].visible=show.man.pair[1].visible=true}show.r.initTexture(show.u.skin.value);show.r.compile(show.scene,cam)}catch(error){console.warn(error);show=null}
 }
 const J=actor.row(),A=actor.row(),who={},still={}
 // One plain picture when the device cannot draw him live.
 const art=new Image;dressed.then(src=>{art.src=src}).catch(()=>{})
 const cuts=[[[0,0],[570,0],[570,456],[512,475],[512,1024],[0,1024]],[],[[1056,0],[1536,0],[1536,1024],[1056,1024]]]
 let paper
 function print(id,x,y,size,turn,alpha){
  if(!art.naturalWidth)return
  if(!paper){paper=document.createElement('canvas');paper.width=580;paper.height=1024;paper.id='traveler';paper.setAttribute('aria-hidden','true');document.body.append(paper)}
  if(still.id!==id){
   still.id=id;const c=paper.getContext('2d');c.clearRect(0,0,580,1024);c.save();c.translate(id?-1012:0,0);c.beginPath();for(const q of cuts[id])c.lineTo(...q);c.clip();c.drawImage(art,0,0,1536,1024);c.restore()
  }
  const f=PTS[id?7:0],k=size/1024;paper.hidden=false;paper.style.width='580px';paper.style.height='1024px';paper.style.opacity=alpha
  paper.style.transform='translate('+x+'px,'+y+'px) rotate('+turn+'rad) scale('+k+') translate('+-f[0]+'px,'+-f[1]+'px)'
 }
 function hide(){if(!el.hidden)el.hidden=true;if(paper&&!paper.hidden)paper.hidden=true}
 function frame(p,d,t,reduced,arriving){
  const dt=Math.min(renderer?.06:.4,Math.max(0,t-clock));clock=t
  if(d<=-h){hide();last=-1;lt=0;return}
  if(!dock)measure()
  const top=contact.getBoundingClientRect().top,u=Math.max(0,Math.min(1,1-top/h)),fresh=last<0
  if(u!==last){following=true;last=u}
  // The leap runs on real time, never on the scroll wheel. Scroll back up and he goes back up.
  if(reduced)lt=u>.45?DONE:0
  else if(fresh&&u===1)lt=DONE
  else if(arriving||u>(lt>0?.25:.42))lt=Math.min(DONE,lt+dt)
  else lt=Math.max(0,lt-dt*1.9)
  const live=!reduced&&!!renderer&&show!==null
  if(live&&show===undefined)warm()
  // Where the leap begins.
  // A jump straight to Contact gets here before the journey has been measured.
  screenBox||=entrance.layout(p)
  const spot=actor.where(p,t,p<.92?{x:screenBox.cx,y:screenBox.cy,w:screenBox.width,h:screenBox.height}:null)
  let sx=spot.x,sy=spot.y+(p<.5?-d:Math.max(0,-d)),size=spot.size,seen=p<.5?1-smooth(.198,.222,p):smooth(.944,.957,p)
  J.set(spot.r);who.a=spot.who.a;who.b=spot.who.b;who.fa=spot.who.fa;who.fb=spot.who.fb
  if(seen<1&&lt>0){sx=mix(w*.5,sx,seen);sy=mix(-h*.3,sy,seen);size=mix(h*.4,size,seen);seen=Math.max(seen,smooth(0,.2,lt))}
  if(seen<=0||(reduced&&p>.19&&p<.932&&!lt)){hide();return}
  let x=sx,y=sy
  const onFloor=lt>=HIT
  if(lt>0){
   actor.leap.at(lt,A);actor.leap.who(lt,who)
   const m=smooth(0,.32,lt);J[2]=1
   for(let i=3;i<J.length;i++){if(i>6&&i<21){const a=near(J[i],A[i]);J[i]=mix(a,A[i],m)}else J[i]=mix(J[i],A[i],m)}
   if(!reduced)actor.breathe(J,t,smooth(DONE-1.1,DONE,lt),true)
   size=mix(size,dock.size,smooth(.1,HIT-.02,lt))
   const k=size/1024,go=Math.max(0,Math.min(1,(lt-.3)/(HIT-.33))),slide=(go<.3?go*go/.6:.15+go-.3)/.85
   const stand=top+dock.floor-read(reach,lt)*k,land=dock.x+read(drift,lt)*dock.size/1024
   x=mix(sx,land,slide);y=sy+(stand-sy)*Math.min(1,A[1])
   if(lt<HIT)y-=Math.sin(Math.min(1,lt/.62)*PI)*size*.035
  }
  if(following&&u>0){
   const dx=x-w/2,dy=y-size*.35-(top+dock.eyes),r=Math.max(1,Math.hypot(dx,dy));gaze(dx/r*42,dy/r*53)
  }
  const q=actor.joints(J),k=size/1024,feet=(q[28]+q[36])/2
  // The shadow tightens as he comes down and stays under both shoes.
  const down=smooth(.62,HIT,lt),wide=mix(2.1,1,smooth(HIT+.5,3.9,lt))
  shadow.style.opacity=reduced?Number(lt>0):down*down
  shadow.style.transform=lt<DONE?'translateX('+(x+feet*k-dock.x-12*k)+'px) scale('+mix(2.6,wide,down)+','+mix(1.8,1.15,down)+')':''
  // A short knock through the floor.
  const age=lt-HIT;contact.style.translate=age>0&&age<.5&&!reduced?'0 '+(Math.sin(age*46)*Math.exp(-age*11)*Math.min(9,h*.011)).toFixed(2)+'px':''
  if(!live||!show){
   if(live)return
   el.hidden=true;const id=lt>HIT?2:0;print(id,x,y,size,J[7]-(id?.0971:-.0454),seen);return
  }
  if(paper)paper.hidden=true
  // Standing still he only breathes. Half the frames are plenty.
  if(lt===DONE&&!fresh&&!el.hidden&&(odd=(odd+1)%(door.light?4:2)))return
  show.fit()
  if(planted!==onFloor){
   planted=onFloor;if(planted){contact.append(el);el.style.position='absolute';el.style.zIndex=1}else{document.body.append(el);el.style.position='';el.style.zIndex=''}
  }
  const s=show.u,oy=planted?top:0
  s.time.value=t;s.pull.value=1;s.wind.value.set(J[4],J[5]);s.flutter.value=J[6];s.power.value=1;s.solid.value=1
  s.place.value.set(x/w*2-1,1-(y-oy)/deep*2);s.unit.value.set(k/w*2,k/deep*2)
  s.ground.value.set((x+feet*k)/w*2-1,1-(dock.floor+10*k)/deep*2)
  s.age.value=age;s.dot.value=size*.021*show.r.getPixelRatio();show.ring.visible=show.dust.visible=age>0&&age<2
  show.man.wear(who,q);show.r.render(show.scene,cam)
  el.style.opacity=seen;el.hidden=false
 }
 let wide=innerWidth;addEventListener('resize',()=>{if(!door.light||wide!==innerWidth){wide=innerWidth;dock=null}});document.fonts.ready.then(()=>dock=null)
 return {frame,warm,get time(){return lt},set time(v){lt=v},look(){if(last>.84&&lt>=DONE){following=false;gaze(pointer.x*42,-pointer.y*46)}}}
})()
