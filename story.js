// The story of the logo, one line at a time. What it is about is shown, never explained.
;(()=>{
 const den=$('#storyRoom'),tale=[...den.querySelectorAll('.lines p')],omens=[...den.querySelectorAll('.sign')]
 let told=-1
 function tell(){
  const eye=innerHeight*(innerWidth<741?.62:.54);let best=0,gap=1e9
  tale.forEach((line,i)=>{const r=line.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-eye);if(d<gap){gap=d;best=i}})
  if(best===told)return
  told=best;tale.forEach((line,i)=>line.classList.toggle('on',i===best))
  omens.forEach((sign,i)=>sign.classList.toggle('on',i===+tale[best].dataset.omen))
 }
 $('#theory').classList.add('telling');den.addEventListener('scroll',tell,{passive:true})
 new ResizeObserver(tell).observe(den)
 // Nobody gets a straight answer.
 const replies=TXT.play.replies
 let asked=0
 $('#planned').onclick=()=>{const r=$('#reply');r.textContent=replies[asked++%replies.length];$('#planned').textContent=TXT.play.askAgain;if(!reduce)r.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})}
})()
