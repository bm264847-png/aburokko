document.body.classList.add('dark')
const dialog=$('dialog'),detail=$('#detail')

function showProject({name,status,description,image,url}){
 detail.innerHTML='<img src="'+image+'" alt="'+TXT.home.shot.replace('{name}',name)+'"><article><small>'+status+'</small><h2>'+name+'</h2><p>'+description+'</p>'+(!url?'':'<a class="pill" target="_blank" rel="noopener" href="'+url+'">'+TXT.home.visit+'</a>')+'</article>'
 dialog.showModal()
}
projects.forEach(item=>{
 const {name,status,image,url}=item,card=document.createElement(url?'a':'button')
 card.className='card'
 card.innerHTML='<span class="media"><img src="'+image+'" alt="'+TXT.home.shot.replace('{name}',name)+'"></span><strong>'+name+'</strong><small>'+status+(url?TXT.home.clickCard:'')+'</small>'
 if(url){card.href=url;card.target='_blank';card.rel='noopener'}
 else card.onclick=()=>showProject(item)
 $('.grid').append(card)
})
$('.close').onclick=()=>dialog.close()
dialog.onclose=()=>{let video=$('#detail video');if(video){video.ontimeupdate=null;video.pause()}detail.replaceChildren();detail.className=''}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const menu=$('nav'),toggle=$('#toggle')
function toggleMenu(){let b=document.body.classList.toggle('open');menu.inert=!b;toggle.setAttribute('aria-expanded',b)}
toggle.onclick=toggleMenu
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.inert)toggleMenu()})
$('#copy').onclick=async function(){let old=this.textContent;try{await navigator.clipboard.writeText('ahmedaburokko@gmail.com');this.textContent=TXT.copied;setTimeout(()=>this.textContent=old,1600)}catch{location.href='mailto:ahmedaburokko@gmail.com'}}
const media=document.querySelectorAll('.media'),io=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12})
media.forEach(el=>io.observe(el))
document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
 e.preventDefault();if(!menu.inert)toggleMenu()
 $(link.hash).scrollIntoView({behavior:reduce?'instant':'smooth'})
})
let prev=0
requestAnimationFrame(function frame(ms){
 requestAnimationFrame(frame)
 const dt=Math.min(.06,(ms-prev)/1000),y=scrollY,h=home.offsetHeight;prev=ms
 if(y<h)being.frame(dt,y/h)
})
$('#home h1').onclick=()=>{if(reduce)return;const name=$('.name');name.replaceWith(name.cloneNode(true))}
addEventListener('pageshow',e=>{if(e.persisted)being.reset()})
// The signature stands on the words below it, so it has to know where they begin.
{const words=$('#home .base'),tell=()=>home.style.setProperty('--top',words.offsetTop+'px');new ResizeObserver(tell).observe(words);new ResizeObserver(tell).observe(home);tell()}
