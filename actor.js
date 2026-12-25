// ---- The figure -------------------------------------------------------------
// Eight paintings of the same man share one skeleton. A single take of motion is worked out
// in advance: where he is, how he turns, and how arms, legs, head and coat follow late.
const actor=(()=>{
 // pelvis neck crown | his right shoulder elbow wrist hand | left | right hip knee ankle toe | left
 const PTS=[[290,440,278,176,246,20,190,222,118,335,56,440,28,516,372,212,412,322,500,382,552,430,268,470,380,494,218,676,186,790,326,480,330,672,236,876,190,992],
 [483.4,503.2,429,640.2,338.2,871.2,536.2,706.2,750.8,701.2,854.7,564.3,904.2,470.2,334.9,630.3,247.5,577.5,194.7,478.5,174.9,399.3,541.2,495,613.8,330,633.6,272.2,666.6,173.2,422.4,491.7,404.2,338.2,468.6,290.4,468.6,206.2],
 [1514.7,495,1303.5,366.3,1112.1,290.4,1283.7,442.2,1324.9,569.2,1278.8,648.4,1217.7,706.2,1377.8,293.7,1438.8,148.5,1311.8,132,1184.7,138.6,1493.2,531.3,1458.6,729.3,1732.5,815.1,1861.2,943.8,1559.2,465.3,1597.2,646.8,1782,557.7,1907.4,636.9],
 [2590.5,453.8,2557.5,217.8,2547.6,56.1,2475,247.5,2376,244.2,2285.2,141.9,2250.6,79.2,2656.5,240.9,2758.8,234.3,2841.3,141.9,2861.1,75.9,2541,478.5,2445.3,620.4,2511.3,825,2531.1,970.2,2636.7,478.5,2636.7,630.3,2630.1,808.5,2626.8,920.7],
 [503.2,1658.2,531.3,1399.2,541.2,1217.7,425.7,1372.8,283.8,1432.2,214.5,1534.5,207.9,1564.2,640.2,1468.5,663.3,1625.2,597.3,1798.5,564.3,1894.2,432.3,1625.2,280.5,1531.2,392.7,1782,320.1,1867.8,577.5,1669.8,735.9,1828.2,577.5,1758.9,544.5,1815],
 [1552.6,1518,1559.2,1240.8,1559.2,1065.9,1458.6,1303.5,1379.4,1432.2,1313.4,1514.7,1280.4,1587.3,1669.8,1296.9,1755.6,1425.6,1821.6,1508.1,1851.3,1587.3,1494.9,1544.4,1422.3,1732.5,1395.9,1910.7,1339.8,1980,1610.4,1544.4,1659.9,1732.5,1686.3,1920.6,1696.2,1999.8],
 [2562.4,1504.8,2562.4,1240.8,2562.4,1065.9,2470,1303.5,2415.6,1432.2,2385.9,1534.5,2376,1607.1,2659.8,1300.2,2722.5,1428.9,2748.9,1534.5,2752.2,1603.8,2508,1534.5,2491.5,1732.5,2471.7,1937.1,2435.4,1989.9,2620.2,1534.5,2656.5,1732.5,2706,1937.1,2742.3,1999.8],
 [284,455,310,188,310,18,172,208,95,335,140,432,166,446,392,220,488,312,410,186,366,172,236,476,206,680,330,860,360,988,326,480,290,684,222,900,232,996]]
 const LINKS=[0,1,1,2,3,4,4,5,5,6,7,8,8,9,9,10,11,12,12,13,13,14,15,16,16,17,17,18],B=14
 const GIRTH=[88,96,42,35,34,42,35,34,60,46,42,60,46,42],{atan2,hypot,min,max,exp,log,abs}=Math
 const S=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)},wrap=a=>a-Math.round(a/(2*PI))*2*PI,RAD=PI/180
 // How each painting is built, read from its joints. Angles run clockwise from straight up.
 const frames=PTS.map(f=>{
  const at=i=>[f[i*2],f[i*2+1]],ang=[],len=[],off=[]
  for(let b=0;b<B;b++){const [x,y]=at(LINKS[b*2]),[X,Y]=at(LINKS[b*2+1]);ang.push(atan2(X-x,y-Y));len.push(hypot(X-x,Y-y))}
  const th=ang[0],put=(i,o)=>{const [x,y]=at(i),[X,Y]=at(o),dx=x-X,dy=y-Y;off.push(dx*cos(th)+dy*sin(th),dx*sin(th)-dy*cos(th))}
  put(3,1);put(7,1);put(11,0);put(15,0)
  return {ang,len,off,rel:ang.map((a,b)=>b?wrap(a-th):0)}
 })
 // Row: x y size pull wind.x wind.y flutter | 14 angles | 14 lengths | 8 joint offsets
 const HEAD=7,ANG=HEAD,LEN=ANG+B,OFF=LEN+B,WIDE=OFF+8,HZ=60
 const spring=[0,10,8.2,6.8,8,8,7,8.4,8.6,6.6,8,8.8,6.8,8.2]
 function take(keys,end,ground){
  const n=keys.length,T=keys.map(k=>k.t),N=Math.ceil(end*HZ)+2,rows=new Float32Array(N*WIDE),cuts=[]
  // Each key as one list of numbers. Limbs are kept relative to the chest and never spin the long way round.
  let last
  const V=keys.map((k,i)=>{
   const f=frames[k.fig],rel=f.rel.map((a,b)=>last?last[b]+wrap(a-last[b]):a);last=rel
   for(const [b,a] of Object.entries(k.bend||{}))rel[b]+=a
   if(i&&keys[i-1].fig!==k.fig)cuts.push({t:k.at??(T[i-1]+k.t)/2,w:k.w??.2,from:keys[i-1].fig,to:k.fig})
   return [k.x,k.y,log(k.z),log(k.pull||1),k.a*RAD,k.turb??.4,k.wind??10,...rel.slice(1),...f.len.map(log),...f.off]
  }),C=V[0].length,slope=V.map((v,i)=>v.map((_,c)=>{
   if(!i||i===n-1)return 0
   const l=(V[i][c]-V[i-1][c])/(T[i]-T[i-1]),r=(V[i+1][c]-V[i][c])/(T[i+1]-T[i])
   // Position keeps its momentum through every key. Poses may settle.
   return c<5?(l*(T[i+1]-T[i])+r*(T[i]-T[i-1]))/(T[i+1]-T[i-1]):l*r<=0?0:2*l*r/(l+r)
  }))
  function read(t,o){
   let i=1;while(i<n-1&&T[i]<t)i++
   const h=T[i]-T[i-1],k=min(1,max(0,(t-T[i-1])/h)),k2=k*k,k3=k2*k,a=2*k3-3*k2+1,b=k3-2*k2+k,c=3*k2-2*k3,d=k3-k2
   const hit=keys[i].hit,free=keys[i-1].hit
   for(let j=0;j<C;j++){const m1=hit?1.7*(V[i][j]-V[i-1][j])/h:slope[i][j],m0=free?0:slope[i-1][j];o[j]=a*V[i-1][j]+b*h*m0+c*V[i][j]+d*h*m1}
   return o
  }
  const now=new Float64Array(C),pos=new Float64Array(B),vel=new Float64Array(B),was=new Float64Array(B)
  let px,py,vx=0,vy=0,wx=0,wy=0,wvx=0,wvy=0
  read(0,now);pos[0]=now[4];for(let b=1;b<B;b++)pos[b]=was[b]=now[4]+now[6+b];px=now[0];py=now[1]
  for(let s=0;s<N;s++){
   const t=s/HZ,dt=1/HZ;read(min(end,t),now)
   const th=now[4],z=exp(now[2]),turb=now[5],o=s*WIDE,down=ground&&t>ground
   // Motion in body heights. A sudden stop throws everything that is loose.
   const nx=(now[0]-px)/dt/max(.12,z),ny=(now[1]-py)/dt/max(.12,z)
   let ax=s?(nx-vx)/dt:0,ay=s?(ny-vy)/dt:0;const g=hypot(ax,ay);if(g>26){ax*=26/g;ay*=26/g}
   px=now[0];py=now[1];vx=nx;vy=ny
   if(ground&&abs(t-ground-.02)<.045)ay=-34
   // The coat answers late to the rush of air and swings past.
   const W=now[6],tx=-vx*30+W*.16*sin(t*.9),ty=-W-vy*(ground?34:30)
   for(let k=0;k<2;k++){wvx+=((tx-wx)*52-wvx*4.4)*dt/2;wvy+=((ty-wy)*52-wvy*4.4)*dt/2;wx+=wvx*dt/2;wy+=wvy*dt/2}
   pos[0]=th
   for(let b=1;b<B;b++){
    const goal=th+now[6+b],leg=b>7,w=spring[b]*(!down?1:leg?2.8:b<8&&b>1&&t<ground+.3?2.7:1),speed=(goal-was[b])/dt;was[b]=goal
    const dx=sin(pos[b]),dy=-cos(pos[b]),loose=leg?.55:b===1?.5:1
    const air=(dx*-1)*W/60*-1*(leg?1:2.4)*(down?0:1)
    const push=(dx*-ay-dy*-ax)*-.55*loose
    const q=b*2.399,shake=turb*(leg?7:b===1?5:12)*(sin(t*(2.1+.23*b)+q)+.6*sin(t*(3.7+.31*b)+q*2.3)+.35*sin(t*(6.4+.4*b)+q*3.1))*(down?0:.6)
    for(let k=0;k<2;k++){vel[b]+=(w*w*(goal-pos[b])+w*(leg&&down?1.7:.84)*(.5*speed-vel[b])+(push+shake-air*pos[b]*0)*1)*dt/2;pos[b]+=vel[b]*dt/2}
    rows[o+ANG+b]=pos[b]
   }
   rows[o]=now[0];rows[o+1]=now[1];rows[o+2]=z;rows[o+3]=exp(now[3]);rows[o+4]=wx;rows[o+5]=wy;rows[o+6]=min(1.6,.22+hypot(wx,wy)/60+turb*.3);rows[o+ANG]=th
   for(let b=0;b<B;b++)rows[o+LEN+b]=exp(now[6+B+b])
   for(let j=0;j<8;j++)rows[o+OFF+j]=now[6+2*B+j]
  }
  return {
   end,cuts,first:keys[0].fig,
   at(t,o){const f=min(N-1.001,max(0,t*HZ)),i=f|0,k=f-i,p=i*WIDE;for(let j=0;j<WIDE;j++)o[j]=rows[p+j]*(1-k)+rows[p+WIDE+j]*k;return o},
   // Which painting is on show. Two overlap for a moment while both hold the same shape.
   who(t,o){
    o.a=this.first;o.b=-1;o.fa=1;o.fb=0
    for(const c of cuts){const q=(t-c.t+c.w)/(2*c.w);if(q>=1){o.a=c.to;continue}if(q>0){o.a=c.from;o.b=c.to;o.fa=1-S(.5,1,q);o.fb=S(0,.5,q)}break}
    return o
   }
  }
 }
 // x and y are parts of the picture, z is part of its height, a is the turn of the chest in degrees.
 const journey=take([
  {t:0,x:.5,y:.50,z:.9,a:-13,fig:0,turb:.25,wind:8},{t:1.6,x:.5,y:.50,z:.93,a:3,fig:0,turb:.3,wind:10},{t:2.7,x:.5,y:.505,z:.86,a:-5,fig:0,turb:.4,wind:14},
  {t:3.8,x:.5,y:.50,z:.70,a:7,fig:0,turb:.45,wind:16},{t:5,x:.495,y:.49,z:.50,a:-22,fig:0,turb:.5,wind:20},{t:6.9,x:.465,y:.50,z:.365,a:-138,fig:1,turb:.5,wind:20,at:5.95,w:.3},
  {t:9.2,x:.42,y:.565,z:.315,a:-176,fig:1,turb:.5,wind:20},{t:11.4,x:.455,y:.625,z:.27,a:-214,fig:1,turb:.55,wind:24},{t:13.3,x:.535,y:.60,z:.215,a:-290,fig:2,turb:.6,wind:30,w:.26},
  {t:15.2,x:.525,y:.545,z:.13,a:-352,pull:1.3,fig:3,turb:.5,wind:44,w:.24},{t:16.8,x:.506,y:.51,z:.045,a:-370,pull:2.3,fig:3,turb:.3,wind:55},{t:18,x:.5,y:.505,z:.014,a:-374,pull:3,fig:3,turb:.2,wind:60},
  {t:19.2,x:.5,y:.51,z:.03,a:-384,pull:3,fig:3,turb:.2,wind:60},{t:20.5,x:.5,y:.51,z:.17,a:-380,pull:2.6,fig:3,turb:.4,wind:60},{t:21.9,x:.497,y:.505,z:.40,a:-367,pull:1.55,fig:3,turb:.8,wind:60},
  {t:23,x:.503,y:.50,z:.47,a:-354,pull:.93,fig:3,turb:1,wind:58},{t:24.2,x:.50,y:.495,z:.45,a:-362,pull:1.03,fig:3,turb:1,wind:56},{t:25.9,x:.45,y:.485,z:.43,a:-424,fig:2,turb:1,wind:54,w:.26},
  {t:27.4,x:.425,y:.47,z:.41,a:-452,fig:2,turb:.95,wind:52},{t:29.2,x:.52,y:.53,z:.44,a:-520,fig:1,turb:.9,wind:50,w:.28},{t:31.3,x:.575,y:.515,z:.42,a:-566,fig:1,turb:.9,wind:50},
  {t:33.2,x:.515,y:.49,z:.37,a:-668,fig:0,turb:.7,wind:46,w:.3},{t:34.7,x:.5,y:.50,z:.20,a:-716,pull:1.1,fig:3,turb:.5,wind:50,w:.24},{t:35.8,x:.5,y:.505,z:.075,a:-724,pull:1.2,fig:3,turb:.3,wind:50},
  {t:36.8,x:.5,y:.505,z:.115,a:-727,fig:0,turb:.5,wind:44,at:36.2,w:.15},{t:38.1,x:.5,y:.50,z:.30,a:-717,fig:0,turb:.6,wind:40},{t:39.2,x:.5,y:.475,z:.86,a:-725,fig:0,turb:.2,wind:20,hit:1},
  {t:39.55,x:.5,y:.478,z:.80,a:-721,fig:0,turb:.1,wind:10},{t:40.25,x:.5,y:.475,z:.84,a:-724,fig:0,turb:.2,wind:10},{t:40.8,x:.5,y:.465,z:.93,a:-722,fig:0,turb:.3,wind:20},
  {t:41.5,x:.512,y:.36,z:.62,a:-708,fig:0,turb:.7,wind:26},{t:42.7,x:.532,y:.325,z:.585,a:-728,fig:0,turb:.5,wind:14},{t:44.2,x:.522,y:.315,z:.555,a:-719,fig:0,turb:.35,wind:9},{t:46.2,x:.522,y:.318,z:.55,a:-723,fig:0,turb:.3,wind:8}],46.2)
 // The leap down: gather, drop, hit, hold, rise, look up, relax.
 const LEAVE=.34,HIT=1.30,DONE=4.5
 const leap=take([
  {t:0,x:0,y:0,z:1,a:-3,fig:0,turb:.3,wind:8},{t:.36,x:0,y:.03,z:1,a:-9,fig:0,turb:.3,wind:4,bend:{2:-.25,5:.25,8:.12,11:-.1}},{t:.80,x:0,y:.1,z:1,a:2,fig:3,turb:.5,wind:40,at:.56,w:.13},
  {t:1.20,x:0,y:.95,z:1,a:-4,fig:3,turb:.4,wind:62,bend:{8:.06,11:-.06}},{t:HIT+.10,x:0,y:1.35,z:1,a:3,fig:4,turb:0,wind:6,hit:1,at:HIT+.095,w:.035},
  {t:1.86,x:0,y:1.35,z:1,a:5,fig:4,turb:0,wind:2},{t:2.45,x:0,y:1.35,z:1,a:1,fig:5,turb:0,wind:2,at:2.14,w:.13},{t:3.0,x:0,y:1.35,z:1,a:-1,fig:6,turb:0,wind:2,at:2.74,w:.13},
  {t:3.38,x:0,y:1.35,z:1,a:0,fig:6,turb:0,wind:2},{t:4.1,x:0,y:1.35,z:1,a:6.3,fig:7,turb:0,wind:2,at:3.86,w:.11},{t:DONE,x:0,y:1.35,z:1,a:5.56,fig:7,turb:0,wind:2}],DONE,HIT)

 // Puts the row into joints, in units of the paintings, seen from the pelvis.
 const J=new Float32Array(38)
 function joints(r,t,calm){
  const th=r[ANG],c=cos(th),s=sin(th),L=LEN,go=(i,x,y)=>{J[i*2]=x;J[i*2+1]=y},step=(from,to,b)=>go(to,J[from*2]+sin(r[ANG+b])*r[L+b],J[from*2+1]-cos(r[ANG+b])*r[L+b])
  const hang=(i,from,o)=>go(i,J[from*2]+c*r[OFF+o]+s*r[OFF+o+1],J[from*2+1]+s*r[OFF+o]-c*r[OFF+o+1])
  go(0,0,0);step(0,1,0);step(1,2,1);hang(3,1,0);hang(7,1,2);hang(11,0,4);hang(15,0,6)
  for(const [a,b] of [[3,2],[7,5],[11,8],[15,11]]){step(a,a+1,b);step(a+1,a+2,b+1);step(a+2,a+3,b+2)}
  return J
 }
 // Small life that never stops, on top of the take.
 function breathe(r,t,k,planted){
  r[LEN]*=1+.007*k*sin(t*1.7);r[ANG+1]+=.022*k*sin(t*.73+.5)
  const arm=planted?.012:.05;r[ANG+2]+=arm*k*sin(t*1.1);r[ANG+3]+=arm*1.3*k*sin(t*1.1-.7);r[ANG+4]+=arm*1.5*k*sin(t*1.1-1.3)
  if(!planted){r[ANG+5]+=.05*k*sin(t*.94+2.1);r[ANG+6]+=.07*k*sin(t*.94+1.3);r[ANG+7]+=.08*k*sin(t*.94+.6);r[ANG+8]+=.035*k*sin(t*.8);r[ANG+9]+=.055*k*sin(t*.8-.8);r[ANG+11]+=.03*k*sin(t*.86+2.);r[ANG+12]+=.05*k*sin(t*.86+1.2)}
  return r
 }

 // ---- Drawing ----
 const skin=new T.Texture,shapes=[];let sheet,small
 skin.generateMipmaps=true;skin.minFilter=T.LinearMipmapLinearFilter;skin.anisotropy=4
 const posed=dressed.catch(()=>{}).then(()=>curious).then(()=>{if(!renderer)throw 0;return later('assets/moves.js?v=1')}).then(async()=>{
  sheet=new Image;sheet.src=moves.src;await sheet.decode();await self.lull?.();skin.image=sheet;skin.needsUpdate=true;api.sheet=sheet
  small=document.createElement('canvas').getContext('2d',{willReadFrequently:true})
  // One figure at a time, so nothing on the page stalls.
  for(let i=0;i<8;i++){await self.lull?.();shapes[i]=shape(i);await new Promise(r=>setTimeout(r,12))}
  api.ready=true
 }).catch(()=>{})
 function shape(id){
  const [sx,sy,sw,sh,ox,oy,den]=moves.cut[id],f=PTS[id],step=13,nx=Math.ceil(sw/den/step),ny=Math.ceil(sh/den/step),g=new T.BufferGeometry
  small.canvas.width=nx;small.canvas.height=ny;small.drawImage(sheet,sx,sy,nx*step*den,ny*step*den,0,0,nx,ny)
  const px=small.getImageData(0,0,nx,ny).data,full=(x,y)=>x>=0&&y>=0&&x<nx&&y<ny&&px[(y*nx+x)*4+3]>0,pos=[],uv=[],w=[],j=[],cloth=[],index=[]
  const d=new Float64Array(B),order=Array.from({length:B},(_,i)=>i)
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
   const X=ox+x*step,Y=oy+y*step
   for(let b=0;b<B;b++){
    const a=LINKS[b*2]*2,e=LINKS[b*2+1]*2,ux=f[e]-f[a],uy=f[e+1]-f[a+1],q=min(1,max(0,((X-f[a])*ux+(Y-f[a+1])*uy)/(ux*ux+uy*uy+.01)))
    d[b]=hypot(X-f[a]-ux*q,Y-f[a+1]-uy*q)/GIRTH[b]
    // Loose cloth hangs from the body, not from a passing sleeve.
    if(b>1&&b<8)d[b]*=1+2.2*(b===4||b===7?S(2,3,d[b]):S(1.15,2,d[b]))
   }
   order.sort((a,b)=>d[a]-d[b]);let sum=0;const k=[]
   for(let i=0;i<4;i++){k[i]=1/(.004+pow(d[order[i]],5));sum+=k[i]}
   const near=order[0],m=d[near]
   pos.push(X,Y,0);uv.push(min(sx+sw,sx+x*step*den)/moves.size[0],1-min(sy+sh,sy+y*step*den)/moves.size[1])
   w.push(k[0]/sum,k[1]/sum,k[2]/sum,k[3]/sum);j.push(order[0],order[1],order[2],order[3])
   cloth.push(near===1||near===4||near===7||near===10||near===13?0:S(1.2,3,m))
  }
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   let on=false;for(let a=-1;a<2&&!on;a++)for(let b=-1;b<2;b++)if(full(x+a,y+b)){on=true;break}
   if(!on)continue
   const a=y*(nx+1)+x;index.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('weights',new T.Float32BufferAttribute(w,4));g.setAttribute('joints',new T.Float32BufferAttribute(j,4));g.setAttribute('cloth',new T.Float32BufferAttribute(cloth,1));g.setIndex(index)
  return g
 }
 const blend={transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}
 // Gravity draws him out like glass on a flame, along the line of the fall.
 const setting=`uniform float time,pull,flutter;uniform vec2 wind,place,unit,tide;
 vec2 drawn(vec2 a){vec2 n=vec2(-tide.y,tide.x);float c=dot(a,tide),s=dot(a,n),k=max(0.,pull-1.);s=s/sqrt(pull)+k*24.*sin(c*.005-time*2.6)*smoothstep(60.,500.,abs(c));return tide*c*pull+n*s;}
 vec4 put(vec2 a){return vec4(place+vec2(a.x,-a.y)*unit,0.,1.);}`
 function body(shared){
  const own=()=>({turns:{value:Array.from({length:B},()=>new T.Vector4)},shifts:{value:Array.from({length:B},()=>new T.Vector4)},fade:{value:1}})
  const make=()=>{
   const o=new T.Mesh(new T.BufferGeometry,new T.ShaderMaterial({...blend,uniforms:{...shared,...own()},vertexShader:setting+`
   uniform vec4 turns[14],shifts[14];attribute vec4 weights,joints;attribute float cloth;varying vec2 a,v;
   vec2 bone(float i){vec4 m=turns[int(i)],s=shifts[int(i)];vec2 p=position.xy-s.xy;return s.zw+vec2(m.x*p.x+m.y*p.y,m.z*p.x+m.w*p.y);}
   void main(){
    a=position.xy;v=uv;
    vec2 q=bone(joints.x)*weights.x+bone(joints.y)*weights.y+bone(joints.z)*weights.z+bone(joints.w)*weights.w;
    float L=length(wind)+.001;vec2 u=wind/L,n=vec2(-u.y,u.x);
    float beat=time*(3.2+3.4*flutter)-dot(q,u)*.013+dot(q,n)*.007,fold=sin(beat)+.42*sin(beat*1.83+q.x*.011);
    q+=cloth*(wind*(.95+.25*sin(beat*.6))+n*fold*(5.+19.*flutter)+u*cos(beat*1.2)*7.*flutter);
    gl_Position=put(drawn(q));
   }`,fragmentShader:common+`
   varying vec2 a,v;uniform sampler2D skin;uniform float time,pull,power,solid,fade,bare;
   void main(){
    vec4 c=texture2D(skin,v);if(c.a<.02)discard;
    float l=dot(c.rgb,vec3(.3,.59,.11)),hot=clamp((pull-1.12)*.62,0.,.86);
    // His stars keep burning. Near the hole all of him turns to ember.
    c.rgb*=mix(1.12+.9*S(.55,.95,l)*(.6+.4*sin(time*3.+hash(floor(a/9.))*40.)),1.+.25*S(.6,.95,l)*sin(time*2.+hash(floor(a/9.))*40.),bare);
    c.rgb=mix(c.rgb,mix(vec3(.55,.10,.02),vec3(1.,.72,.42),S(.05,.6,l+.25*fb(a*.02+time)))*(.45+1.5*l),hot);
    float torn=mix(1.,S(hot*.62-.02,hot*.62+.10,fb(a*vec2(.030,.012)+vec2(0.,time*.5))+.22),step(.001,hot));
    c.a*=torn*solid*fade*min(1.,power);gl_FragColor=vec4(c.rgb*c.a*mix(1.,power,.5),c.a);
   }`}))
   o.frustumCulled=false;o.visible=false;return o
  }
  const pair=[make(),make()];pair[1].renderOrder=2;pair[0].renderOrder=1
  // Moves one painting's bones onto the live skeleton.
  function dressAs(o,id,q){
   const f=PTS[id],fr=frames[id],U=o.material.uniforms;if(shapes[id])o.geometry=shapes[id]
   for(let b=0;b<B;b++){
    const i=LINKS[b*2]*2,e=LINKS[b*2+1]*2,dx=q[e]-q[i],dy=q[e+1]-q[i+1],now=atan2(dx,-dy),k=hypot(dx,dy)/fr.len[b],w=b===1?k:1,A=fr.ang[b]
    const sa=sin(A),ca=cos(A),sn=sin(now),cn=cos(now)
    // along: (sin,-cos), across: (cos,sin)
    U.turns.value[b].set(k*sn*sa+w*cn*ca,-k*sn*ca+w*cn*sa,-k*cn*sa+w*sn*ca,k*cn*ca+w*sn*sa)
    U.shifts.value[b].set(f[i],f[i+1],q[i],q[i+1])
   }
  }
  return {pair,wear(who,q){
   pair[0].visible=!!shapes[who.a];pair[1].visible=who.b>=0&&!!shapes[who.b];dressAs(pair[0],who.a,q);pair[0].material.uniforms.fade.value=who.fa
   if(pair[1].visible){dressAs(pair[1],who.b,q);pair[1].material.uniforms.fade.value=who.fb}
  }}
 }
 const fields=()=>({grit:{value:grit},skin:{value:skin},time:{value:0},pull:{value:1},flutter:{value:.3},wind:{value:new T.Vector2},place:{value:new T.Vector2},unit:{value:new T.Vector2},tide:{value:new T.Vector2(0,1)},power:{value:1},solid:{value:1},bare:{value:0}})
 const row=new Float32Array(WIDE),who={}
 // The journey in seconds, from the shader's own clock.
 function seconds(p){let i=1;while(i<beats.length-1&&beats[i][1]<p)i++;const [a,q]=beats[i-1],[b,r]=beats[i];return a+(b-a)*max(0,min(1,(p-q)/(r-q)))}
 const held=new Float32Array(WIDE)
 // Where he is on the screen. Once the glass breaks he belongs to the page, not to the picture.
 function where(p,t,box){
  const s=seconds(p),r=breathe(journey.at(s,row),t,reduce?0:1),spot=b=>{const m=min(b.h,b.w*1.45);return {x:b.x+(r[0]-.5)*b.w,y:b.y+(r[1]-.5)*b.h,size:r[2]*m}}
  journey.who(s,who)
  if(s<=40.8||!box)return {s,r,who,...spot(box||{x:w/2,y:h/2,w,h})}
  const k=1-pow(1-min(1,(s-40.8)/.8),3),out=spot({x:w/2,y:h/2,w,h})
  if(k<1){journey.at(40.8,held);const m=min(box.h,box.w*1.45),x=box.x+(held[0]-.5)*box.w,y=box.y+(held[1]-.5)*box.h;out.x=x+(out.x-x)*k;out.y=y+(out.y-y)*k;out.size=held[2]*m*pow(out.size/(held[2]*m),k)}
  return {s,r,who,...out}
 }
 const api={ready:false,posed,where,joints,breathe,body,fields,blend,setting,leap,row:()=>new Float32Array(WIDE),LINKS,LEAVE,HIT,DONE,PTS}
 return api
})()

// Him inside the picture: a warm edge, sparks torn off by the wind, and the body itself.
const wraith=(()=>{
 const scene=new T.Scene,veil=new T.Scene,u=actor.fields(),man=actor.body(u),J=Array.from({length:19},()=>new T.Vector2)
 scene.add(...man.pair)
 const mask=new T.WebGLRenderTarget(176,176,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:false})
 Object.assign(u,{mask:{value:mask.texture},reach:{value:900},heat:{value:1},mark:{value:2},at:{value:J}})
 const glow=mesh(scene,new T.PlaneGeometry(2,2),new T.ShaderMaterial({...actor.blend,uniforms:u,vertexShader:actor.setting+`
 uniform float reach;varying vec2 q;void main(){q=position.xy;gl_Position=vec4(place+position.xy*reach*unit,0.,1.);}`,fragmentShader:common+`
 varying vec2 q;uniform sampler2D mask;uniform float time,power,heat,flutter,reach;uniform vec2 wind;
 void main(){
  vec2 v=q*.5+.5;float L=length(wind)+.001;vec2 d=vec2(wind.x,-wind.y)/L,n=vec2(-d.y,d.x);
  float near=textureLod(mask,v,2.6).a,wide=textureLod(mask,v,4.4).a;
  vec3 c=vec3(1.,.50,.19)*near*.42+vec3(.62,.17,.05)*wide*.34;
  // Heat leaves him along the wind, short and broken, like cloth at the edge of a fire.
  float len=.055+.13*S(8.,70.,L)*heat,cross=dot(q,n)*reach*.012;
  for(int i=0;i<9;i++){
   float f=(float(i)+hash(q*311.+fract(time))*.9)/9.;
   vec2 a=v-d*f*len+n*(noise(vec2(cross*.6+f*2.,time*1.3-f*3.))-.5)*.05*f;
   float e=textureLod(mask,a,1.2).a,rim=e*(1.-e)*4.,lick=noise(vec2(cross*1.7,time*1.1-f*2.2));
   c+=film(clamp(.05+f*.6,0.,1.))*(rim+.12*e)*S(.34,.86,lick)*exp(-f*2.1)*.20*heat;
  }
  c*=S(1.,.80,max(abs(q.x),abs(q.y)));gl_FragColor=vec4(c*power,0.);
 }`}))
 const N=innerWidth<=740?700:1300,R=[],ends=[]
 for(let i=0;i<N;i++){const b=Math.floor(rand()*14);R.push(rand(),rand(),rand(),rand());ends.push(actor.LINKS[b*2],actor.LINKS[b*2+1])}
 const geo=new T.BufferGeometry
 geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(N*3),3));geo.setAttribute('seed',new T.Float32BufferAttribute(R,4));geo.setAttribute('ends',new T.Float32BufferAttribute(ends,2))
 const sparks=new T.Points(geo,new T.ShaderMaterial({...actor.blend,uniforms:u,vertexShader:actor.setting+common+`
 uniform vec2 at[19];uniform float heat,power,mark;attribute vec4 seed;attribute vec2 ends;varying vec4 c;
 void main(){
  float life=fract(seed.x*7.+time*(.22+.5*seed.y));vec2 a=mix(at[int(ends.x)],at[int(ends.y)],seed.w)+(vec2(seed.z,fract(seed.z*17.))-.5)*92.;
  vec2 W=wind+vec2(0.,-14.);float far=life*(1.6+4.6*seed.y);
  a+=W*far+vec2(noise(vec2(seed.x*40.,time*.9+life*2.))-.5,noise(vec2(seed.y*40.,time*.8+life*2.))-.5)*190.*life;
  gl_Position=put(drawn(a));
  float pulse=.55+.45*sin(time*(3.+7.*seed.y)+seed.x*50.);
  c=vec4(film(seed.w*.12+life*.5),1.)*S(.0,.08,life)*pow(1.-life,1.7)*pulse*(.3+.9*seed.z*seed.z)*power*heat;
  gl_PointSize=max(1.4,mark*(.45+1.*seed.z)*(1.-.4*life));
 }`,fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb*smoothstep(.5,.08,d),0.);}'}))
 sparks.renderOrder=3;glow.frustumCulled=sparks.frustumCulled=false;scene.add(sparks)
 const clear=new T.Color
 // box: the picture in stage pixels. view: what the target covers.
 function draw(p,t,box,view,target,px){
  if(!actor.ready)return
  const {s,r,who,x,y,size}=actor.where(p,t,box),k=size/1024
  u.power.value=smooth(.185,.20,p)*(1-smooth(.958,.970,p))*(1-smooth(.492,.506,p)*(1-smooth(.526,.545,p)))*(p<.5?1-.25*smooth(.44,.49,p):1)
  if(u.power.value<.004)return
  const q=actor.joints(r);man.wear(who,q);for(let i=0;i<19;i++)J[i].set(q[i*2],q[i*2+1])
  u.time.value=t;u.pull.value=r[3];u.wind.value.set(r[4],r[5]);u.flutter.value=r[6];u.mark.value=Math.max(1.6,size*px*.0085)
  // The pull runs from his head to his feet.
  const a=r[7];u.tide.value.set(-sin(a),cos(a))
  u.solid.value=1;u.heat.value=smooth(3.6,6.5,s)*(1-.75*smooth(40.9,42.6,s))
  // First the outline, small, for the glow to follow.
  const reach=u.reach.value=900*Math.max(1,r[3]*.72),power=u.power.value
  glow.visible=sparks.visible=false;u.place.value.set(0,0);u.unit.value.set(1/reach,1/reach);u.power.value=1
  const alpha=renderer.getClearAlpha();renderer.getClearColor(clear);renderer.setClearColor(0,0);renderer.setRenderTarget(mask);renderer.clear();renderer.render(scene,cam)
  glow.visible=sparks.visible=true;u.power.value=power
  u.place.value.set((x-view.x)/view.w*2,(view.y-y)/view.h*2);u.unit.value.set(k/view.w*2,k/view.h*2)
  renderer.setClearColor(clear,alpha);renderer.setRenderTarget(target);renderer.render(scene,cam)
 }
 return {draw,scene}
})()
