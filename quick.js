// Hide the floating WhatsApp shortcut where the large contact buttons are,
// and lower it on phones while the "something cool" button is in view.
(()=>{
 const button=document.querySelector('.quick'),seen=new Set
 const watch=new IntersectionObserver(list=>{
  for(const e of list)e.isIntersecting?seen.add(e.target):seen.delete(e.target)
  button.classList.toggle('away',seen.size>0)
 },{threshold:.1})
 document.querySelectorAll('#home,#contact,#reach,#play'+(innerWidth<741?',#siteList,#skills':'')).forEach(el=>watch.observe(el))
 const cool=document.querySelector('#coolHere')
 if(cool)new IntersectionObserver(([e])=>button.classList.toggle('low',e.isIntersecting)).observe(cool)
})()
;(()=>{
 // The header gets its soft backdrop only while a text section sits behind it,
 // on the same line where the header switches between light and dark.
 const texts=[...document.querySelectorAll('#about,#play,#archive,#reach')]
 const check=()=>document.body.classList.toggle('under',texts.some(el=>{const r=el.getBoundingClientRect();return r.top<50&&r.bottom>50}))
 addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check()
})()
;(()=>{
 // The logo never sits on words: it fades while a line of text is behind it and comes back after.
 const brand=document.querySelector('header .brand');if(!brand)return
 const behind=new Set;let watch=null
 const skip='header,nav,dialog,script,style,noscript,#start,#home h1,.splash,.back,[aria-hidden=true]'
 function look(){
  watch?.disconnect();behind.clear()
  const w=innerWidth,h=innerHeight,x=brand.offsetLeft+brand.offsetParent.offsetLeft,y=brand.offsetTop+brand.offsetParent.offsetTop,r=x+brand.offsetWidth+14,b=y+brand.offsetHeight+14
  if(!brand.offsetWidth)return
  watch=new IntersectionObserver(list=>{
   for(const e of list)e.isIntersecting?behind.add(e.target):behind.delete(e.target)
   document.body.classList.toggle('tight',behind.size>0)
  },{root:document,rootMargin:`${-Math.max(0,y-14)}px ${-(w-r)}px ${-(h-b)}px ${-Math.max(0,x-8)}px`})
  // Whatever holds words counts, on every page.
  const words=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),seen=new Set
  while(words.nextNode()){
   const el=words.currentNode.parentElement
   if(words.currentNode.data.trim()&&!seen.has(el)&&!el.closest(skip)){seen.add(el);watch.observe(el)}
  }
 }
 let soon=0;addEventListener('resize',()=>{clearTimeout(soon);soon=setTimeout(look,160)})
 // Once now, and once more when everything has arrived.
 look();if(document.readyState!=='complete')addEventListener('load',look)
})()
