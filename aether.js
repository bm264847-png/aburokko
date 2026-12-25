// Slow liquid light behind the glass. One small WebGL surface is shared by every
// panel, drawn only for what is on screen. Without WebGL the CSS colours remain.
(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)'),source=document.createElement('canvas')
 const gl=source.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
 if(!gl)return
 const vertex='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
 const fragment=`precision highp float;
uniform vec2 size;uniform float time,unit,tone,edge;
float silk(vec2 p,out float wisp){
 for(int n=1;n<5;n++){
  float i=float(n);
  p+=vec2(.72/i*sin(i*1.55*p.y+time*.9+i*1.9),.62/i*cos(i*1.35*p.x-time*.7+i*2.6));
 }
 wisp=pow(max(.0001,1.-abs(sin(p.x*.9+p.y*.35))),5.);
 return .5+.5*sin(p.x*1.15+p.y*1.4);
}
void main(){
 vec2 uv=gl_FragCoord.xy/size,p=gl_FragCoord.xy/unit;
 float w,x,e=.025,h=silk(p,w);
 vec2 slope=vec2(silk(p+vec2(e,0.),x)-h,silk(p+vec2(0.,e),x)-h)/e;
 vec3 n=normalize(vec3(-slope,1.5));
 float shine=pow(max(.0001,dot(n,normalize(vec3(-.45,.7,.75)))),16.);
 float rim=pow(max(.0001,1.-n.z),2.2);
 vec3 light=mix(vec3(.973,.961,.945),vec3(.878,.855,.973),h);
 light=mix(light,vec3(.80,.855,.992),.55*rim);
 light=mix(light,vec3(.80,.745,.985),.5*w);
 light+=.12*shine;
 vec3 dark=mix(vec3(.062,.040,.165),vec3(.185,.115,.58),h);
 dark=mix(dark,vec3(.20,.31,.80),.5*rim);
 dark=mix(dark,vec3(.45,.33,.93),.62*w);
 dark+=vec3(.20,.17,.30)*shine;
 // Menu: embers under ash. Cards: the same light, thin enough to see the sky through.
 vec3 steel=mix(vec3(.024,.012,.016),vec3(.125,.038,.024),h);
 steel=mix(steel,vec3(.36,.10,.05),.55*rim);steel=mix(steel,vec3(.92,.42,.18),.40*w)+vec3(.07,.045,.03)*shine;
 vec3 ice=mix(vec3(.010,.006,.012),vec3(.110,.040,.066),h);
 ice=mix(ice,vec3(.42,.13,.09),.5*rim);ice=mix(ice,vec3(1.,.54,.26),.42*w)+vec3(.14,.10,.09)*shine;
 vec3 coal=mix(vec3(.50,.115,.015),vec3(.77,.235,.035),h);
 coal=mix(coal,vec3(.93,.40,.13),.6*w)+vec3(.10,.07,.04)*shine;
 vec3 c=tone<.5?light:tone<1.5?dark:tone<2.5?coal:tone<3.5?steel:ice;
 vec3 rest=tone>3.5?vec3(0.):tone>2.5?vec3(.020,.012,.016):tone<.5?vec3(.957,.945,.929):vec3(.090,.055,.322);
 float ends=smoothstep(0.,.13,uv.y)*smoothstep(0.,.13,1.-uv.y);
 c=mix(c,rest,edge*(1.-ends));
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/200.;
 gl_FragColor=vec4(c,1.);
}`
 const program=gl.createProgram()
 for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);gl.attachShader(program,s)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const u=Object.fromEntries(['size','time','unit','tone','edge'].map(k=>[k,gl.getUniformLocation(program,k)]))
 let lost=false
 source.addEventListener('webglcontextlost',()=>{lost=true;panels.forEach(p=>p.view.remove())})

 const LIGHT=0,DARK=1,JEWEL=2,STEEL=3,ICE=4,panels=[]
 function panel(selector,tone){
  for(const host of document.querySelectorAll(selector)){
   const view=document.createElement('canvas'),p={host,view,tone,seen:false,stale:true}
   view.className='aether';view.setAttribute('aria-hidden','true')
   host.classList.add('hasAether');host.prepend(view);p.ink=view.getContext('2d',{alpha:false})
   panels.push(p);sight.observe(host);shape.observe(host)
  }
 }
 const sight=new IntersectionObserver(list=>list.forEach(e=>{const p=panels.find(p=>p.host===e.target);p.seen=e.isIntersecting;p.stale=true}),{rootMargin:'8%'})
 const shape=new ResizeObserver(list=>list.forEach(e=>{
  const p=panels.find(p=>p.host===e.target),W=p.host.clientWidth,H=p.host.clientHeight
  if(!W||!H)return
  const k=Math.min(1,Math.sqrt((p.tone===JEWEL?26000:120000)/(W*H)))
  const w=Math.max(2,Math.round(W*k)),h=Math.max(2,Math.round(H*k))
  if(p.view.width!==w||p.view.height!==h){p.view.width=w;p.view.height=h}
  p.unit=k*(p.tone===JEWEL?62:Math.max(230,Math.min(W,H)*.36));p.stale=true
 }))
 // The nav hides itself.
 function shown(p){
  if(!p.seen||!p.unit)return false
  if(p.host.localName==='nav')return document.body.classList.contains('open')
  return true
 }
 function draw(p,time){
  const {width:w,height:h}=p.view
  if(source.width<w)source.width=w
  if(source.height<h)source.height=h
  gl.viewport(0,0,w,h);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,w,h)
  gl.uniform2f(u.size,w,h);gl.uniform1f(u.time,time);gl.uniform1f(u.unit,p.unit)
  gl.uniform1f(u.tone,p.tone);gl.uniform1f(u.edge,0)
  gl.drawArrays(gl.TRIANGLES,0,3)
  p.ink.drawImage(source,0,source.height-h,w,h,0,0,w,h);p.stale=false
 }
 let last=0
 function tick(ms){
  if(lost)return
  requestAnimationFrame(tick)
  if(ms-last<(door.light?90:31))return
  last=ms
  for(const p of panels)if(shown(p)&&(p.stale||!calm.matches))draw(p,calm.matches?9:9+ms*.00032)
 }
 panel('nav',STEEL)
 panel('section#about article,#reach form div,.glass.live',ICE)
 panel('.cool',JEWEL)
 requestAnimationFrame(tick)
})()
