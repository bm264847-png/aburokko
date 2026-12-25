// He steps out of the dust: embers leave the lantern and settle into his photograph, then the real photo takes over.
// It happens once. Without motion, or if anything goes wrong, the photo is simply there.
;(()=>{
 const art=document.querySelector('.meArt'),img=art?.querySelector('img')
 if(!img||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in self))return
 art.classList.add('waiting')
 const show=()=>art.classList.remove('waiting')
 async function settle(){
  const late=setTimeout(show,5000)
  await img.decode();clearTimeout(late)
  const W=art.clientWidth,H=art.clientHeight,light=door.light,cols=light?46:78,rows=Math.round(cols*H/W),small=document.createElement('canvas')
  small.width=cols;small.height=rows
  const s=small.getContext('2d',{willReadFrequently:true});s.drawImage(img,0,0,cols,rows)
  const data=s.getImageData(0,0,cols,rows).data,dots=[],rtl=document.dir==='rtl'&&!light,fx=rtl?.80:.20,fy=.30,step=W/cols
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const i=(y*cols+x)*4,a=data[i+3]/255,l=(data[i]*.3+data[i+1]*.59+data[i+2]*.11)*a
   if(l<20||Math.random()>.25+l/150)continue
   const far=Math.hypot(x/cols-fx,(y/rows-fy)*H/W),turn=Math.random()*6.283,reach=(.10+.55*Math.random())*W
   dots.push({x:(x+.5)*step,y:(y+.5)*step,sx:fx*W+Math.cos(turn)*reach,sy:fy*H+Math.sin(turn)*reach*.5,bend:(Math.random()-.5)*W*.5,wait:far*.62+Math.random()*.18,size:step*(.42+.5*l/255),
    // A few shades are enough, and quicker to draw.
    ink:'rgb('+[0,1,2].map(c=>Math.min(255,(data[i+c]*1.25+18>>4)*16+8)).join()+')'})
  }
  dots.sort((a,b)=>a.ink<b.ink?-1:1)
  const view=document.createElement('canvas'),k=light?1:Math.min(1.5,devicePixelRatio),g=view.getContext('2d')
  view.width=Math.round(W*k);view.height=Math.round(H*k);view.setAttribute('aria-hidden','true');art.append(view)
  const long=light?1.5:1.9,began=performance.now();let shown=false
  requestAnimationFrame(function draw(now){
   const t=(now-began)/1000/long
   g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);g.globalAlpha=Math.max(0,Math.min(1,t*5)*(1-Math.max(0,t-1)/.42))
   let ink=''
   for(const d of dots){
    let p=Math.max(0,Math.min(1,(t-d.wait*.62)/.52));if(!p)continue
    p=1-(1-p)**3;const q=1-p,z=d.size*(.35+.65*p),arc=Math.sin(p*Math.PI)*d.bend*.35
    if(ink!==d.ink)g.fillStyle=ink=d.ink
    g.fillRect(d.sx*q+d.x*p+arc-z/2,d.sy*q+d.y*p-Math.abs(arc)*.4-z/2,z,z)
   }
   if(t>.86&&!shown){shown=true;show()}
   if(t<1.42)requestAnimationFrame(draw);else view.remove()
  })
 }
 new IntersectionObserver(([e],watch)=>{if(e.isIntersecting){watch.disconnect();settle().catch(show)}},{threshold:.3}).observe(art)
})()
