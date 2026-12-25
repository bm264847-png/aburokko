const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
// One small tile of noise replaces most of the arithmetic in the clouds, the disc and the fire.
const grit=(()=>{
 const n=256,data=new Uint8Array(n*n*4);let s=7129
 for(let i=0;i<data.length;i++){s=s*16807%2147483647;data[i]=s>>8&255}
 const t=new T.DataTexture(data,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
})()
const common=`
#define S smoothstep
#define PI 3.14159265
uniform sampler2D grit;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture2D(grit,(i+f+.5)/256.).r;}
float fb(vec2 a){return .52*noise(a)+.27*noise(a*2.1+7.)+.14*noise(a*4.3+3.)+.07*noise(a*8.5);}
// A cooling coal: white heat, ember, wine, then starlight.
vec3 film(float f){
 vec3 c=mix(vec3(1.,.93,.72),vec3(1.,.50,.20),S(.0,.16,f));
 c=mix(c,vec3(.95,.25,.10),S(.14,.36,f));c=mix(c,vec3(.60,.12,.26),S(.36,.58,f));
 c=mix(c,vec3(.40,.22,.50),S(.58,.78,f));return mix(c,vec3(.92,.80,.88),S(.80,1.,f));
}`
const flat='varying vec2 q;void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}'
// ---- The film of the fall ----------------------------------------------------------
// The whole way down is one unbroken take, in the order and at the pace of the first ride. The device plays it with the
// chip it plays every video with. The page only adds what has to be alive: the trembling, the words and the glass.
const beats=[[0,0],[1.6,.166],[6.2,.3],[16,.47],[20,.53],[24.5,.6],[34,.765],[36,.81],[39.2,.902],[40.8,.925],[46.2,1]],finish=46.2,BREAK=40.8
const fall=document.createElement('video')
fall.id='fall';fall.muted=fall.defaultMuted=fall.playsInline=true;fall.preload='none';fall.disablePictureInPicture=true
for(const a of ['playsinline','muted','disableremoteplayback'])fall.setAttribute(a,'')
fall.setAttribute('aria-hidden','true');fall.tabIndex=-1
const line=navigator.connection||{},thin=line.saveData||/2g|3g/.test(line.effectiveType||'')||navigator.deviceMemory<3
let cut=''
// Upright for upright screens, wide for wide ones, and a small one for a slow line or a small device.
function choose(){
 const want=(innerWidth/innerHeight>.86?'wide':'tall')+(thin?'-small':'')
 if(want===cut)return
 cut=want;fall.poster='assets/fall/'+want.split('-')[0]+'.webp?v=2';fall.src='assets/fall/'+want+'.mp4?v=2'
}
choose()

// ---- Sound of the glass, only when the visitor has the music on --------------
const crash=(()=>{
 let ctx
 return function(kind){
  if($('#sound')?.getAttribute('aria-pressed')!=='true')return
  try{
   ctx||=new AudioContext;const now=ctx.currentTime,out=ctx.createGain();out.connect(ctx.destination)
   const long=kind==='burst'?2.6:kind==='crack'?.5:3.2,buf=ctx.createBuffer(1,ctx.sampleRate*long,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<d.length;i++){const t=i/ctx.sampleRate;d[i]=(Math.random()*2-1)*(kind==='fall'?Math.sin(PI*t/long)**2:Math.exp(-t*(kind==='crack'?22:7))+(kind==='burst'&&Math.random()<.0016*Math.exp(-t*1.3)?5:0)*Math.exp(-t))}
   const src=ctx.createBufferSource(),f=ctx.createBiquadFilter();src.buffer=buf
   f.type=kind==='fall'?'lowpass':'highpass';f.frequency.value=kind==='fall'?130:kind==='crack'?1900:1500
   out.gain.value=kind==='fall'?.55:kind==='crack'?.22:.24;src.connect(f).connect(out);src.start(now)
   if(kind==='burst')for(let i=0;i<22;i++){
    const o=ctx.createOscillator(),g=ctx.createGain(),at=now+.05+Math.random()**1.6*2.1;o.frequency.value=2300+Math.random()*5200
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.022*Math.random(),at+.002);g.gain.exponentialRampToValueAtTime(.0001,at+.16+Math.random()*.22)
    o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.45)
   }
  }catch{}
 }
})()

// ---- The sound of the fall, only when the visitor has the music on -------------------
const roar=(()=>{
 let ctx,data,node,gain,asked=false
 const on=()=>$('#sound')?.getAttribute('aria-pressed')==='true'
 return {
  // Has to be woken by the tap itself.
  wake(){try{ctx||=new AudioContext;ctx.resume()}catch{}if(asked||!ctx||thin)return;asked=true;fetch('assets/fall/fall.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ctx.decodeAudioData(b)).then(b=>{data=b}).catch(()=>{})},
  follow(t,playing){
   if(!data)return
   if(playing&&!node&&t<data.duration-.2){node=ctx.createBufferSource();node.buffer=data;gain=ctx.createGain();gain.gain.value=on()?.9:0;node.connect(gain).connect(ctx.destination);node.began=ctx.currentTime-t;node.start(0,t);node.onended=()=>{node=null}}
   else if(node&&(!playing||Math.abs(ctx.currentTime-node.began-t)>.25&&t<BREAK)){node.onended=null;try{node.stop()}catch{}node=null}
   if(gain&&node)gain.gain.setTargetAtTime(on()?.9:0,ctx.currentTime,.08)
  }}
})()
