// Small endless animations rest while nobody can see them.
;(()=>{
 const watch=new IntersectionObserver(list=>list.forEach(e=>e.target.classList.toggle('unseen',e.intersectionRatio<.002)),{threshold:[0,.003]})
 document.querySelectorAll('main>section,main>footer,#universe').forEach(el=>watch.observe(el))
})()
// On a phone the talk button arrives once the opening is behind you.
;(()=>{
 const first=document.querySelector('#home,#start,.stage,main>section'),look=()=>document.body.classList.toggle('far',scrollY>first.offsetHeight-innerHeight*.6)
 addEventListener('scroll',look,{passive:true});addEventListener('resize',look);look()
})()
;(()=>{
 // The header gets its soft backdrop only while a text section sits behind it,
 // on the same line where the header switches between light and dark.
 const texts=[...document.querySelectorAll('main>section:not(#home,#start,#journey,#work)')]
 const check=()=>document.body.classList.toggle('under',texts.some(el=>{const r=el.getBoundingClientRect();return r.top<50&&r.bottom>50}))
 addEventListener('scroll',check,{passive:true});addEventListener('resize',check);check()
})()
;(()=>{
 // The logo never sits on words: it fades while a line of text is behind it and comes back after.
 const brand=document.querySelector('header .brand');if(!brand)return
 const behind=new Set;let watch=null
 const skip='.offer,header,nav,dialog,script,style,noscript,#start,#home h1,.splash,.back,[aria-hidden=true]'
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
   if(words.currentNode.data.trim()&&!seen.has(el)&&(!el.closest(skip)||el.closest('.caption'))){seen.add(el);watch.observe(el)}
  }
 }
 let soon=0;for(const event of ['resize','words'])addEventListener(event,()=>{clearTimeout(soon);soon=setTimeout(look,160)})
 // Once now, and once more when everything has arrived.
 look();if(document.readyState!=='complete')addEventListener('load',look)
})()
;(()=>{
 // Three languages. Switching keeps your place on the page.
 const here=document.documentElement.lang,remember=l=>{try{localStorage.setItem('tongue',l)}catch{}}
 document.querySelectorAll('.lang a').forEach(a=>a.addEventListener('click',()=>{
  remember(a.lang)
  const at=[...document.querySelectorAll('main>[id]')].filter(el=>el.getBoundingClientRect().top<innerHeight*.5).pop()
  a.setAttribute('href',a.getAttribute('href').split('#')[0]+(at&&scrollY>innerHeight*.5?'#'+at.id:''))
 }))
 // The list folds away again as soon as you look elsewhere.
 const list=document.querySelector('.lang'),fold=()=>{if(list?.open)list.open=false};let from=0
 list?.addEventListener('toggle',()=>{from=scrollY})
 addEventListener('pointerdown',e=>{if(!list?.contains(e.target))fold()});addEventListener('scroll',()=>{if(Math.abs(scrollY-from)>90)fold()},{passive:true})
 addEventListener('keydown',e=>{if(e.key==='Escape'&&list?.open){fold();list.firstElementChild.focus();e.stopImmediatePropagation()}},true)
 // Somebody whose device speaks another of the three is told so, once, in that language.
 const words={en:['This site also speaks English','Read it in English','Close'],ar:['هذا الموقع يتكلّم العربية أيضاً','اقرأه بالعربية','إغلاق'],tr:['Bu site Türkçe de konuşuyor','Türkçeye geçin','Kapat']}
 let chosen=null;try{chosen=localStorage.getItem('tongue')}catch{}
 const want=(navigator.languages||[navigator.language]).map(l=>l.slice(0,2)).find(l=>words[l]),link=document.querySelector('.lang a[lang="'+want+'"]')
 if(chosen||!link||want===here||location.hash)return
 const bar=document.createElement('div'),[text,yes,no]=words[want]
 bar.className='offer';bar.lang=want;bar.dir=want==='ar'?'rtl':'ltr'
 bar.innerHTML='<span>'+text+'</span><a href="'+link.getAttribute('href')+'">'+yes+'</a><button type="button" aria-label="'+no+'">×</button>'
 const leave=()=>{bar.remove();document.body.classList.remove('offered');dispatchEvent(new Event('words'));removeEventListener('scroll',past)},past=()=>{if(scrollY>innerHeight*.45)leave()}
 bar.querySelector('a').addEventListener('click',()=>remember(want));bar.querySelector('button').onclick=()=>{remember(here);leave()}
 document.body.append(bar);document.body.classList.add('offered');dispatchEvent(new Event('words'));addEventListener('scroll',past,{passive:true})
})()
