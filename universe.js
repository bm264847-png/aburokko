// Work showcase: a dome of sites that turns with a swipe of the hand.
// Everything comes from projects.js. A project with a url opens that site;
// the others open their details. The card grid stays when WebGL is missing.
(()=>{
 const work=$('#work')
 if(!renderer||!projects.length)return
 const host=document.createElement('div')
 host.id='universe';host.setAttribute('role','group');host.setAttribute('aria-label',TXT.home.sites)
 const view=document.createElement('canvas');view.setAttribute('aria-hidden','true')
 let gl
 try{gl=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true,stencil:true,powerPreference:'high-performance'});gl.debug.checkShaderErrors=false}catch{return}
 const {clamp,lerp}=T.MathUtils,TAU=PI*2
 const lite=innerWidth<768||matchMedia('(hover:none) and (pointer:coarse)').matches
 const calmly=matchMedia('(prefers-reduced-motion: reduce)')
 let seed=1337
 const rnd=()=>{seed=seed+0x6d2b79f5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}

 // ---- Tabs -------------------------------------------------------------
 const EW=800,EH=544,count=projects.length
 // The dome needs three stops to close behind the viewer.
 const stops=[];do projects.forEach((_,i)=>stops.push(i));while(stops.length<3)
 const total=stops.length
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(45,1,.1,90)
 // Each opening also carries the glass: side sites dim, a reflection slides as they turn.
 const cutout=()=>new T.ShaderMaterial({blending:T.NoBlending,stencilWrite:true,stencilRef:1,stencilZPass:T.ReplaceStencilOp,
  uniforms:{dim:{value:0},turn:{value:0}},
  vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float dim,turn;
  void main(){
   float x=v.x+v.y*.45-turn*1.5;
   float sheen=(exp(-pow((x-.12)*7.,2.))+.5*exp(-pow((x+.16)*16.,2.)))*(.35+v.y)*min(1.,abs(turn)*3.);
   float edge=smoothstep(.318,.34,v.y)*.16;
   gl_FragColor=vec4(vec3(1.,.86,.74)*(max(0.,sheen)*.13+edge*.8)*(1.-dim)+vec3(.022,.012,.016)*dim,dim);
  }`})
 const shape=(()=>{
  const a=.5,b=EH/EW/2,r=20/EW,s=new T.Shape()
  s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2)
  s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5)
  return new T.ShapeGeometry(s,8)
 })()
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el}
 const tabs=stops.map((id,slot)=>{
  const {name,status,image,url}=projects[id],el=make(url?'a':'button','uTab')
  if(url){el.href=url;el.target='_blank';el.rel='noopener';el.draggable=false}else{el.type='button';el.onclick=()=>showProject(projects[id])}
  const bar=make('span','uBar'),img=make('img')
  bar.append(make('i'),make('i'),make('i'),make('b','',name),make('span',url?'':'plain',url?TXT.home.live:status))
  img.src=image;img.alt='';img.draggable=false
  el.append(bar,img)
  el.setAttribute('aria-label',(url?TXT.home.liveLabel:TXT.home.seeLabel).replace('{name}',name).replace('{status}',status))
  if(slot>=count){el.tabIndex=-1;el.setAttribute('aria-hidden','true')}
  el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))turnTo(slot)})
  host.append(el)
  const hole=new T.Mesh(shape,cutout());hole.renderOrder=-1;scene.add(hole)
  return {el,hole,id}
 })
 const info=make('div','uInfo')
 // One control under the site. Everything else is done on the site itself, as the hand below shows.
 info.innerHTML='<div aria-live="polite"><strong></strong><small></small></div><div class="uAct"><button type="button" class="more"><i></i><i></i><i></i><span>'+TXT.home.details+'</span></button></div>'
 host.append(view,info)
 const more=info.querySelector('.more'),touchy=lite||matchMedia('(hover:none)').matches
 more.onclick=()=>showProject(projects[stops[shown]])
 work.append(host);work.classList.add('universe')
 // The heading leaves before it can slide under the fixed navigation.
 const heading=$('#work h2'),nav=$('header')
 const clear=()=>{
  const gap=heading.getBoundingClientRect().top-nav.getBoundingClientRect().bottom
  heading.style.opacity=Math.max(0,Math.min(1,gap/12))
 }
 addEventListener('scroll',clear,{passive:true});addEventListener('resize',clear);clear()

 let starfield,starCount=0
 // ---- Streaking stars, light --------------------------------------
 const time={value:0},spin={value:0},streak={value:0},px={value:new T.Vector2(1,1)}
 const glow={blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,transparent:true,depthWrite:false}
 const add=(geo,m,order=0)=>{const o=new T.Mesh(geo,m);o.frustumCulled=false;o.renderOrder=order;scene.add(o);return o}
 // The sky behind the dome is the window behind the whole page (space.js). It turns with the dome.
 settled.then(()=>setTimeout(()=>{gl.compileAsync(scene,eye).then(()=>{if(!alive&&W)draw(0)}).catch(()=>{})},door.light?5200:10500))
 // Light spilling from each screen, in the colours of that project's own picture.
 const hues=[[1,.42,.16],[.95,.5,.2],[1,.34,.26]].map(c=>new T.Color(...c)),plain=new T.Color(1,.46,.2)
 const hueOf=id=>hues[projects[id].reelSlot]||plain
 tabs.forEach(t=>{
  t.halo=add(new T.PlaneGeometry(2.1,1.9),new T.ShaderMaterial({...glow,uniforms:{hue:{value:hueOf(t.id)},power:{value:0}},vertexShader:`
  varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
  varying vec2 v;uniform vec3 hue;uniform float power;
  void main(){float d=length(max(abs(v)-vec2(.46,.3),0.));float g=exp(-d*7.5)*smoothstep(.6,.3,d);gl_FragColor=vec4(mix(hue,vec3(1.,.40,.14),.25),power*g);}`}),0)
 })
 {
  const n=lite?1000:2200,star=[],kind=[],side=[],index=[]
  for(let i=0;i<n;i++){
   // One in twelve is dust close to the viewer, for depth.
   const a=rnd()*TAU,y=Math.asin(rnd()*1.9-.95),r=i%12?9+rnd()*24:3+rnd()*3,m=rnd(),hue=rnd()
   for(let j=0;j<4;j++){star.push(a,y,r);kind.push(m,hue);side.push(j<2?-1:1,j%2?1:-1)}
   const k=i*4;index.push(k,k+1,k+2,k+2,k+1,k+3)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(star,3));g.setAttribute('kind',new T.Float32BufferAttribute(kind,2));g.setAttribute('side',new T.Float32BufferAttribute(side,2));g.setIndex(index)
  // Each star is a ribbon along its own arc. At rest it is a round point.
  starfield=g;starCount=n
  add(g,new T.ShaderMaterial({...glow,side:T.DoubleSide,uniforms:{time,spin,streak,px},vertexShader:`
  attribute vec2 kind,side;uniform float time,spin,streak;uniform vec2 px;varying vec2 q;varying vec3 tint;varying float power,ratio;
  vec4 at(float a){return projectionMatrix*viewMatrix*vec4(position.z*vec3(sin(a)*cos(position.y),sin(position.y),-cos(a)*cos(position.y)),1.);}
  void main(){
   float a=position.x-spin,arc=streak*(.35+kind.x*.65);
   vec4 A=at(a-arc),B=at(a+arc);
   if(A.w<.2||B.w<.2){gl_Position=vec4(2.,2.,2.,1.);return;}
   vec2 u=A.xy/A.w*px,v=B.xy/B.w*px,d=v-u;float L=length(d);d=L>.01?d/L:vec2(1.,0.);
   float r=(.95+2.3*pow(kind.x,5.))*px.y/430.;
   vec4 p=side.x<0.?A:B;
   p.xy+=(d*side.x+vec2(-d.y,d.x)*side.y)*r/px*p.w;
   gl_Position=p;ratio=1.+L*.5/r;q=vec2(side.x*ratio,side.y);
   tint=mix(vec3(1.,.66,.40),mix(vec3(.84,.74,.95),vec3(1.,.97,.93),step(.62,kind.y)),step(.4,kind.y));
   power=(.5+.6*kind.x)*(.8+.2*sin(time*1.3+kind.y*40.))/(1.+L/r*.022);
  }`,fragmentShader:`
  varying vec2 q;varying vec3 tint;varying float power,ratio;
  void main(){float d=length(vec2(max(0.,abs(q.x)-ratio+1.),q.y));gl_FragColor=vec4(tint,power*(1.-smoothstep(.1,1.,d)));}`}),1)
 }
 // A soft shaft falls on the figure with no visible source.
 const beam=add(new T.PlaneGeometry(2.5,9),new T.ShaderMaterial({...glow,vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 v;void main(){gl_FragColor=vec4(1.,.70,.46,.17*pow(v.y,1.3)*smoothstep(0.,.25,v.y)*exp(-pow((v.x-.5)*4.5,2.)));}`}),2)

 // ---- Rocks: a slow spiral that parts around the pointer ---------------
 const rocks=[],belt=new T.Group();scene.add(belt)
 const lit={value:new T.Color(0,0,0)}
 const stone=new T.ShaderMaterial({uniforms:{time,lit},vertexShader:`
 attribute vec3 base,axis,push,kind;uniform float time;varying vec3 p,l;varying float near;
 void main(){
  float a=time*kind.y+kind.z,c=cos(a),s=sin(a);
  vec3 q=position*c+cross(axis,position)*s+axis*dot(axis,position)*(1.-c);
  vec4 m=modelMatrix*vec4(base+push,1.);m.xyz+=q*kind.x;
  vec4 v=viewMatrix*m;p=v.xyz;l=position;near=-v.z;gl_Position=projectionMatrix*v;
 }`,fragmentShader:`
 varying vec3 p,l;varying float near;uniform vec3 lit;
 float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
 void main(){
  if(near<1.6)discard;
  vec3 n=normalize(cross(dFdx(p),dFdy(p))),e=normalize(-p);
  float grit=.55*h(floor(l*19.))+.45*h(floor(l*47.));
  float key=max(0.,dot(n,normalize(vec3(.1,1.,.25)))),fill=max(0.,dot(n,normalize(vec3(-.7,.1,.6))));
  float rim=pow(1.-max(0.,dot(n,e)),3.);
  vec3 c=vec3(.235,.195,.195)*(.72+.4*grit)*(.12+2.1*key*key)+vec3(.15,.045,.03)*fill;
  // The edges catch fire on one side and starlight on the other.
  c+=rim*mix(vec3(1.,.36,.10),vec3(.62,.42,.52),smoothstep(-.4,.4,n.x))*.62;
  // Lit by whichever site is in front.
  c+=lit*.2*max(0.,dot(n,normalize(vec3(-p.x*.5,1.,-2.5))));
  c=mix(vec3(.028,.016,.022),c,exp(-max(0.,near-5.)*.075));
  gl_FragColor=vec4(c,1.);
 }`})
 {
  const n=lite?100:230,lists=[[],[],[]]
  for(let i=0;i<n;i++){
   const a=i*6*TAU/n+(rnd()-.5)*.5,r=6.6+(rnd()-.5)*3.6
   let y=-4.8+i/n*11.5+(rnd()-.5)*.7
   // Keep the band in front of the screens clear.
   if(r<7.2&&y>-1.3&&y<3.3)y+=y<1?-2.3:2.5
   const ax=new V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(),big=rnd()
   lists[i%3].push({x:sin(a)*r,y,z:-cos(a)*r,ax,scale:.05+big*big*big*.36,rate:(rnd()*2-1)*1.1,phase:rnd()*TAU,om:3.2-1.5*big,o:new V,v:new V})
  }
  lists.forEach((list,k)=>{
   // Chisel a ball with flat cuts so it breaks like stone.
   const pos=new T.IcosahedronGeometry(1,lite?2:4).attributes.position,g=new T.InstancedBufferGeometry(),p=new V
   const cuts=Array.from({length:13},()=>[new V(rnd()*2-1,rnd()*2-1,rnd()*2-1).normalize(),.5+rnd()*.34])
   for(let i=0;i<pos.count;i++){
    p.fromBufferAttribute(pos,i)
    for(const [side,at] of cuts){const over=p.dot(side)-at;if(over>0)p.addScaledVector(side,-over)}
    p.multiplyScalar(1+.035*sin(p.x*9+k)*sin(p.y*8+p.z*7))
    pos.setXYZ(i,p.x*(1.25+k*.22),p.y*(.95-k*.1),p.z)
   }
   g.setAttribute('position',pos)
   const put=(name,fn)=>{const b=new T.InstancedBufferAttribute(new Float32Array(list.flatMap(fn)),3);g.setAttribute(name,b);return b}
   put('base',o=>[o.x,o.y,o.z]);put('axis',o=>o.ax.toArray());put('kind',o=>[o.scale,o.rate,o.phase])
   const push=put('push',()=>[0,0,0]);push.setUsage(T.DynamicDrawUsage);g.instanceCount=list.length
   const m=new T.Mesh(g,stone);m.frustumCulled=false;belt.add(m);rocks.push({list,push,g})
  })
 }

 // ---- Ahmed, seen from behind, turning the dome with his raised hand ---
 const art=new Image,skin=new T.Texture(art);art.onload=()=>{skin.needsUpdate=true;wake()};dressed.then(src=>{art.src=src}).catch(()=>{})
 const swing={value:new T.Vector3},wind={value:0}
 const figure=add(new T.PlaneGeometry(1,1,96,110),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{skin:{value:skin},swing,wind,time,lit},vertexShader:`
 uniform vec3 swing;uniform float wind,time;varying vec2 a;
 vec2 turn(vec2 p,vec2 o,float r){p-=o;return o+vec2(cos(r)*p.x-sin(r)*p.y,sin(r)*p.x+cos(r)*p.y);}
 void main(){
  vec2 p=vec2(uv.x*580.,(1.-uv.y)*1024.);a=p;
  // The arm begins in the gap beside his head, so the hair and the jaw always stay whole.
  float low=smoothstep(150.,205.,p.y),arm=smoothstep(mix(358.,343.,low),mix(388.,405.,low),p.x)*(1.-smoothstep(212.,285.,p.y));
  float fore=arm*(1.-smoothstep(98.,182.,p.y)),hand=arm*(1.-smoothstep(41.,97.,p.y));
  float hem=smoothstep(380.,600.,p.y)*(1.-smoothstep(640.,760.,p.y));
  vec2 q=turn(p,vec2(436.,69.),hand*(swing.z*.35+.05*sin(time*1.7)));
  q=turn(q,vec2(424.,140.),fore*swing.y*.45);
  q=turn(q,vec2(380.,200.),arm*(swing.x*.62+.035*sin(time*1.1)));
  q.x-=hem*(wind*46.+5.*sin(time*2.+p.y*.012+p.x*.01));
  q.x-=smoothstep(480.,1000.,p.y)*wind*70.;
  q.y+=hem*6.*sin(time*1.6+p.x*.014);
  gl_Position=projectionMatrix*modelViewMatrix*vec4((q.x-290.)/1024.,(512.-q.y)/1024.,0.,1.);
 }`,fragmentShader:`
 uniform sampler2D skin;uniform vec3 lit;uniform float time;varying vec2 a;
 void main(){
  float x=a.x+502.,cut=570.-58.*smoothstep(456.,475.,a.y);
  if(x<cut||x>1055.)discard;
  vec4 c=texture2D(skin,vec2(x/1536.,1.-a.y/1024.));
  if(c.a<.04)discard;
  float l=dot(c.rgb,vec3(.33));c.rgb*=1.12+.8*smoothstep(.55,.95,l)*(.6+.4*sin(time*2.6+floor(a.x/11.)*3.+floor(a.y/11.)*7.));
  c.rgb+=lit*c.a*.22*l*(1.-smoothstep(300.,900.,a.y));gl_FragColor=c;
 }`}),6)

 // ---- Orbit lines around Ahmed, as in his mark -------------------------
 const orbits=[[1.12,.34,-.32,1],[.8,-.46,.38,-1.35]].map(([radius,tip,roll,pace])=>{
  const n=lite?96:160,at=[],index=[],g=new T.BufferGeometry()
  for(let i=0;i<=n;i++){at.push(i/n*TAU,-1,0,i/n*TAU,1,0);if(i<n){const k=i*2;index.push(k,k+1,k+2,k+2,k+1,k+3)}}
  g.setAttribute('position',new T.Float32BufferAttribute(at,3));g.setIndex(index)
  const o=add(g,new T.ShaderMaterial({...glow,side:T.DoubleSide,uniforms:{time,spin,streak,px,pace:{value:pace}},vertexShader:`
  uniform vec2 px;varying float a,s;
  vec4 at(float t){return projectionMatrix*modelViewMatrix*vec4(sin(t),0.,-cos(t),1.);}
  void main(){
   a=position.x;s=position.y;vec4 p=at(a),q=at(a+.02);
   vec2 d=normalize((q.xy/q.w-p.xy/p.w)*px);
   p.xy+=vec2(-d.y,d.x)*s*px.y/430.*7.*4.2/p.w/px*p.w;gl_Position=p;
  }`,fragmentShader:`
  uniform float time,spin,streak,pace;varying float a,s;
  void main(){
   float r=abs(s),line=exp(-r*r*160.)+.16*exp(-r*r*9.)*(1.-r);
   float run=fract((a*sign(pace)-time*.5*abs(pace)-spin*1.5*pace)/6.2831853);
   float comet=pow(run,7.);
   vec3 c=mix(vec3(1.,.36,.10),vec3(.72,.30,.36),.5+.5*sin(a+1.));
   gl_FragColor=vec4(mix(c,vec3(1.,.90,.78),comet*.8),line*(.3+comet*1.1+abs(streak)*1.6));
  }`}),7)
  o.scale.setScalar(radius);o.rotation.set(tip,0,roll);return o
 })
 // At top and bottom the scene thins out until only the window is left. The sites themselves stay clear.
 add(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,
  blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;void main(){
   float e=max(1.-smoothstep(0.,.2,v.y),smoothstep(.78,1.,v.y));
   gl_FragColor=vec4(0.,0.,0.,e*e*(3.-2.*e));
  }`}),9)

 // ---- Motion -----------------------------------------------------------
 // pos counts sites. One unit brings the next site to the front.
 let pos=-1.6,vel=0,target=0,W=1,H=1,narrow=false,hold=null,dragged=false,shown=-1,alive=false,visible=false,last=0,clock=0,lean=0,frontSince=0,ray=null
 const aim=new T.Vector2,soft=new T.Vector2,half=total/2
 const wrap=x=>((x+half)%total+total)%total-half
 function turnTo(slot){target=Math.round(pos+wrap(slot-pos));wake()}
 function go(n){target=Math.round(target)+n;wake()}
 // Quality steps down only when this device cannot keep its own display rate.
 const steps=door.light?[1.3,1.05,.85,.65]:[1.5,1.25,1,.8],weak=navigator.connection?.saveData||navigator.deviceMemory<=2
 let level=weak?2:0,beats=[],settle=30,before=0,fixed=false
 function grade(){
  const keep=[1,.85,.65,.5][level]
  starfield.setDrawRange(0,Math.floor(starCount*keep)*6)
  for(const {list,g} of rocks)g.instanceCount=Math.ceil(list.length*keep)
  host.dataset.quality=level
 }
 function pace(ms){
  if(settle-->0||ms>(door.light?500:120))return
  const enough=door.light&&ms>40?14:50;beats.push(ms);if(beats.length<enough)return
  const mean=beats.reduce((a,b)=>a+b)/beats.length,display=beats.sort((a,b)=>a-b)[5]
  beats=[]
  // If a step brought no gain, the scene was not the cause: take it back and stop.
  if(before&&mean>before*.93){level--;fixed=true;before=0;grade();size();return}
  before=0
  if(!fixed&&level<steps.length-1&&mean>Math.max(18.4,display*1.18)){before=mean;level++;settle=20;grade();size()}
 }
 function size(){
  W=host.clientWidth;H=host.clientHeight;if(!W||!H)return
  narrow=W/H<.85
  gl.setPixelRatio(Math.min(steps[level],devicePixelRatio,2100/W));gl.setSize(W,H,false)
  eye.aspect=W/H;eye.fov=narrow?58:45;eye.updateProjectionMatrix()
  px.value.set(view.width/2,view.height/2)
 }
 const port=new T.Matrix4,local=new T.Matrix4,full=new T.Matrix4,look=new V
 function layout(calm){
  const wide=narrow?Math.min(5,20.4*Math.tan(eye.fov*PI/360)*eye.aspect*.9):Math.min(4.9,eye.aspect*3.1)
  const step=narrow?.62:.8,R=6,cy=narrow?1.75:.78
  port.set(W/2,0,0,W/2,0,-H/2,0,H/2,0,0,1,0,0,0,0,1)
  local.set(1/EW,0,0,-.5,0,-1/EW,0,EH/EW/2,0,0,1,0,0,0,0,1)
  tabs.forEach(({el,hole,halo},i)=>{
   const o=wrap(i-pos),u=Math.abs(o)/half
   // Even spacing in view. The remaining arc is covered behind the camera.
   const a=step*o+Math.sign(o)*(PI-step*half)*u**6
   hole.position.set(sin(a)*R,cy+.42*sin(a)**2+(calm?0:.05*sin(clock*.8+i*2)),-cos(a)*R)
   hole.lookAt(look.set(0,cy*.7,2.4));hole.scale.setScalar(wide)
   hole.updateMatrixWorld()
   const near=Math.max(0,1-Math.abs(o))
   hole.material.uniforms.dim.value=.28*Math.min(1,Math.abs(o));hole.material.uniforms.turn.value=clamp(o,-1,1)
   halo.position.copy(hole.position).multiplyScalar(1.03);halo.quaternion.copy(hole.quaternion);halo.scale.copy(hole.scale)
   halo.material.uniforms.power.value=.12+.36*near
   full.multiplyMatrices(port,eye.projectionMatrix).multiply(eye.matrixWorldInverse).multiply(hole.matrixWorld).multiply(local)
   const e=full.elements,w0=e[15],w1=w0+e[3]*EW,w2=w0+e[7]*EH
   const open=Math.min(w0,w1,w2,w1+w2-w0)>.9
   hole.visible=halo.visible=open;el.style.visibility=open?'visible':'hidden'
   if(!open)return
   e[2]=e[6]=e[14]=e[8]=e[9]=e[11]=0;e[10]=w0
   el.style.transform='matrix3d('+e.map(n=>(n/w0).toFixed(9)).join(',')+')'
   el.style.zIndex=Math.round(40-(w0+w1)/2)
  })
 }
 function caption(){
  const now=((Math.round(pos)%total)+total)%total
  if(now===shown)return
  shown=now;frontSince=clock;stopClip()
  const item=projects[stops[now]]
  info.querySelector('strong').textContent=item.name
  info.querySelector('small').textContent=item.status+(item.url?(touchy?TXT.home.tap:TXT.home.click):'')
  more.setAttribute('aria-label',TXT.home.detailsLabel.replace('{name}',item.name))
 }
 // ---- The demonstration ------------------------------------------------
 // A ghost hand spins the dome, spins it back, then presses the live site and it opens.
 // It leaves the moment a visitor does something, and never returns once they have the idea.
 const live=Math.max(0,projects.findIndex(p=>p.url)),between=(a,b,t)=>{const k=clamp((t-a)/(b-a),0,1);return k*k*(3-2*k)}
 const ghost=make('div','uHand'+(touchy?' touch':'')),told=make('b'),trail=make('div','uTrail'),opened=make('div','uOpen'),page=make('img')
 ghost.innerHTML='<i></i>'+(touchy
  ?'<svg viewBox="0 0 46 60"><path d="M13 8a5 5 0 0 1 10 0v17c1-4.6 8.600-4.400 9 .6 1.600-3.800 7.600-3 7.700 1.500 1.700-2.500 5.300-1.400 5.300 2.200V41c0 11-7 17-16.500 17h-2C19.500 58 15 54 12 49L3.500 35.500C1 31 6.500 27.600 10 31l3 3.200z"/></svg>'
  :'<svg viewBox="0 0 34 44"><path d="M3 2v33l8.200-7.400 5.600 13 6.600-2.800-5.600-12.800H29z"/></svg>')
 ghost.append(told);page.alt='';opened.append(make('span','',(()=>{try{return new URL(projects[live].url).host}catch{return projects[live].name}})()),page)
 for(const el of [ghost,trail,opened]){el.setAttribute('aria-hidden','true');host.append(el)}
 let demo=null,arrived=false,learnt=false,played=0,rest=.3,growing=null
 const at=(el,x,y,s=1)=>el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+s.toFixed(3)+')'
 function stopDemo(){
  if(!demo)return
  if(hold?.id==='demo'){hold=null;target=Math.round(pos)}
  demo=null;rest=1.6;ghost.style.opacity=trail.style.opacity=0
  host.classList.remove('opened')
  if(growing){growing.updatePlaybackRate(-3);growing.play();growing=null}
 }
 function openPage(){
  const h=host.getBoundingClientRect(),r=tabs[live].el.getBoundingClientRect()
  const w=narrow?W*.78:Math.min(W*.72,(H*.84-40)*1.6),tall=narrow?Math.min(H*.84,w*1.95+40):w/1.6+40,x=(W-w)/2,y=(H-tall)/2
  Object.assign(opened.style,{left:x+'px',top:y+'px',width:w+'px',height:tall+'px'})
  host.classList.add('opened')
  growing=opened.animate([{opacity:0,transform:'translate('+(r.left-h.left-x)+'px,'+(r.top-h.top-y)+'px) scale('+r.width/w+','+r.height/tall+')'},{opacity:1,offset:.25},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'})
 }
 function demonstrate(dt){
  if(!demo){
   if(!arrived||learnt||played>1||hold||Math.abs(vel)>.6||Math.abs(target-pos)>.12||(rest-=dt)>0)return
   if(((target%total)+total)%total!==live){turnTo(live);return}
   const h=host.getBoundingClientRect(),r=tabs[live].el.getBoundingClientRect()
   if(!r.width)return
   demo={t:0,step:0,base:Math.round(target),x:r.left-h.left+r.width*.5,y:r.top-h.top+r.height*.6}
   page.src=narrow&&projects[live].phone||projects[live].image
  }
  const d=demo,t=d.t+=dt,A=W*(narrow?.84:.73),B=W*(narrow?.16:.28)
  const x=t<2.2?lerp(A,B,between(.75,1.7,t)):t<3.6?lerp(B,A,between(2.3,3.25,t)):lerp(A,d.x,between(3.6,4.35,t))
  const y=d.y+Math.sin(between(3.6,4.35,t)*PI)*H*.04+(1-between(0,.5,t))*30
  const grab=()=>hold={id:'demo',start:x,x,pos,moved:true}
  const let_go=n=>{if(hold?.id==='demo')hold=null;target=d.base+n;d.from=null}
  const does=[[.65,()=>{grab();d.from=x}],[1.8,()=>let_go(1)],[2.2,()=>{grab();d.from=x}],[3.4,()=>let_go(0)],[4.65,openPage],[6.7,()=>{host.classList.remove('opened');growing?.updatePlaybackRate(-1.3);growing?.play();growing=null}],[7.9,()=>{demo=null;played++;rest=7}]]
  while(demo&&d.step<does.length&&t>=does[d.step][0])does[d.step++][1]()
  if(hold?.id==='demo')hold.x=x
  const down=hold?.id==='demo'||t>4.5&&t<4.85
  const line=t<3.6?(touchy?TXT.home.swipe:TXT.home.drag):t<4.9?(touchy?TXT.home.tapVisit:TXT.home.clickVisit):t<6.7?TXT.home.inside:TXT.home.turn
  if(told.textContent!==line)told.textContent=line
  told.style.marginLeft=(clamp(x,90,W-104)-x).toFixed(1)+'px'
  ghost.classList.toggle('down',down)
  ghost.style.opacity=demo?between(0,.4,t)*(1-between(7.4,7.9,t)):0;at(ghost,x,y)
  trail.style.opacity=demo&&d.from!=null?.9:0
  if(d.from!=null){trail.style.width=Math.abs(x-d.from)+'px';trail.classList.toggle('back',x>d.from);at(trail,Math.min(x,d.from),y)}
 }
 new IntersectionObserver(([e])=>{arrived=e.intersectionRatio>=.6;if(!arrived){stopDemo();rest=.3}},{threshold:[0,.6]}).observe(host)
 // The site at the front plays its part of the existing showreel once.
 // Turkey Trainings keeps its still: its clip passes through empty frames.
 let clip=null
 function stopClip(){if(!clip)return;clip.ontimeupdate=clip.onplaying=null;clip.pause();clip.remove();clip.removeAttribute('src');clip.load();clip=null}
 function playClip(){
  const {el,id}=tabs[shown],slot=projects[id].reelSlot
  if(![1,2].includes(slot)||lite||navigator.connection?.saveData)return
  const from=slot*3.75,video=clip=make('video')
  video.muted=true;video.playsInline=true;video.preload='auto';video.src='assets/reel.mp4?v=2#t='+(from+.15)
  video.onplaying=()=>video.classList.add('on')
  video.ontimeupdate=()=>{if(video.currentTime>from+3.2)video.classList.remove('on');if(video.currentTime>from+3.6)video.pause()}
  el.append(video);video.play().catch(()=>{})
 }
 function shove(dt,calm){
  // Pointer ray in belt space. Rocks drift aside, then settle with weight.
  let from,dir
  if(ray&&!lite&&!calm){
   from=eye.position.clone();dir=new V(ray.x,ray.y,.5).unproject(eye).sub(from).normalize()
   const q=belt.quaternion.clone().invert();from.applyQuaternion(q);dir.applyQuaternion(q)
  }
  const d=new V,t=new V
  for(const {list,push} of rocks){
   let dirty=false
   list.forEach((o,i)=>{
    t.set(0,0,0)
    if(dir){
     d.set(o.x,o.y,o.z).sub(from);const along=d.dot(dir)
     if(along>0){d.addScaledVector(dir,-along);const r=d.length();if(r<2.4&&r>.001){const f=1-r/2.4;t.copy(d).multiplyScalar(.9*f*f*(3-2*f)/r)}}
    }
    if(t.lengthSq()+o.o.lengthSq()+o.v.lengthSq()<1e-7)return
    t.sub(o.o).multiplyScalar(o.om*o.om).addScaledVector(o.v,-.84*o.om)
    o.v.addScaledVector(t,dt);o.o.addScaledVector(o.v,dt)
    push.setXYZ(i,o.o.x,o.o.y,o.o.z);dirty=true
   })
   if(dirty)push.needsUpdate=true
  }
 }
 function draw(dt){
  const calm=calmly.matches,step=narrow?.62:.8
  if(!calm){clock+=dt;demonstrate(dt)}
  if(hold?.moved){
   const want=hold.pos-(hold.x-hold.start)/(W*(narrow?.85:.46)),old=pos
   pos=calm?want:lerp(pos,want,1-Math.exp(-dt*22));vel=lerp(vel,(pos-old)/Math.max(dt,.004),.35)
  }else if(calm){pos=target;vel=0}
  // Step the spring finely so a slow frame cannot throw it.
  else for(let i=0;i<4;i++){vel+=((target-pos)*17-vel*6.6)*dt/4;pos+=vel*dt/4}
  soft.lerp(aim,calm?0:1-Math.exp(-dt*3))
  const rate=calm?0:clamp(vel*step,-7,7)
  time.value=clock;spin.value=pos*step
  streak.value=lerp(streak.value,clamp(rate*.075,-.42,.42),1-Math.exp(-dt*14))
  // The hand leads in the direction of the swipe.
  lean=lerp(lean,clamp(-rate*.42+(hold?(hold.x-hold.start)/W*1.2:0),-1,1),1-Math.exp(-dt*9))
  // Shoulder first, then the elbow, then the hand. Inwards he stops before his arm would cover his head.
  const v=swing.value,to=lean<0?lean*.34:lean;v.x=calm?0:lerp(v.x,to,1-Math.exp(-dt*16));v.y=calm?0:lerp(v.y,v.x,1-Math.exp(-dt*11));v.z=calm?0:lerp(v.z,v.y*1.25-v.x*.25,1-Math.exp(-dt*9))
  wind.value=lerp(wind.value,clamp(-rate*.3,-1,1),1-Math.exp(-dt*5))
  space.spin=spin.value;space.rush=Math.abs(streak.value)<.002?0:streak.value
  belt.rotation.y=pos*step+clock*.03
  eye.position.set(sin(clock*.24)*.18+soft.x*.42,.1+soft.y*.22,4.2)
  eye.lookAt(0,.42,-4);eye.rotation.z+=(calm?0:.025*sin(clock*.19))+clamp(rate*.018,-.09,.09)
  eye.updateMatrixWorld()
  figure.scale.setScalar(narrow?1.7:1.78)
  figure.position.set(narrow?-.1:-.62,(narrow?-.62:-.9)+(calm?0:.035*sin(clock*1.05)),0)
  figure.rotation.z=-lean*.1
  beam.position.set(figure.position.x+.05,3.2,-.6)
  lit.value.lerp(hueOf(stops[((Math.round(pos)%total)+total)%total]),calm?1:1-Math.exp(-dt*4))
  for(const o of orbits)o.position.set(figure.position.x,figure.position.y+.12,0)
  shove(Math.min(dt,1/30),calm);layout(calm);caption()
  if(!clip&&!hold&&!calm&&Math.abs(vel)<.03&&clock-frontSince>1.1)playClip()
  gl.render(scene,eye)
 }
 const busy=()=>document.hidden||!visible||dialog.open||document.body.classList.contains('open')
 function loop(now){
  if(busy()){alive=false;space.rush=0;clip?.pause();return}
  pace(now-last)
  const dt=Math.min(.05,Math.max(0,now-last)/1000);last=now
  draw(dt)
  // With reduced motion, draw only in response to the visitor.
  if(calmly.matches&&!hold){alive=false;return}
  requestAnimationFrame(loop)
 }
 function wake(){
  if(alive||busy())return
  alive=true;beats=[];settle=Math.max(settle,8);last=performance.now()-16;requestAnimationFrame(loop)
 }
 grade()
 new IntersectionObserver(([e])=>{visible=e.intersectionRatio>.01;wake()},{threshold:[0,.012]}).observe(host)
 new ResizeObserver(()=>{size();wake()}).observe(host)
 document.addEventListener('visibilitychange',wake);dialog.addEventListener('close',wake)
 calmly.addEventListener('change',wake)
 new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']})

 // ---- Hand control -----------------------------------------------------
 host.addEventListener('pointerdown',e=>{
  dragged=false;stopDemo()
  if(e.button||hold||e.target.closest('.uAct'))return
  hold={id:e.pointerId,start:e.clientX,x:e.clientX,pos,moved:false}
 })
 host.addEventListener('pointermove',e=>{
  const r=host.getBoundingClientRect()
  aim.set((e.clientX-r.left)/W*2-1,1-(e.clientY-r.top)/H*2)
  ray=e.pointerType==='mouse'?aim:null
  if(!hold||hold.id!==e.pointerId)return
  hold.x=e.clientX
  if(!hold.moved&&Math.abs(hold.x-hold.start)>7){hold.moved=learnt=true;hold.pos=pos;host.setPointerCapture(e.pointerId);host.classList.add('held')}
  wake()
 })
 function release(e){
  if(!hold||hold.id!==e.pointerId)return
  // A finger that lands on a site is handed over to the dome mid-swipe. That is not letting go.
  if(e.type==='lostpointercapture'&&e.target!==host)return
  dragged=hold.moved
  if(hold.moved){
   const from=Math.round(hold.pos)
   target=Math.round(pos+clamp(vel*.42,-3,3))
   // A short, deliberate swipe still reaches the next site.
   if(target===from&&Math.abs(hold.x-hold.start)>45)target=from-Math.sign(hold.x-hold.start)
  }
  hold=null;host.classList.remove('held');wake()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(type,release)
 addEventListener('pointerup',release)
 host.addEventListener('pointerleave',()=>{ray=null;aim.set(0,0)})
 host.addEventListener('dragstart',e=>e.preventDefault())
 host.addEventListener('click',e=>{learnt=true;if(dragged){e.preventDefault();e.stopPropagation();dragged=false}},true)
 host.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault();learnt=true;stopDemo();go(e.key==='ArrowLeft'?-1:1)
  if(e.target.classList.contains('uTab'))tabs[stops[((target%total)+total)%total]].el.focus({preventScroll:true})
 })
 let side=0,rested
 host.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
  e.preventDefault();learnt=true;stopDemo();side+=e.deltaX
  if(Math.abs(side)>90){go(Math.sign(side));side=0}
  clearTimeout(rested);rested=setTimeout(()=>side=0,180)
 },{passive:false})
 view.addEventListener('webglcontextlost',()=>{visible=false;host.remove();work.classList.remove('universe')})
})()
