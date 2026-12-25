// The whole site is a window. This is what is on the other side of the glass.
const space=(()=>{
 const api={spin:0,rush:0}
 if(door.inside)return api
 // While the About page is open it looks through this same window.
 const place=()=>door.sky?door.sky.y*innerHeight:scrollY,view=document.createElement('canvas'),calm=matchMedia('(prefers-reduced-motion:reduce)')
 view.id='space';view.setAttribute('aria-hidden','true');document.body.prepend(view)
 const gl=view.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
 // Without graphics support the still colours in cosmos.css remain.
 if(!gl){view.remove();return api}
 const code=`precision highp float;
#define S smoothstep
uniform vec2 size,look;uniform vec3 far;uniform vec4 ring[2];uniform float veil,show,unit,time,y,spin,rush,dpr,side;uniform sampler2D gas,hole;
float hash(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
// near: how fast this layer passes. Close stars are bigger and quicker.
vec3 stars(vec2 p,float n,float near,float big){
 vec2 q=(p+vec2(spin*.42,y)*near)*n,id=floor(q),f=fract(q)-.5;float h=hash(id),k=hash(id+31.);
 f-=(vec2(k,hash(id+57.))-.5)*.62;f=f/n*unit/dpr;f.x/=1.+abs(rush)*70.*near;
 float glow=step(.80,h)*(.25+.75*fract(h*61.)),d=dot(f,f),r=big*(.55+.8*k*k);
 float beat=.78+.22*sin(time*(.6+1.7*k)+h*90.);
 vec3 tint=mix(vec3(1.,.80,.62),mix(vec3(1.),vec3(.76,.74,1.),step(.6,k)),step(.34,k));
 float cross_=step(.972,h)*(exp(-abs(f.y)*1.7-abs(f.x)*.16)+exp(-abs(f.x)*1.7-abs(f.y)*.16))*.5*step(1.2,big);
 return tint*glow*beat*(exp(-d/(r*r))+cross_)*(1.-abs(rush)*.8);
}
void main(){
 vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),p=px/unit;float shine=0.;
 // The rim of the pane bends what is behind it.
 vec2 m=min(px,size-px)/dpr;float lip=exp(-min(m.x,m.y)*.085);
 p+=sign(px-size*.5)*vec2(step(m.x,m.y),step(m.y,m.x))*lip*.045;
 for(int i=0;i<2;i++){vec4 o=ring[i];vec2 q=p-o.xy;float l=length(q)+.001,w=(l-o.z*.62)*13.,k=o.w*exp(-w*w)*exp(-o.z*2.2);p-=q/l*k*.05*w;shine+=k*(1.-.6*abs(w));}
 vec2 d=p-far.xy;float r2=dot(d,d)/(far.z*far.z);vec2 a=p-d*2.2/(r2+.6);
 vec2 g=a*.34+vec2(spin*.055+time*.0011,y*.075),s=vec2(rush*.05,0.);
 vec3 one=(texture2D(gas,g).rgb+texture2D(gas,g+s).rgb+texture2D(gas,g-s).rgb)/3.,two=texture2D(gas,a.yx*vec2(.21,-.27)+vec2(y*.05,spin*.045-time*.0008)+.37).rgb;
 vec3 c=vec3(.0022,.0014,.0034)+one*one*one*.62+two*two*two*.44+one*two*vec3(.17,.06,.12);
 // Slow liquid light, far behind the glass.
 vec2 f=a*1.15+vec2(spin*.12,y*.5);for(int i=1;i<4;i++){float n=float(i);f+=vec2(.62/n*sin(n*1.5*f.y+time*.05+n*1.9),.55/n*cos(n*1.3*f.x-time*.04+n*2.6));}
 float w=1.-abs(sin(f.x*.9+f.y*.45)),h=.5+.5*sin(f.x*.8-f.y*.6);w*=w;c+=mix(vec3(.050,.012,.030),vec3(.115,.030,.007),h)*(w*w*.62+w*.10);
 c+=stars(a,17.,.10,.62)*.55+stars(a+4.7,9.,.19,.95)*.75+stars(a+9.1,4.3,.34,1.5)*.9;
 vec2 b=d*vec2(side,1.)/far.z;b=vec2(b.x*.927+b.y*.375,-b.x*.375+b.y*.927);
 vec4 k=texture2D(hole,b/vec2(10.8,4.63)+.5)*step(abs(b.x),5.38)*step(abs(b.y),2.3)*show;
 c=c*(1.-k.a)+k.rgb*k.rgb*k.a*veil*(.62+.06*sin(time*.7+b.x));
 c+=vec3(.62,.19,.05)*.055*exp(-sqrt(r2)*.5);
 // Light sliding over the pane itself.
 float t=p.x*.80+p.y*.52-y*.16+look.x*.22-look.y*.10,u=fract(t*.42)-.5;
 c+=vec3(1.,.90,.82)*(.0042*S(.13,.0,abs(u))*S(-.13,.12,u)+.0026*S(.022,.0,abs(u+.21)))+vec3(1.,.58,.30)*lip*.014+vec3(1.,.50,.22)*shine*shine*.016;
 vec2 e=px/size-.5;c*=1.-.55*dot(e,e);
 gl_FragColor=vec4(pow(max(c,0.),vec3(.4545))+(hash(px+fract(time)*71.)-.5)*.014,1.);
}`
 const program=gl.createProgram()
 for(const [type,text] of [[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,code]]){
  const s=gl.createShader(type);gl.shaderSource(s,text);gl.compileShader(s);gl.attachShader(program,s)
  if(!gl.isContextLost()&&!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s))
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){view.remove();return api}
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(0);gl.bindAttribLocation(program,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(program,'a'),2,gl.FLOAT,false,0,0)
 const at=n=>gl.getUniformLocation(program,n),u=Object.fromEntries(['size','look','far','veil','show','unit','time','y','spin','rush','dpr','side','gas','hole'].map(n=>[n,at(n)])),rings=[[0,0,9,0],[0,0,9,0]],ripple=at('ring[0]')
 gl.uniform1f(u.side,document.dir==='rtl'?-1:1)
 let W=0,H=0,k=1,lost=false,ready=false,stale=true,last=0,moved=0,old=-1,turn=0
 const aim=[0,0],soft=[0,0]
 const fit=new ResizeObserver(()=>{
  W=view.clientWidth;H=view.clientHeight;if(!W||!H)return
  k=Math.min(devicePixelRatio,1.5,Math.sqrt((door.light?3.4e5:1.5e6)/(W*H)));view.width=Math.round(W*k);view.height=Math.round(H*k)
  gl.viewport(0,0,view.width,view.height);stale=true
 });fit.observe(view)
 view.addEventListener('webglcontextlost',()=>{lost=true;view.remove()})
 const load=()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/space-art.js?v=1';s.onload=()=>ok(spaceArt);s.onerror=no;document.body.append(s)})
 api.art=load().then(list=>Promise.all(list.map(async src=>{const im=new Image;im.src=src;await im.decode();return im})));api.art.then(([gas,hole])=>{
  if(lost)return
  for(const [i,im] of [gas,hole].entries()){
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);const wrap=i?gl.CLAMP_TO_EDGE:gl.REPEAT
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap)
  }
  gl.uniform1i(u.gas,0);gl.uniform1i(u.hole,1);ready=true
 }).catch(()=>{})
 // Skip the work whenever another scene covers the window completely.
 const first=document.querySelector('#start'),stage=document.querySelector('.stage'),near=document.querySelector('[data-hole]')
 function covered(){
  if(document.hidden)return true
  if(door.sky)return door.sky.covered
  if(first)return scrollY<first.offsetHeight-innerHeight*1.02
  if(!stage)return false
  const r=stage.getBoundingClientRect()
  return typeof progress==='number'&&progress>.17&&progress<.93&&r.top<=0&&r.bottom>=innerHeight-1
 }
 function draw(ms){
  door.real(draw)
  if(lost||!ready||!W||covered())return
  const top=place()
  if(top!==old||api.rush||rings.some(r=>r[2]<1.6))moved=ms
  // Smooth while something moves, half the pace while it only drifts.
  const busy=!stage||top>innerHeight*.1,gap=door.light?busy?ms-moved<400?28:80:260:busy?ms-moved<400?0:30:90
  if(ms-last<gap||calm.matches&&!stale&&top===old)return
  const dt=Math.min(.06,(ms-last)/1000);last=ms;old=top;stale=false
  for(let i=0;i<2;i++)soft[i]+=(aim[i]-soft[i])*(1-Math.exp(-dt*4));turn+=(api.spin-turn)*(1-Math.exp(-dt*18))
  for(const r of rings)r[2]+=dt
  const min=Math.min(W,H),y=top/H,n=Math.round(y*.36/1.35-.1),odd=n&1,tall=H>W
  const z=min*(tall?.044:.046)*(odd?1:1.35),side=tall?.86:odd?.90:.80,x=W*(document.dir==='rtl'?1-side:side)
  let hx=x/min,hy=(n*1.35+.42-y*.36)*H/min,hz=z/min,show=1,veil=tall||document.querySelector('#start')?.5:.85
  if(near){
   // The big one is fixed to the page, so it leaves with the first screen. Then the small one fades in.
   const r=near.getBoundingClientRect();if(near.dataset.hole==='none')show=Math.max(0,Math.min(1,-r.bottom/H*3))
   else{const size=Math.min(r.width*(tall?.25:.27),H*.21),cy=r.top+r.height*near.dataset.hole
   if(cy>-size*2.6){hx=(r.left+r.width*.5)/min;hy=cy/min;hz=size/min;veil=1.15}else show=Math.min(1,(-cy/size-2.6)*.6)}
  }
  gl.uniform1f(u.show,show)
  gl.uniform2f(u.size,view.width,view.height);gl.uniform1f(u.unit,min*k);gl.uniform1f(u.dpr,k);gl.uniform1f(u.veil,veil);gl.uniform1f(u.time,calm.matches?20:ms*.001)
  gl.uniform1f(u.y,calm.matches?0:y);gl.uniform1f(u.spin,turn);gl.uniform1f(u.rush,api.rush);gl.uniform2f(u.look,...soft)
  gl.uniform3f(u.far,hx,hy,hz);gl.uniform4fv(ripple,rings.flat())
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 requestAnimationFrame(draw)
 addEventListener('pointermove',e=>{aim[0]=e.clientX/innerWidth*2-1;aim[1]=e.clientY/innerHeight*2-1},{passive:true})
 // It is glass, so a touch sends a ripple through it.
 let next=0
 addEventListener('pointerdown',e=>{if(calm.matches)return;const min=Math.min(W,H)||1;rings[next]=[e.clientX/min,e.clientY/min,0,1];next^=1},{passive:true})
 return api
})()
