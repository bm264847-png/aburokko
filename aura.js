// One travelling pressure wave drives the light, grain and suspended stone.
const current=(t,h)=>1.8*t-4.6*h+.42*Math.sin(.91*t+h)
// One soft glow, painted once and reused.
const softGlow=(()=>{
 const k=document.createElement('canvas'),g=k.getContext('2d'),grad=(k.width=k.height=128,g.createRadialGradient(64,64,0,64,64,64))
 grad.addColorStop(0,'rgba(255,228,204,1)');grad.addColorStop(.42,'rgba(255,138,69,.38)');grad.addColorStop(1,'rgba(194,60,10,0)')
 g.fillStyle=grad;g.fillRect(0,0,128,128);return k
})()
function drawField(x,feet,height,t,amount,front,eye){
 if(amount<=0)return
 const g=ctx,{sin,cos,PI}=Math,turn=PI*2
 const size=Math.min(height,W*.215)
 const rise=(feet-eye)/size
 g.save();g.translate(x,feet);g.scale(size,size)
 const pulse=.5+.5*sin(current(t,0))
 function glow(cx,cy,rx,ry,strength){
  g.globalAlpha=amount*strength;g.drawImage(softGlow,cx-rx,cy-ry,rx*2,ry*2)
 }
 g.globalCompositeOperation='lighter'
 g.globalAlpha=amount
 if(!front){
  glow(0,-.55,.97,1.28,.38+.19*pulse)
  glow(0,-.02,2.55,.21,.45)
  for(let j=0;j<18;j++){
   let u=j/18
   glow(.18*sin(current(t,u))*sin(PI*u),-rise*u,.52+u*.43,.36,.055+.045*sin(current(t,u)))
  }
 }
 // Light rises off him and narrows towards the eye above.
 for(let i=0;i<(door.light?200:440);i++){
  const [b,r,y,k,l]=dots[i],u=(k+t*(.05+.05*l))%1
  if(front!==(sin(b)>0))continue
  const wide=(.16+1.25*r)*(1-u)**1.4,dx=wide*cos(b)+.05*sin(current(t,u)+b),dy=-rise*u+wide*.16*sin(b)
  g.globalAlpha=amount*sin(u*PI)**.6*(.34+.30*sin(t*2+b+u*9))
  const d=(.34+l*l*.95)/size,tall=d*(1.6+5*u)
  g.fillStyle=l>.7?'#ffb27c':'#ffe0c8';g.fillRect(dx-d*.7,dy-tall,d*1.4,tall*2)
 }
 // Stones travel in depth, lift as the wave arrives and settle under gravity.
 g.globalCompositeOperation='source-over'
 for(let i=0;i<(door.light?56:94);i++){
  const [b,r,y,k,l]=dots[i+910]
  let a=b+t*(.30+.52*(1-r)),z=sin(a)
  if(front!==(z>0))continue
  let d=.56+r*2.34,wave=current(t,d*.26)+y
  let loft=(.5+.5*sin(wave))**1.4*(.09+k*k*1.18)+.015
  let rx=d*cos(a)+.09*sin(wave),ground=d*.17*z-.03
  let rad=(.012+.046*l*l)*(1+.23*z)
  const clarity=1-(1-ease(.25,.51,Math.abs(rx)))*ease(.05,.18,loft)
  g.save()
  g.fillStyle='#140c0e';g.globalAlpha=amount*.48/(1+loft*8)
  g.beginPath();g.ellipse(rx,ground,rad*1.7,rad*.45,0,0,turn);g.fill()
  g.globalAlpha=amount*clarity*(.84+.13*z)
  g.translate(rx,ground-loft);g.rotate(b+t*y*1.7);g.scale(rad,rad)
  g.beginPath();g.moveTo(-1,.11);g.lineTo(-.41,-.87);g.lineTo(.61,-.64);g.lineTo(1,.29);g.lineTo(.18,.88);g.lineTo(-.75,.59);g.closePath()
  g.fillStyle='#171013';g.fill()
  g.beginPath();g.moveTo(-1,.11);g.lineTo(-.41,-.87);g.lineTo(.61,-.64);g.lineTo(.13,-.1);g.closePath()
  g.fillStyle='rgb('+[150,104,82].map(n=>Math.round(n*(.87+.45*sin(a+t)))).join(',')+')';g.fill()
  g.restore()
 }
 g.restore()
}