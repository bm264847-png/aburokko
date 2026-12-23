// A shared render pass for the dust cloud, landscape and photographic portraits.
const $=s=>document.querySelector(s),T=THREE,clamp=n=>Math.min(1,Math.max(0,n)),ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
// The opening needs only its own portrait. The pictures for the later scenes
// arrive one at a time behind it, in the order the scroll reaches them.
const frames=Array.from({length:7},()=>new Image),since=[]
function frame(i,src){
 const im=new Image;im.src=src
 im.decode().then(()=>{frames[i]=im;since[i]=performance.now()}).catch(()=>{})
}
const arrived=i=>quiet?1:ease(0,600,performance.now()-since[i])
function fetchFrames([i,...rest]){
 if(i===undefined)return
 const s=document.createElement('script');s.src='assets/frame-'+i+'.js?v=3'
 s.onload=s.onerror=()=>{s.remove();fetchFrames(rest)};document.body.append(s)
}
const scene=$('#scene'),plate=document.createElement('canvas'),ctx=plate.getContext('2d')
let mouse=false
let W,H,scale,px=.5,py=.4,trail=Array.from({length:14},(_,i)=>new T.Vector2(.5-i*.015,.6)),lastMove=-500
let gpu
const scenes=[] // built in the background before anything is drawn
try{gpu=new T.WebGLRenderer({canvas:scene,alpha:false});gpu.debug.checkShaderErrors=false}catch{plate.style.filter='sepia(.8) saturate(1.5) hue-rotate(-27deg) brightness(.82)';scene.replaceWith(plate)}
const output=new T.Scene,cam=new T.Camera,tex=new T.CanvasTexture(plate)
tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
const uni={pic:{value:tex},path:{value:trail},size:{value:1},age:{value:0},time:{value:0},photo:{value:0},shift:{value:0},fire:{value:null},veil:{value:1},stars:{value:null},lit:{value:0}}
scenes.push([output,null]);output.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:uni,vertexShader:`
varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
varying vec2 v;uniform sampler2D pic,fire,stars;uniform vec2 path[14];uniform float age,size,time,photo,shift,veil,lit;
float hash(vec2 p){return fract(sin(dot(p,vec2(17.32,42.71)))*5398.42);}
void main(){
 vec2 ratio=vec2(size,1.),pos=v*ratio;
 // Short, overlapping capillary waves. Old samples spread and lose energy.
 vec2 slope=vec2(0.);
 float glint=0.;
 if(age>.001){
  float width=.059*min(1.,size*1.4);
  for(int i=0;i<14;i+=2){
   float lag=float(i)/13.;
   vec2 d=(pos-path[i]*ratio)/width;
   float r=length(d);
   float wave=r-.24-lag*.58-(1.-age)*.48;
   float envelope=exp(-wave*wave*15.)*(1.-lag)*age;
   vec2 n=d/max(.12,r);
   slope+=n*sin(12.*wave)*envelope;
   glint+=dot(n,vec2(-.6,.8))*cos(12.*wave)*envelope;
  }
 }
 vec2 uv=v+slope*min(1.,size*1.4)*.00125/ratio;
 float grain=hash(floor(gl_FragCoord.xy)+floor(time*15.));
 float scan=hash(vec2(floor(uv.y*61.),floor(time*9.)));
 uv.x+=shift*(scan-.5)*.21;
 if(photo>.01){
  uv+=photo*vec2(.002*sin(time+uv.y*16.),.003*cos(time+uv.x*13.));
  uv.y+=shift*.16*(hash(floor(uv*148.))-.5);
 }
 vec3 c=texture2D(pic,uv).rgb;
 if(lit>.001)c=min(vec3(1.),c+lit*texture2D(stars,uv).rgb);
 // The opening fire is its own layer until the cloud takes over.
 if(veil<.999)c=mix(texture2D(fire,uv).rgb,c,veil);
 if(photo>.001){
 float l=dot(c,vec3(.299,.587,.114));
 // Pulsing lidar scan, with the same UV displacement as the glass trail.
 vec2 grid=uv*ratio*210.;
 grid.x+=.5*mod(floor(grid.y),2.);
 vec2 cell=fract(grid)-.5;
 float dotLight=1.-smoothstep(.12+.2*l,.47+.11*l,length(cell));
 float scatter=hash(floor(grid));
 float streak=sin(uv.y*21.-time*1.6+sin(uv.x*12.+time));
 float sheen=pow(.5+.5*streak,8.);
 float halftone=l*(.32+dotLight*1.24+grain*.14)+dotLight*scatter*sheen*.29*smoothstep(.01,.17,l);
 vec2 h=(uv-vec2(.5,.20))*vec2(size,2.8);
 float radius=length(h);
 float angle=atan(h.y,h.x);
 float ripple=radius+.018*sin(angle*7.+time)+.013*cos(angle*15.-time*1.7)+.012*sin(h.x*31.+time*2.);
 float phase=ripple*85.-time*3.7;
 float waves=pow(max(0.,cos(phase)),19.)+.24*pow(max(0.,sin(phase*2.6)),6.);
 float arcs=smoothstep(.10,.35,radius)*(1.-smoothstep(.45,.93,radius))*(.6+.4*cos(angle*3.+time));
 float field=arcs*(.17+waves)*(.13+.87*pow(.5+.5*sin(phase*.14+angle*4.+time),3.));
 float col=floor(uv.x*size*97.);
 float rain=fract(uv.y*.6+time*(.06+.12*hash(vec2(col,6.)))+hash(vec2(col,1.)));
 float spark=step(.81,hash(vec2(col,3.)))*step(.76,fract(uv.x*size*97.))*pow(1.-rain,5.);
 spark*=hash(vec2(col,floor(uv.y*164.+time*3.)))*smoothstep(.16,.52,abs(h.x));
 vec3 toned=vec3(.95,.82,.80)*(halftone+field+spark+.27*shift*scan);
 c=mix(c,toned,photo);
 }

 // Moonlight becomes firelight.
 float cold=max(0.,c.b-c.r);c+=cold*vec3(1.75,.04,-.85);c.b=min(c.b,c.r);c.g=min(c.g,c.r*.6+c.b*.4);c*=mix(vec3(1.),vec3(1.05,.90,.79),veil*(1.-photo));
 c+=vec3(.032,.023,.018)*glint+.012*(grain-.5);
 gl_FragColor=vec4(c,1.);
}`})))
const dots=Array.from({length:1100},()=>{
 let a=Math.random()*6.283,r=Math.pow(Math.random(),.59),y=Math.random()*2-1
 return [a,r,y,Math.random(),Math.random()]
})
// The mark as an atom: every setting of that animation lives in logo-atom.js.
const {sin,cos,PI}=Math,TAU=PI*2,{ORBITS,TURN,phase,mark}=logoAtom
let circle=0
// Everything follows one smooth phase: a slow glide past the mark, never a stop.
// 0: the still mark the fire leaves behind. 1: the living atom. It changes over time, not with
// the scroll, so it can never be caught halfway, and it always flies home before the fire returns.
let grown=0
function grow(p,dt){
 if(p<.36){grown=circle=0;return 0}
 const wake=p>(grown>0?.53:.54)
 grown=quiet?+wake:clamp(grown+(wake?dt/1.5:-dt/1.05))
 if(!grown)circle=0
 return blaze?ease(0,.30,grown)*ease(.36,.41,p):0
}
// On a tall screen it lowers itself while the words are above it, then rises again.
const perch=(p,t)=>H*(.39+.035*Math.sin(t*.33)*(W<H?.4:1)+(W<H&&W<741?.105*ease(.40,.47,p)*(1-ease(.60,.67,p))-.035*ease(.60,.67,p):0))
const span=()=>Math.min(W,H)*(W<741?.33:.25)
const living=gpu&&(()=>{
 const {world,pose}=logoAtom.build()
 const target=new T.WebGLRenderTarget(2,2,{depthBuffer:false,generateMipmaps:false});scenes.push([world,target]);uni.stars.value=target.texture
 let touch=0
 return (x,y,radius,t,dt,bloom,now)=>{
  if(target.width!==plate.width||target.height!==plate.height)target.setSize(plate.width,plate.height)
  touch+=((quiet||!mouse||now-lastMove>650?0:1)-touch)*(1-Math.exp(-dt*5))
  pose({circle,grown,x,y,radius,t,bloom,W,H,scale,poke:[px*W,py*H,touch]})
  gpu.setRenderTarget(target);gpu.render(world,cam);gpu.setRenderTarget(null)
  uni.lit.value=1
 }
})()
// Phones start a little softer, and step down further only when they fall behind.
const sharp=door.light?[1.25,1,.8,.62]:[1.5];let softer=0,behind=0,quickest=1
function keepUp(dt){
 if(!door.light||quiet||dt<=0||dt>=.08&&behind<.01&&quickest<.03)return
 quickest=Math.min(quickest+.00004,dt)
 behind+=((dt>.040||dt>.022&&quickest<.0175?1:0)-behind)*(1-Math.exp(-dt*1.8))
 if(behind>.62&&softer<sharp.length-1){softer++;behind=0;fit(true)}
}
function fit(again){
 // The address bar of a phone comes and goes. That is not a new size.
 if(again!==true&&W===innerWidth&&H===$('.pin').offsetHeight)return
 tex.dispose();W=innerWidth;H=$('.pin').offsetHeight;scale=Math.min(sharp[softer],devicePixelRatio,1780/W)
 plate.width=W*scale;plate.height=H*scale;ctx.setTransform(scale,0,0,scale,0,0)
 if(gpu)gpu.setSize(plate.width,plate.height,false)
 uni.size.value=W/H
}
fit();addEventListener('resize',fit)
addEventListener('pointermove',e=>{mouse=e.pointerType==='mouse';px=e.clientX/W;py=e.clientY/H
 const now=performance.now()
 if(now-lastMove>470)for(const point of trail)point.set(px,1-py)
 lastMove=now})
let even=false,held=false
function cosmos(p,t,dt,now,busy,keep){
 held=false
 const bloom=Math.max(ease(.377,.479,p),keep),light=Math.max(ease(.377,.426,p),keep)
 if(p<.48){
  if(blaze){ctx.fillStyle='#03060b';ctx.fillRect(0,0,W,H)}else heartSequence(p,t)
 }
 if(!bloom)return
 if(!quiet)circle=(circle+grown*dt/TURN)%1
 const y=perch(p,t);p=clamp((p-.445)*2.27)
 // On a fast screen the land below is repainted every other frame, the orbits every frame.
 even=!even;held=living&&!busy&&bloom===1&&(door.light||dt<.0125)&&!even
 if(held)return living(W*.5,y,span()*(1+.05*ease(.025,.7,p)),t,dt,light,now)
 let zoom=1-ease(.025,.7,p),s=Math.min(W,H),x=W*.5,im=frames[0]
 ctx.globalAlpha=bloom;ctx.fillStyle='#08090d';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1
 if(im.naturalWidth){
 let height=Math.min(H*1.26,Math.max(H,W/1.777))*(1+zoom*.77),width=Math.max(W,height*(W<H?.99:1.777))
 ctx.globalAlpha=ease(.01,.35,p)*arrived(0);ctx.drawImage(im,x-width*.5,H*.48-height*.48,width,height)
  const man=frames[6],feet=H*.48+height*.259
  if(man.naturalWidth){
   const high=height*.094,wide=high*man.width/man.height
   drawField(x,feet,high,t,ease(.165,.37,p),false,y)
   ctx.save();ctx.globalAlpha=ease(.14,.36,p)*arrived(6)
   ctx.translate(x,feet);ctx.scale(high,high)
   const shadow=ctx.createRadialGradient(0,0,0,0,0,.55)
   shadow.addColorStop(0,'#071122bf');shadow.addColorStop(1,'#040b1300')
   ctx.save();ctx.scale(.8,.12);ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore()
   ctx.drawImage(man,-wide/high*.5,-.995,wide/high,1)
   ctx.restore()
   drawField(x,feet,high,t,ease(.165,.37,p),true,y)
  }
  ctx.globalAlpha=1
 }
 const radius=span()*(1+.05*(1-zoom))
 let halo=ctx.createRadialGradient(x,y,0,x,y,radius*1.7)
 halo.addColorStop(0,'#ff9a5230');halo.addColorStop(.5,'#c23c0a14');halo.addColorStop(1,'#c23c0a00')
 ctx.globalAlpha=bloom;ctx.fillStyle=halo;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1
 if(living)return living(x,y,radius,t,dt,light,now)
 // The same orbits, drawn plainly.
 ctx.fillStyle='#ffe6d1';ctx.globalAlpha=bloom*.8
 const G=ease(0,1,grown),w=phase(circle),open=ease(.03,.26,sin(w*PI)**2),glide=(w-sin(w*TAU)/TAU)*TAU,size=Math.max(.5,radius*mark.step*.44)
 for(const d of mark.dots){
  const [lean,long,narrow,,turns]=ORBITS[d.o],th=d.from+(d.to-d.from)*open+glide*Math.sign(turns),far=d.far+(1-d.far)*open,a=long*(far*cos(th)*G+d.far*cos(d.from)*(1-G)),b=narrow*(far*sin(th)*G+d.far*sin(d.from)*(1-G))
  ctx.fillRect(x+radius*(a*cos(lean)-b*sin(lean)+.0098)-size,y-radius*(a*sin(lean)+b*cos(lean)+.0116)-size,size*2,size*2)
 }
 ctx.globalAlpha=1
}
function paint(p,t,dt,now,slide,flash){
 keepUp(dt)
 const f=ease(.75,.835,p),keep=grow(p,dt),veil=blaze?Math.max(ease(.428,.482,p),keep):1
 if(veil<1)blaze.render(p,t,dt)
 uni.veil.value=veil;uni.lit.value=0;if(f>=1||!veil)held=false
 if(!veil);
 else if(f<1)cosmos(p,t,dt,now,f>0,keep)
 else {ctx.fillStyle='#03080d';ctx.fillRect(0,0,W,H)}
 if(f>0){
 let im=frames[slide+1]
 if(im.naturalWidth){
 const crop=[.5,slide?.34:.46],w=(slide===0?Math.max(W,H*1.49):Math.max(W*.72,H*1.02))*(1+.03*Math.sin(t*.5)+.15*flash),h=w*im.height/im.width
 uni.lit.value*=(1-f*arrived(slide+1))*(1-.5*f)
 // The other three are cut out, so the dark has to reach the edges by itself.
 ctx.save();ctx.globalAlpha=f*arrived(slide+1);if(slide){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H)}
 ctx.drawImage(im,W*.5-w*crop[0]+(quiet?0:px-.5)*5,H*.39-h*crop[1],w,h)
 let g=ctx.createRadialGradient(W*.5,H*.38,0,W*.5,H*.38,Math.min(W*.55,H*.75)*(slide===3?1.55:1))
 g.addColorStop(0,'#01061122');g.addColorStop(.5,'#01061377');g.addColorStop(1,'#01050cfb');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
 ctx.restore()
 }}
 if(!gpu)return
 let fade=quiet?0:1-ease(35,460,now-lastMove)
 let k=1-Math.exp(-dt*25)
 trail[0].lerp(new T.Vector2(px,1-py),k)
 for(let i=13;i>0;i--)trail[i].lerp(trail[i-1],Math.min(.96,k*1.65))
 uni.age.value=fade;uni.photo.value=f;uni.shift.value=flash;uni.time.value=t
 if(veil&&!held)tex.needsUpdate=true
 gpu.render(output,cam)
}
// The opening portrait is 1500 × 1992. The dots and the fire share these
// coordinates, so the flame stays on his chest at every screen size.
function opening(p){
 const sky=ease(.27,.43,p),width=Math.max(W*1.1,H*(W<H?1.12+.34*(1-ease(.55,.8,W/H)):.86))*(1+.05*ease(0,.2,p)),height=width*1992/1500
 return [W*.5-width*.54,Math.min(0,H*.31-height*.3)+H*.5*sky*sky,width,height]
}
// Simple version for browsers without WebGL. blaze.js draws the full one.
const likeness=new Image;likeness.src=portrait.picture
likeness.decode().catch(()=>{}).then(()=>setTimeout(()=>{scene.classList.add('ready');fetchFrames([0,6,1,2,3,4])},60))
let cutout=null
function studio(){
 // The figure as light dots, prepared once.
 if(cutout||!likeness.naturalWidth||!studio.mask)return cutout
 if(!studio.mask.naturalWidth)return null
 const w=1000,h=1328,make=im=>{const k=document.createElement('canvas'),x=k.getContext('2d');k.width=w;k.height=h;x.drawImage(im,0,0,w,h);return [k,x,x.getImageData(0,0,w,h)]}
 const [k,x,d]=make(likeness),m=make(studio.mask)[2].data,a=d.data
 x.clearRect(0,0,w,h)
 for(let r=0,y=2;y<h;r++,y+=5)for(let u=2+r%2*2.5;u<w;u+=5){
  const i=(y*w+(u|0))*4;if(m[i]<20)continue
  const l=Math.pow(clamp(((a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255-.02)*1.7),1.1)+.05
  x.fillStyle='rgba(184,217,255,'+Math.min(1,l*1.2)*m[i]/255+')';x.beginPath();x.arc(u,y,.7+1.8*Math.sqrt(l),0,6.284);x.fill()
 }
 return cutout=k
}
if(!gpu){studio.mask=new Image;studio.mask.src=portrait.figure}
function heartSequence(p,t){
 const [x,y,w,h]=opening(p),left=1-ease(.3,.4,p),cx=x+w*.54,cy=y+h*.452,{sin}=Math,im=studio()
 ctx.fillStyle='#030509';ctx.fillRect(0,0,W,H)
 if(im){ctx.globalAlpha=left;ctx.drawImage(im,x,y,w,h)}
 ctx.globalCompositeOperation='lighter'
 const r=w*(.08+.10*ease(.03,.2,p))*(1+.04*sin(t*2)),g=ctx.createRadialGradient(cx,cy,0,cx,cy,r)
 for(const [d,c] of [[0,'255,226,186,.9'],[.12,'255,130,60,.55'],[.45,'255,80,24,.16'],[1,'120,24,10,0']])g.addColorStop(d,'rgba('+c+')')
 ctx.globalAlpha=left;ctx.fillStyle=g;ctx.fillRect(cx-r,cy-r,r*2,r*2)
 for(let i=0;i<200;i++){
  const [a,b,,k,l]=dots[i],u=(k+t*(.012+.03*l))%1
  ctx.globalAlpha=(1-ease(.4,.48,p))*sin(u*3.14)*.55;ctx.fillStyle=i%4?'#b8d9ff':'#ff8a4a'
  ctx.beginPath();ctx.arc((a/6.283)*W+sin(t*.5+b*20)*12,H*(1.05-1.1*u),.5+l*.9,0,6.284);ctx.fill()
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
