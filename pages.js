// The calm pages: a menu and links that glide. Nothing else.
;(()=>{
 const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const menu=$('nav'),toggle=$('#toggle')
 function toggleMenu(){let b=document.body.classList.toggle('open');menu.inert=!b;toggle.setAttribute('aria-expanded',b)}
 toggle.onclick=toggleMenu
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.inert)toggleMenu()})
 $('#copy').onclick=async function(){let old=this.textContent;try{await navigator.clipboard.writeText('ahmedaburokko@gmail.com');this.textContent=TXT.copied;setTimeout(()=>this.textContent=old,1600)}catch{location.href='mailto:ahmedaburokko@gmail.com'}}
 document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
  e.preventDefault();if(!menu.inert)toggleMenu()
  $(link.hash).scrollIntoView({behavior:calm?'instant':'smooth'})
 })
})()
