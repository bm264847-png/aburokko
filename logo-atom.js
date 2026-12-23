// Ahmed's logo, alive: the eye opens into an atom and closes again, without end.
// This file owns that animation. Every setting that gives it its character is here, so the
// logo moves the same way wherever it is used (the About page, the main page, whatever is next).
// Needs three.min.js and assets/mark-dots.js first.
//   logoAtom.ORBITS  the four orbits    logoAtom.TURN  seconds for one full turn
//   logoAtom.phase   the glide          logoAtom.build()  gives {world, cloud, pose}
//   logoAtom.show(canvas, renderer)     draws it on a page, using a renderer the page already has
const logoAtom=(()=>{
const T=THREE,{sin,cos,PI}=Math,TAU=PI*2,ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
// His mark, alive, as an atom. A flat oval is what a round orbit looks like when it leans
// away, so the mark is an atom seen from the one angle that lines everything up. Its orbits
// are closed streams of light that flow at one steady speed and never stop. The view glides
// around them without ever standing still, and each time it lines up, his mark surfaces.
// For each orbit: the way it leans, how long and how narrow the oval is, which side is near,
// how many times its light goes round in one turn, and how many times it rolls over. Only one
// of the large orbits rolls: that keeps them all at least 47 degrees apart at every moment.
const ORBITS=[[.414,.875,.403,1,3,1],[2.578,.86,.40,-1,-3,0],[1.5708,.93,.36,1,3,0],[0,.50,.23,-1,-5,-2]]
const mark=(()=>{
 const {list,step}=markDots,n=list.length/6,HOME=[2,2,1,2,2,1,0,1,1,2,2,2,2,0,1,1,3,3,3],dots=[]
 for(let i=0;i<n*6;i+=6){
  const x=(list[i]+list[i+1]*256)/32767.5-1,y=(list[i+2]+list[i+3]*256)/32767.5-1,o=HOME[list[i+5]],[lean,long,narrow]=ORBITS[o],a=x-.0098,b=y-.0116
  const u=(a*cos(lean)+b*sin(lean))/long,v=(b*cos(lean)-a*sin(lean))/narrow
  dots.push({0:x,1:y,way:list[i+4]/255*TAU-PI,o,far:Math.hypot(u,v),from:Math.atan2(v,u)})
 }
 // In orbit the dots of a ring are evenly spaced, in the order they already have.
 for(let o=0;o<4;o++){
  const own=dots.filter(d=>d.o===o).sort((a,b)=>a.from-b.from),mean=own.reduce((s,d,k)=>s+d.from-k/own.length*TAU,0)/own.length
  own.forEach((d,k)=>{d.to=k/own.length*TAU+mean})
 }
 return {step,dots}
})()
const TURN=18 // seconds
const phase=c=>c-.76*sin(c*TAU)/TAU
// The cloud of light itself.
function build(){
 const form=[],kind=[],ring=[],{random}=Math,put=(f,k,r)=>{form.push(...f);kind.push(...k);ring.push(...r)}
 // The mark, combed into fine threads that follow each strand.
 for(const d of mark.dots)for(let k=-1;k<2;k++)put([d.far,d.from,d.to],[random(),random(),d.way,0],[d.o,k])
 // The streams: three fine threads on each orbit, evenly spaced, with a little dust around them.
 for(let o=0;o<4;o++){
  const n=o<3?560:350
  for(let k=0;k<3;k++)for(let i=0;i<n;i++)put([1,(i+k/3)/n*TAU,0],[random(),random(),0,1],[o,k])
  for(let i=0;i<n*.8;i++)put([1,random()*TAU,random()*TAU],[random(),random(),1,1],[o,0])
  for(let e=0;e<2;e++)put([1,e*PI,0],[random(),random(),0,2],[o,0]) // two electrons
 }
 for(let i=0;i<320;i++){const z=1-2*(i+.5)/320,a=i*2.39996,q=Math.sqrt(1-z*z);put([q*cos(a),z,q*sin(a)],[random(),random(),random(),3],[3,0])}
 put([0,0,0],[0,0,0,5],[3,0])
 for(let i=0;i<420;i++)put([0,0,0],[random(),random(),random(),4],[0,1])
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(form,3));g.setAttribute('kind',new T.Float32BufferAttribute(kind,4));g.setAttribute('ring',new T.Float32BufferAttribute(ring,2))
 const list=()=>ORBITS.map(()=>new T.Vector3)
 const u={view:{value:new T.Vector2},mid:{value:new T.Vector2},poke:{value:new T.Vector3},radius:{value:1},circle:{value:0},time:{value:0},bloom:{value:0},dpr:{value:1},grid:{value:mark.step},grown:{value:0},whole:{value:0},away:{value:0},open:{value:0},glide:{value:0},
  A:{value:list()},B:{value:list()},N:{value:list()},spec:{value:ORBITS.map(o=>new T.Vector4(o[1],o[2]/o[1],o[4],o[0]))}}
 const cloud=new T.Points(g,new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,
 vertexShader:`attribute vec4 kind;attribute vec2 ring;uniform vec2 view,mid;uniform vec3 poke,A[4],B[4],N[4];uniform vec4 spec[4];uniform float radius,circle,time,bloom,dpr,grid,away,open,glide,grown,whole;varying vec3 tint;varying float R,soft;
const vec2 eye=vec2(.0098,.0116);const float TAU=6.28318;
void main(){
 vec2 at;float size,a,heat=0.,raw=0.,eyed=0.;soft=0.;
 if(kind.w>3.5&&kind.w<4.5){
  float climb=fract(kind.y+time*(.006+.016*kind.z));
  at=vec2((kind.x*1.2-.1)*view.x+radius*.1*sin(time*.3+kind.z*40.),view.y*(1.05-1.1*climb));
  size=.5+1.3*kind.z*kind.z*kind.z;a=.34*sin(climb*3.14)*(.5+.5*sin(time*(.5+kind.x)+kind.y*50.));heat=kind.x*.5;
 }else{
  int o=int(ring.x+.5);vec4 own=spec[o];vec3 p;float glow=1.,big=1.,way=sign(own.z),inner=step(2.5,ring.x);
  // The electrons run a little faster than the stream and light it as they pass.
  float chase=circle*(own.z+way)*TAU+ring.x*.9;
  if(kind.w<1.5){
   float th,far=1.,tail;vec3 e;
   if(kind.w<.5){th=mix(position.y,position.z,open)+glide*way*TAU;far=mix(position.x,1.,open);}
   else th=position.y+circle*own.z*TAU;
   tail=fract((th-chase)*way/TAU*2.);
   float head=pow(tail,5.);
   e=A[o]*cos(th)+B[o]*sin(th);p=e*far*own.x;
   if(kind.w<.5){
    // Where this dot belongs in the mark, and how far it has left the still one behind.
    vec2 lean=vec2(cos(own.w),sin(own.w)),spot=position.x*own.x*vec2(cos(position.y),own.y*sin(position.y));
    vec3 home=vec3(lean*spot.x+vec2(-lean.y,lean.x)*spot.y,0.);
    float free=smoothstep(0.,1.,clamp(grown*1.35-.35*kind.y,0.,1.));raw=1.-free;eyed=exp(-dot(home.xy,home.xy)*16.);
    // The mark itself. Its light runs along the strands and it melts into the streams.
    vec2 along=vec2(cos(kind.z),sin(kind.z));
    float place=dot(p.xy,along),run=.5+.5*sin(place*7.-time*1.25+3.*floor(kind.z*2.));
    p+=vec3(along*(ring.y*grid*.36+.010*sin(time*.6+place*9.)),0.)*(1.-open)*free;
    p+=(e*cos(kind.x*TAU)+N[o]*sin(kind.x*TAU))*.05*kind.y*open;
    // On its way home it follows a slow arc.
    vec3 gap=home-p;p=mix(home,p,free)+vec3(-gap.y,gap.x,0.)*.34*sin(free*3.1416)*(.4+kind.x);
    glow=(.34+.10*kind.x)*(.50+.95*run*run);big=.66;
    // Slow rings of light keep leaving the eye.
    glow*=1.+.42*sin(length(position.x*vec2(cos(position.y),own.y*sin(position.y)))*own.x*9.-time*1.35);
    float seen=1.-open*free;glow*=seen*seen;eyed+=2.*(1.-seen);
    heat=smoothstep(.34,.20,length(p.xy));
   }else{
    // Three threads wind around one another and close up where an electron is.
    float braid=th*(inner>.5?3.:5.)*way+ring.y*TAU/3.-circle*TAU*4.*way,w=mix(.034,.026,inner)*(1.-.80*head)*mix(.55,1.,open);
    if(kind.z>.5){braid=position.z;w*=.5+1.7*kind.x*kind.x;}
    p+=(e*cos(braid)+N[o]*sin(braid))*w;
    glow=.42+.80*head+.12*sin(th*2.);big=mix(.60,.84,head);
    if(kind.z>.5){glow*=.38;big*=.72;}
    glow*=(ring.x<1.5?mix(.26,1.,open):open)*whole*whole;
    heat=clamp(.10+.62*inner+.42*(1.-tail)-.7*head,0.,1.);
   }
   // Where another orbit passes in front, this one disappears behind it.
   for(int j=0;j<4;j++){
    if(j==o)continue;
    float nz=N[j].z;nz=abs(nz)<.12?(nz<0.?-.12:.12):nz;
    float k=-dot(N[j],p)/nz;
    float d=abs(length(p+vec3(0.,0.,k))-spec[j].x)*abs(nz);
    glow*=1.-.90*open*smoothstep(.0,.08,k)*(1.-smoothstep(.035,.085,d));
   }
  }else if(kind.w<2.5){
   float th=position.y+chase;
   p=(A[o]*cos(th)+B[o]*sin(th))*own.x;soft=1.;big=8.5;
   glow=(ring.x>1.5?open:.45+.55*open)*whole*whole;heat=.45;
  }else if(kind.w<3.5){
   float f=circle*TAU*3.,c=cos(f),s=sin(f);p=position*(.060+.022*away)*(1.+.08*sin(time*2.1));
   p.xz=mat2(c,s,-s,c)*p.xz;glow=(.34+.12*sin(time*1.4+kind.y*19.))*whole;big=.66;heat=.25+.4*kind.x;
  }else{p=vec3(0.);soft=1.;big=26.+3.*sin(time*2.1)+16.*away;glow=(.34+.26*away)*whole;heat=.8;}
  float near=1./(1.-p.z*.30*away),front=smoothstep(-.70,.70,p.z);
  at=mid+radius*(p.xy*near+eye)*vec2(1.,-1.);
  size=radius*grid*.45*near*big*(soft>.5?1.:.90+.2*kind.x);
  a=glow*mix(1.,mix(.34,1.30,front),kind.w<2.5?.25+.75*away:.3);heat=clamp(heat+.5*away*(.5-front)*step(kind.w,2.5),0.,1.);
 }
 // The still mark: the same dots, in the same places and colours, as the fire left them.
 size=mix(size,radius*grid*.42,raw);
 // A pointer parts the light.
 vec2 off=at-poke.xy;float l=length(off)+.01;at+=off/l*radius*.13*poke.z*exp(-l*l/(radius*radius*.10));
 a=mix(a,.36*(eyed>1.?3.-min(eyed,3.):1.),raw)*bloom;
 float px=size*dpr;R=max(px,.6);a*=min(1.,px*px/(R*R));
 tint=mix(vec3(1.,.83,.71),vec3(1.,.40,.13),clamp(heat,0.,1.));
 vec3 ash=mix(vec3(.90,.81,.86),vec3(1.,.42,.16),smoothstep(.04,.42,eyed*1.05));ash=mix(ash,vec3(1.,.87,.76),smoothstep(.62,1.15,eyed*1.05));
 tint=mix(tint,ash,raw)*a;
 gl_PointSize=2.*R+2.;gl_Position=a<.004?vec4(2.,2.,2.,1.):vec4(at.x/view.x*2.-1.,1.-at.y/view.y*2.,0.,1.);
}`,fragmentShader:`varying vec3 tint;varying float R,soft;void main(){
 float l=length(gl_PointCoord-.5)*(2.*R+2.);
 if(soft>.5){float q=l/R;if(q>=1.)discard;float f=(1.-q*q);gl_FragColor=vec4(tint*(f*f*f*.55+.9*exp(-q*q*70.)*vec3(1.,1.25,1.5)),1.);return;}
 float c=clamp(R+.5-l,0.,1.);if(c<=0.)discard;gl_FragColor=vec4(tint*c,1.);}`}))
 cloud.frustumCulled=false
  const world=new T.Scene,turned=new T.Euler,spin=new T.Quaternion,axis=new T.Vector3;world.add(cloud)
  // circle: how far round, 0 to 1. grown: 0 the still mark, 1 alive. x, y, radius: in pixels.
  const pose=({circle,grown=1,x,y,radius,t,bloom=1,W,H,scale=1,poke=[0,0,0]})=>{
   // Once around in one turn.
   const G=ease(0,1,grown),w=phase(circle),s=sin(w*PI)**2,open=ease(.03,.26,s),still=sin(w*TAU)/TAU,round=(w-.55*still)*TAU,roll=(w-still)*TAU
   turned.set(.30*open*sin(round*.5),round,0,'XYZ')
   ORBITS.forEach(([lean,long,narrow,side,,rolls],o)=>{
    const a=u.A.value[o].set(cos(lean),sin(lean),0),flat=narrow/long
    axis.copy(a);spin.setFromAxisAngle(axis,roll*rolls)
    const b=u.B.value[o].set(-sin(lean)*flat,cos(lean)*flat,side*Math.sqrt(1-flat*flat)).applyQuaternion(spin)
    a.applyEuler(turned);b.applyEuler(turned)
    a.lerp(axis,1-G);b.lerp(axis.set(-sin(lean)*flat,cos(lean)*flat,0),1-G);u.N.value[o].crossVectors(a,b).normalize()
   })
   u.grown.value=grown;u.whole.value=G;u.open.value=open;u.glide.value=w-still;u.away.value=ease(0,.3,s)*G
   u.view.value.set(W,H);u.mid.value.set(x,y);u.radius.value=radius;u.circle.value=circle;u.time.value=t;u.bloom.value=bloom;u.dpr.value=scale;u.poke.value.set(...poke)
  }
 return {world,cloud,pose}
}
// Draws it on an ordinary canvas. Phones allow only a few graphics surfaces, so this borrows one.
function show(canvas,gl,{start=.07}={}){
 const pen=canvas.getContext('2d'),{world,pose}=build(),cam=new T.Camera,old=new T.Vector2,poke=[0,0,0]
 let circle=start,side=0,k=1,on=false,last=0,shown=0
 // Light adds to what is behind it instead of covering it.
 const paint=world.children[0].material;paint.blendSrcAlpha=T.ZeroFactor;paint.blendDstAlpha=T.OneFactor
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 new ResizeObserver(()=>{side=canvas.clientWidth;k=Math.min(typeof door==='object'&&door.light?1.25:1.5,devicePixelRatio);canvas.width=canvas.height=Math.round(side*k)||1;shown=0}).observe(canvas)
 new IntersectionObserver(([e])=>{on=e.isIntersecting;last=0}).observe(canvas)
 let aim=0;canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=canvas.getBoundingClientRect();poke[0]=e.clientX-r.left;poke[1]=e.clientY-r.top;aim=1});canvas.addEventListener('pointerleave',()=>{aim=0})
 return ms=>{
  if(!on||!side||calm.matches&&shown)return
  const dt=last?Math.min(.05,(ms-last)/1000):0;last=ms;circle=calm.matches?0:(circle+dt/TURN)%1;poke[2]+=(aim-poke[2])*(1-Math.exp(-dt*5))
  const px=Math.min(canvas.width,gl.domElement.width,gl.domElement.height),ratio=gl.getPixelRatio();if(px<8)return
  pose({circle,x:side/2,y:side/2,radius:side*.345,t:calm.matches?0:ms/1000,W:side,H:side,scale:px/side,poke})
  gl.getSize(old);gl.setRenderTarget(null);gl.setClearColor(0,0);gl.setViewport(0,0,px/ratio,px/ratio);gl.clear();gl.render(world,cam);gl.setViewport(0,0,old.x,old.y)
  pen.clearRect(0,0,canvas.width,canvas.height);pen.drawImage(gl.domElement,0,gl.domElement.height-px,px,px,0,0,canvas.width,canvas.height);shown=1
 }
}
return {ORBITS,TURN,phase,mark,build,show}
})()
