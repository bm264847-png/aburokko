// The opening sequence, drawn in the same dotted light as the About portraits.
// Ahmed is a field of light dots. A fire burns behind his ribs; it shows as an ember
// glow in the dots. The heat passes
// through him, his dots lift off, draw his mark and become the cloud.
// Everything follows the scroll position, so it plays in both directions.
// Without WebGL, heartSequence in glass.js draws a simpler version.
let blaze=null
if(gpu)(()=>{
 const lite=innerWidth<768||matchMedia('(hover:none) and (pointer:coarse)').matches
 const noise=`
 float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float grain(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}`
 const picture=im=>{const x=new T.Texture(im);x.generateMipmaps=false;x.minFilter=T.LinearFilter
  const ready=()=>{x.needsUpdate=true};im.complete&&im.naturalWidth?ready():im.addEventListener('load',ready);return x}
 const salt=new T.DataTexture(Uint8Array.from({length:65536},()=>Math.random()*256),256,256,T.RedFormat)
 salt.wrapS=salt.wrapT=T.RepeatWrapping;salt.minFilter=salt.magFilter=T.LinearFilter;salt.needsUpdate=true
 const outline=new Image;outline.src=portrait.figure
 const shared={view:{value:new T.Vector2},box:{value:new T.Vector4},chest:{value:new T.Vector2},crest:{value:new T.Vector2},
  time:{value:0},unit:{value:1},pitch:{value:3},leave:{value:0}}
 const fire={...shared,calm:{value:picture(likeness)},figure:{value:picture(outline)},salt:{value:salt},
  heat:{value:0},tight:{value:0},wave:{value:0},front:{value:0},aura:{value:0}}
 const world=new T.Scene
 world.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:fire,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`precision highp float;
 varying vec2 v;uniform sampler2D calm,figure,salt;uniform vec2 view,chest,crest;uniform vec4 box;
 uniform float time,unit,pitch,heat,tight,wave,front,leave,aura;${noise}
 const vec3 steel=vec3(.90,.81,.86);
 // Temperature only warms the light. Its brightness comes from the picture.
 vec3 warmth(float h){
  vec3 c=mix(steel,vec3(1.,.40,.15),smoothstep(.04,.42,h));
  return mix(c,vec3(1.,.87,.76),smoothstep(.72,1.3,h));
 }
 // A lookup instead of a calculation, for noise that only shades.
 float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=texture2D(salt,(i+f+.5)/256.).r;
  p=mat2(1.6,1.2,-1.2,1.6)*p;i=floor(p);f=fract(p);f=f*f*(3.-2.*f);return a*.64+texture2D(salt,(i+f+.5)/256.).r*.36;}
 vec2 at(vec2 q){vec2 u=(q-box.xy)/box.zw;return vec2(u.x,1.-u.y);}
 float light(vec2 u){float l=dot(texture2D(calm,u).rgb,vec3(.299,.587,.114));return clamp((l-.018)*1.06,0.,1.);}
 float body(vec2 u){return texture2D(figure,u).r*step(0.,u.x)*step(u.x,1.)*step(0.,u.y);}
 void main(){
  vec2 px=vec2(v.x,1.-v.y)*view,o=(px-chest)/box.w;
  float d=length(o),flick=quietly(time);
  vec2 u=at(px);

  // The dots.
  vec2 g=(px-box.xy)/pitch;float row=floor(g.y);g.x+=.5*mod(row,2.);
  vec2 cell=fract(g)-.5,id=floor(g);
  vec2 middle=(id+.5);middle.x-=.5*mod(row,2.);
  vec2 cu=at(middle*pitch+box.xy);
  float who=body(cu),l=mix(light(cu),light(u),.72),rnd=hash(id);

  // Each dot leaves on its own turn, slightly earlier near the ground.
  float turn_=leave*1.25-(.74*rnd+.26*cu.y+.04);
  float here=1.-smoothstep(-.02,.05,turn_),flare=exp(-pow(turn_*9.,2.))*step(.001,leave);

  // The light of the portrait, and the fire from within.
  float rim=who*(1.-body(cu+vec2(-.0075,.004)))*.13+who*(1.-body(cu+vec2(.006,.003)))*.07;
  float inner=exp(-d*d*520.)*.80+exp(-d*19.)*.55+exp(-d*7.)*.10;
  float ribs=.5+.5*soft(o*34.+vec2(0.,time*.35));
  float band=0.;
  if(wave>.001){float ragged=front+.05*(soft(o*7.+time*.1)-.5);band=exp(-pow((d-ragged)*(d>ragged?17.:8.),2.))*wave;}
  float tone=pow(l,1.08)*1.18+rim+heat*flick*inner*(.20+2.6*l*(.45+l))*mix(.62,1.,ribs)+band*(.05+.62*l);
  tone*=1.-.55*leave;
  float hot=heat*(exp(-d*15.)*1.12-.045)+band*.36+flare*.6;
  hot=min(hot,.34+tone*1.05); // only bright dots reach white heat

  // He rises out of the dark.
  float sink=1.-.94*smoothstep(.58,.86,px.y/view.y);
  float size=.12+.30*sqrt(clamp(tone,0.,1.));
  float dot_=1.-smoothstep(size-.07,size+.16,length(cell));
  float lit=tone*(.36*(1.-smoothstep(0.,.22,leave))+dot_*1.12);
  vec3 c=vec3(.0055,.0045,.0075);
  c+=steel*vec3(1.,.72,.62)*.020*exp(-dot(o,o)*3.)*(1.-leave);
  c+=warmth(hot)*lit*who*here*sink;
  c+=warmth(hot*1.05)*flare*dot_*who*.55;
  // The coal itself: a small core, seen through the same dots.
  float coal=heat*flick*exp(-pow(d/(.015+.016*tight),2.));
  c+=vec3(1.,.80,.56)*coal*(.34+1.05*dot_);
  c+=vec3(1.,.34,.10)*heat*flick*exp(-d*15.)*.06;
  float far=length(px-crest)/unit;
  c+=(vec3(1.,.42,.16)*exp(-far*9.)*.20+steel*exp(-far*3.2)*.045)*aura;
  gl_FragColor=vec4(c/(1.+max(0.,max(c.r,max(c.g,c.b))-1.)*.6),1.);
 }`.replace('void main(){',`float quietly(float t){return .90+.22*(grain(vec2(t*2.3,3.))-.5)+.06*sin(t*2.1);}
 void main(){`)})))

 // ---- The loose dots ----------------------------------------------------
 // Every one has a place on his body and a place in his mark.
 const count=lite?4200:9800,mute=6,rnd=Math.random
 const seed=[],form=[],lane=[],home=new Float32Array(count*3)
 const dust=Math.ceil(count/mute),joined=count-dust
 // The same places as the living mark in glass.js, so nothing jumps when it takes over.
 const places=mark.dots.map(d=>[d[0],d[1]])
 for(let i=places.length-1;i>0;i--){const j=rnd()*(i+1)|0;[places[i],places[j]]=[places[j],places[i]]}
 for(let i=0,j=0;i<count;i++){
  const free=i<dust,spare=!free&&j>=places.length,spot=free?[0,0]:places[j++%places.length]||[0,0]
  form.push(spot[0],spot[1],rnd(),spare?0:1)
  seed.push(rnd(),rnd(),rnd(),rnd());lane.push(free?0:1,rnd())
  home.set([.53+(rnd()-.5)*.3,.2+.6*rnd(),.4],i*3)
 }
 const g=new T.InstancedBufferGeometry
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3])
 for(const [name,list,n] of [['seed',seed,4],['form',form,4],['lane',lane,2]])g.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(list),n))
 const homes=new T.InstancedBufferAttribute(home,3);g.setAttribute('home',homes)
 g.instanceCount=count
 // Bright parts of the photograph give away more dots than dark ones.
 Promise.all([likeness,outline].map(im=>im.decode())).then(()=>{
  const w=300,h=398,read=im=>{const k=document.createElement('canvas'),x=k.getContext('2d');k.width=w;k.height=h;x.drawImage(im,0,0,w,h);return x.getImageData(0,0,w,h).data}
  const a=read(likeness),b=read(outline)
  for(let i=0,tries=0;i<count&&tries<4e6;tries++){
   const x=rnd()*w|0,y=rnd()*h|0,k=(y*w+x)*4
   if(b[k]<150)continue
   const l=(a[k]*.3+a[k+1]*.59+a[k+2]*.11)/255
   if(rnd()>.07+l*1.5)continue
   home.set([(x+rnd())/w,(y+rnd())/h,Math.min(1,.25+l*1.5)],i++*3)
  }
  homes.needsUpdate=true
 }).catch(()=>{})
 const ember={...shared,p:{value:0},pace:{value:0},span:{value:1},grid:{value:mark.step},dpr:{value:1}}
 const sparks=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,depthTest:false,depthWrite:false,transparent:true,
 blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,uniforms:ember,
 vertexShader:`precision highp float;
 attribute vec4 seed,form;attribute vec3 home;attribute vec2 lane;
 uniform vec2 view,chest,crest;uniform vec4 box;uniform float time,unit,pitch,leave,p,pace,span,grid,dpr;
 varying vec2 q;varying float reach,glow,warm,crisp;
 float ease(float a,float b,float x){return smoothstep(a,b,x);}
 vec2 turn(vec2 x,float a){float c=cos(a),s=sin(a);return vec2(c*x.x-s*x.y,s*x.x+c*x.y);}
 float set_(float p){return ease(.300+.055*lane.y,.372+.036*lane.y,p);}
 vec3 place(float p,float t){
  float show=0.;vec2 a=vec2(0.);
  if(lane.x<.5){
   // Dust in the air, drawn towards the heat before it breaks.
   float climb=fract(seed.y+t*(.012+.03*seed.z*seed.z));
   a=vec2((seed.x*1.2-.1)*view.x,view.y*(1.05-1.1*climb));
   a.x+=unit*.03*sin(t*.4*(.5+seed.w)+seed.x*40.);
   float when=.02+.055*seed.w,pull=ease(when,when+.035,p);
   vec2 way=a-chest;
   if(p<.12)a=chest+turn(way,pull*.7)*(1.-pull);
   show=ease(0.,.15,climb)*(1.-ease(.7,1.,climb))*.5*(p<.12?1.-ease(.82,1.,pull):ease(.13,.2,p))*(1.-ease(.40,.48,p));
   return vec3(a,show);
  }
  // Lifts off his body in the order the dots go out.
  float mine=ease(.05,.85,seed.w)*.74+.26*(1.-home.y)+.04;
  float off=leave*1.25-mine;
  vec2 from=box.xy+home.xy*box.zw;
  float rise=max(0.,off);
  a=from+unit*rise*vec2(.16*sin(seed.x*6.28+rise*5.+t*.25)+.10*(seed.y-.5),-.13-.20*seed.z);
  show=ease(-.02,.04,off)*home.z*(1.-.55*(1.-form.w));
  // Finds its place in the mark along a slow arc.
  float join=set_(p);
  if(join>0.){
   float yaw=.30*sin(t*.5)*(1.-ease(.41,.44,p))*ease(.38,.40,p);
   vec2 c=crest+vec2(form.x*cos(yaw),-form.y)*span,gap=c-a;
   a=mix(a,c,join)+vec2(-gap.y,gap.x)*.26*sin(join*3.1416)*(.3+seed.x);
   float sweep=exp(-pow((form.x+form.y*.4-mod(t*.7,4.4)+2.)*2.6,2.));
   show=mix(show,(.88+.5*sweep)*form.w,join);
  }
  return vec3(a,show);
 }
 void main(){
  vec3 now=place(p,time),old=place(p-pace,time-.034);
  vec2 move=now.xy-old.xy;float far=length(move),most=unit*.05;
  // A dot that starts again somewhere else leaves no line behind it.
  if(far>unit*.22)far=0.;
  vec2 along=far>.01?move/far:vec2(0.,-1.);far=min(far,most);
  float join=lane.x*set_(p);
  float small=lane.x<.5?unit*(.0007+.0016*pow(seed.x,4.)):pitch*(.26+.24*home.z);
  float size=max(mix(small,span*grid*.40,join),.62/dpr);
  float wing=size*1.7;reach=far*.5/wing;q=position.xy*vec2(1.+reach,1.);
  vec2 at=now.xy-along*far*.5+(along*q.x+vec2(-along.y,along.x)*q.y)*wing;
  glow=now.z*(.72+.42*exp(-far/unit*30.));
  // Fresh off the fire they glow; in the mark only the eye keeps the heat.
  float fresh=lane.x*exp(-pow((leave*1.25-(ease(.05,.85,seed.w)*.74+.26*(1.-home.y)+.04)-.10)*5.,2.))*step(.001,leave);
  float eye=exp(-dot(form.xy,form.xy)*16.);
  warm=mix(max(fresh*.62,seed.z>.93?.5:0.),eye*1.05,set_(p)*lane.x);
  if(lane.x<.5)warm=seed.z>.72?.45:0.;
  crisp=lane.x;
  gl_Position=now.z<.004?vec4(2.,2.,2.,1.):vec4(at.x/view.x*2.-1.,1.-at.y/view.y*2.,0.,1.);
 }`,
 fragmentShader:`precision highp float;varying vec2 q;varying float reach,glow,warm,crisp;
 void main(){
  float d=length(vec2(max(0.,abs(q.x)-reach),q.y));
  float spot=mix(exp(-d*d*7.)*(1.-smoothstep(.8,1.,d)),1.-smoothstep(.42,.74,d)+.14*(1.-smoothstep(.5,1.,d)),crisp);
  vec3 c=mix(vec3(.90,.81,.86),vec3(1.,.42,.16),smoothstep(.04,.42,warm));
  c=mix(c,vec3(1.,.87,.76),smoothstep(.62,1.15,warm));
  gl_FragColor=vec4(c,spot*glow);
 }`}))
 sparks.frustumCulled=false;world.add(sparks)

 const target=new T.WebGLRenderTarget(2,2,{depthBuffer:false,generateMipmaps:false})
 uni.fire.value=target.texture;scenes.push([world,target])
 let before=0
 blaze={
  render(p,t,dt){
   if(target.width!==plate.width||target.height!==plate.height)target.setSize(plate.width,plate.height)
   const unit=Math.min(W,H),box=opening(p),cx=box[0]+box[2]*.54,cy=box[1]+box[3]*.452
   shared.view.value.set(W,H);shared.box.value.set(...box);shared.unit.value=unit;shared.time.value=t
   shared.chest.value.set(cx,cy);shared.pitch.value=Math.max(H/320,3.9/scale)*(box[2]/opening(0)[2])
   // A coal, a held breath, then the heat goes through him.
   const breath=ease(.022,.085,p),out=ease(.098,.20,p),there=ease(.198,.24,p) // there: the ember answers "that kid is still in there"
   shared.leave.value=ease(.285,.385,p)
   fire.heat.value=(.42+.85*breath-.42*out+.5*there)*(1-ease(.29,.36,p))
   fire.tight.value=breath*(1-ease(.095,.13,p))
   fire.front.value=out*1.15
   fire.wave.value=ease(.094,.108,p)*(1-ease(.165,.20,p))
   const lift=ease(.285,.40,p),tx=W*.5,ty=perch(p,t),from=Math.min(cy,H*.62)
   shared.crest.value.set(cx+(tx-cx)*lift,from+(ty-from)*lift)
   ember.span.value=span()
   fire.aura.value=ease(.33,.39,p)*(1-ease(.44,.485,p))
   // Until the first dot lifts off his body there is only dust to draw.
   g.instanceCount=p<.283?dust:count
   ember.p.value=p;ember.dpr.value=scale
   const speed=dt>0?(p-before)/dt:0;before=p
   ember.pace.value=quiet?0:Math.max(-.006,Math.min(.006,speed*.034))
   gpu.setRenderTarget(target);gpu.render(world,cam);gpu.setRenderTarget(null)
  }
 }
})()
