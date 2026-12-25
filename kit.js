// Three small things to try: a bit of English, a bit of courage, and a website with the visitor's own name on it.
// All words come from words-*.js. A small figure watches and has opinions.
;(()=>{
 const K=TXT.kit,page=document.documentElement,rtl=page.dir==='rtl',calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
 const press=(cls,html,act)=>{const b=el('button',cls,html);b.type='button';b.onclick=act;return b}
 const safe=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),any=list=>list[Math.random()*list.length|0]
 // His nine moods, in the order of the picture.
 const [ANGRY,PALM,DOUBT,RAGE,SMUG,LAUGH,JOY,WINK,NERVOUS]=[0,1,2,3,4,5,6,7,8]

 document.querySelectorAll('[data-kit]').forEach(kit=>{
  const parts=kit.dataset.kit.split(' '),done=new Set
  const tabs=el('div','tabs'),box=el('div','box'),acts=el('div','acts'),man=el('div','man'),says=el('p','talks'),body=el('span','body'),dust=el('canvas','dust')
  man.append(body,says);says.setAttribute('role','status');dust.setAttribute('aria-hidden','true')
  if(parts.length>1){kit.append(tabs);tabs.setAttribute('role','tablist')}
  kit.append(box,man,acts,dust)
  // The figure is fetched when the visitor comes near.
  new IntersectionObserver(([e],watch)=>{if(e.isIntersecting){watch.disconnect();body.style.backgroundImage='url(assets/'+(door.light?'mini-s':'mini')+'.webp?v=1)'}},{rootMargin:'60% 0px'}).observe(kit)
  function say(html,mood,hop=true){
   says.innerHTML=html;body.style.backgroundPosition=mood%3*50+'% '+(mood/3|0)*50+'%'
   if(calm)return
   says.animate([{opacity:0,transform:'scale(.86) translateY(10px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.3,1.5,.5,1)'})
   if(hop)body.animate([{transform:'none'},{transform:'translateY(-20px) scale(.97,1.05)',offset:.4},{transform:'scale(1.06,.93)',offset:.8},{transform:'none'}],{duration:440,easing:'ease-out'})
  }

  // ---- Embers: whatever burns or shines leaves some. The canvas rests while there are none.
  const g=dust.getContext('2d'),bits=[];let busy=false,then=0
  function embers(rect,n,up=1){
   if(calm)return
   const home=kit.getBoundingClientRect(),k=Math.min(door.light?1:1.5,devicePixelRatio)
   if(!busy){dust.width=Math.round(home.width*k);dust.height=Math.round(home.height*k)}
   if(door.light)n=n*.55|0
   for(let i=0;i<n;i++)bits.push({x:rect.left-home.left+Math.random()*rect.width,y:rect.top-home.top+Math.random()*rect.height,vx:(Math.random()-.5)*150,vy:-(30+Math.random()*190)*up,l:.55+Math.random()*.7,r:1+Math.random()*2.3})
   if(!busy){busy=true;then=performance.now();requestAnimationFrame(function burn(now){
    const dt=Math.min(.034,(now-then)/1000);then=now;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,dust.width,dust.height)
    for(let i=bits.length;i--;){const b=bits[i];b.vy+=90*dt;b.vx*=.985;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.l<=0){bits.splice(i,1);continue}
     g.globalAlpha=Math.min(1,b.l*1.8);g.fillStyle=b.l>.62?'#ffe6cc':b.l>.3?'#ff9a5c':'#c23c0a';g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}
    if(bits.length)requestAnimationFrame(burn);else{busy=false;g.clearRect(0,0,dust.width,dust.height)}
   })}
  }

  // ---- The three rings on top fill up as you go
  const tab={}
  parts.forEach((part,i)=>{
   const b=press('tab','<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle class="full" cx="24" cy="24" r="21" pathLength="1"/><path d="M16 24.500l5.500 5.500L33 18.500"/></svg><b>'+(i+1)+'</b><span>'+K.tabs[part]+'</span>',()=>open(part))
   b.setAttribute('role','tab');tab[part]=b;tabs.append(b)
  })
  const ring=(part,k)=>{if(!done.has(part))tab[part].style.setProperty('--k',k)}
  function finish(part){
   if(done.has(part))return false
   ring(part,1);done.add(part);tab[part].classList.add('done')
   if(parts.length>1&&done.size===parts.length)embers(tabs.getBoundingClientRect(),150)
   return done.size===parts.length
  }
  const left=()=>parts.find(p=>!done.has(p))
  // What to do next is always one obvious button.
  function ending(again){
   const next=left(),list=next?[press('pill go',K.then[next],()=>open(next)),press('plain',K.book,()=>book('lesson'))]:[press('pill go',K.book,()=>book('lesson'))]
   if(again)list.push(press('plain',K.again,again))
   acts.replaceChildren(...list)
  }
  function open(part,first){
   for(const p of parts)tab[p].setAttribute('aria-selected',p===part)
   kit.dataset.on=part;box.replaceChildren();acts.replaceChildren();plays[part](first)
   if(!first){
    const top=kit.getBoundingClientRect().top
    if(top<70||top>innerHeight*.5)scrollBy({top:top-86,behavior:calm?'instant':'smooth'})
    box.querySelector('[tabindex="-1"]')?.focus({preventScroll:true})
   }
   changed()
  }
  const changed=()=>dispatchEvent(new Event('words'))
  const title=(small,text)=>{const p=el('p','scene',text);p.tabIndex=-1;return[el('p','which',small),p]}
  const arrive=list=>{if(!calm)list.forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:460,delay:i*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))}

  const plays={
   // ---- 1. English. Two answers, one of them is trouble.
   talk(first){
    let i=0,good=0,from=plays.asked||0
    function ask(){
     const item=K.talk[(from+i)%K.talk.length],list=el('div','answers'),said=title(K.which,item.s)
     item.o.forEach((text,n)=>list.append(press('answer','<bdi lang="en" dir="ltr">'+text+'</bdi>',e=>{
      if(list.classList.contains('over'))return
      const right=n===item.r,mine=e.currentTarget
      list.classList.add('over');[...list.children].forEach((b,k)=>{b.classList.add(k===item.r?'yes':'no');b.setAttribute('aria-disabled',true)});mine.classList.add('mine')
      if(right){good++;embers(mine.getBoundingClientRect(),46)}else if(!calm)mine.animate([{transform:'none'},{transform:'translateX(-9px)'},{transform:'translateX(8px)'},{transform:'translateX(-5px)'},{transform:'none'}],{duration:380})
      say(right?item.y:item.n,right?any([LAUGH,WINK,SMUG]):any([PALM,DOUBT,NERVOUS]));navigator.vibrate?.(right?12:[14,50,14])
      i++;ring('talk',i/3)
      acts.replaceChildren(press('pill go',K.next,()=>i<3?ask():score()))
      if(!door.light)acts.firstChild.focus({preventScroll:true})
     })))
     box.replaceChildren(...said,list);acts.replaceChildren();arrive([said[1],...list.children]);changed()
    }
    function score(){
     plays.asked=from+3
     const p=el('p','points','<b>'+good+'</b><i>/3</i>'),all=finish('talk')
     box.replaceChildren(p);arrive([p])
     say(K.score[good],[PALM,NERVOUS,WINK,JOY][good]);if(good>1)embers(p.getBoundingClientRect(),70)
     ending(()=>open('talk'));if(all)setTimeout(()=>say(K.all,JOY),2600);changed()
    }
    ask();say(K.first,WINK,!first)
   },

   // ---- 2. Speaking. Burn the words that make you small, and the sentence grows.
   speak(){
    let i=0
    function show(){
     const item=K.speak[i],line=el('div','line'),weak=item.t.filter(w=>w[1]).length;let gone=0
     const small=el('p','which',K.small);small.tabIndex=-1
     item.t.forEach(([text,bad])=>{
      const w=press('word',text,()=>{
       if(line.classList.contains('strong'))return
       if(!bad){say(any(K.keep),DOUBT);if(!calm)w.animate([{transform:'none'},{transform:'rotate(-1.200deg)'},{transform:'rotate(1.200deg)'},{transform:'none'}],{duration:300});return}
       burn(w)
      })
      line.append(w,' ')
     })
     function burn(w){
      const rest=[...line.children].filter(x=>x!==w),was=rest.map(x=>x.getBoundingClientRect())
      embers(w.getBoundingClientRect(),64);navigator.vibrate?.(10);w.remove();gone++
      line.style.setProperty('--k',(gone/weak).toFixed(3))
      if(gone===weak){const last=rest[0],t=last.textContent.replace(/[,،]\s*$/,'');last.textContent=t[0].toLocaleUpperCase(page.lang)+t.slice(1)+'.';line.classList.add('strong');last.setAttribute('aria-disabled',true)}
      if(!calm)rest.forEach((x,n)=>{const a=was[n],b=x.getBoundingClientRect();x.animate([{transformOrigin:'0 0',transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+Math.min(1.6,a.height/b.height)+')'},{transformOrigin:'0 0',transform:'none'}],{duration:560,easing:'cubic-bezier(.2,.9,.2,1)'})})
      if(gone<weak){body.animate?.([{transform:'none'},{transform:'scale(1.040)'},{transform:'none'}],{duration:calm?0:240});return}
      i++;ring('speak',i/3);say(item.done,any([JOY,SMUG]));embers(line.getBoundingClientRect(),60)
      if(i<3)acts.replaceChildren(press('pill go',K.next,show))
      else{const all=finish('speak');ending(()=>open('speak'));if(all)setTimeout(()=>say(K.all,JOY),3000)}
      if(!door.light)acts.firstChild.focus({preventScroll:true})
      changed()
     }
     box.replaceChildren(small,line);acts.replaceChildren();arrive([line]);say(K.nervous[i],NERVOUS,false);changed()
    }
    show()
   },

   // ---- 3. A website with your name on it. Five ideas, five moods, nothing sent anywhere.
   site(){
    const me=plays.me||={name:'',job:0,look:0},form=el('p','sentence'),frame=el('div','frame'),view=el('div','view'),bar=el('div','bar'),label=el('p','look')
    const input=el('input'),select=el('select')
    Object.assign(input,{type:'text',maxLength:26,placeholder:K.name,value:me.name,autocomplete:'off',spellcheck:false,enterKeyHint:'done'});input.setAttribute('aria-label',K.name);input.setAttribute('autocapitalize','words');input.dir='auto'
    K.jobs.forEach(([job],n)=>{const o=el('option','',job);o.value=n;select.append(o)});select.value=me.job;select.setAttribute('aria-label',K.type)
    K.sentence.split(/(\{name\}|\{job\})/).forEach(bit=>form.append(bit==='{name}'?input:bit==='{job}'?select:bit))
    frame.setAttribute('role','img');frame.append(bar,view)
    const name=()=>me.name.trim().replace(/\s+/g,' ')||K.blank
    const size=()=>{input.style.width='calc('+Math.max(K.name.length,input.value.length)+'ch + 1.200em)'}
    // One of the faces draws the two Turkish i's the wrong way round, so they are swapped before it sees them.
    const caps=t=>me.look===3?t.replace(/[iı]/g,c=>c==='ı'?'i':tongue==='-tr'?'ı':'i'):t
    function words(pg){
     pg.classList.toggle('arabic',/[\u0600-\u06ff]/.test(name()))
     const list=name().split(' ').slice(0,4),[,role,line,go]=K.jobs[me.job],put=(q,html)=>{pg.querySelector(q).innerHTML=html}
     put('.pgTop b',safe(caps(list[0])));put('.pgArt em',safe(caps([...list[0]][0])));put('.pgName',list.map(w=>'<span>'+safe(caps(w))+'</span>').join(' '))
     put('.pgRole',caps(role));put('.pgLine',line);put('.pgGo',caps(go));put('.pgTape',Array(14).fill('<span>'+role+'</span>').join(''))
     bar.innerHTML='<i></i><i></i><i></i><span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500"/><path d="M13 13l4.500 4.500"/></svg><bdi>'+safe(name())+'</bdi></span>'
     frame.setAttribute('aria-label',K.frame.replace('{name}',name()));fit(pg)
    }
    // The name is always as big as the design can carry.
    function fit(pg){
     const room=pg.querySelector('.pgName'),W=room.clientWidth,H=room.clientHeight,list=[...room.children];if(!W||!list.length)return
     list.forEach(s=>s.style.fontSize='');room.style.fontSize='100px'
     const wide=list.map(s=>s.offsetWidth),tall=parseFloat(getComputedStyle(room).lineHeight)/100||1,kind=getComputedStyle(room).getPropertyValue('--fit').trim()
     if(kind==='each'){
      // A poster: every word fills the whole width.
      const s=wide.map(w=>Math.min(100*W/w,H*.92/tall)),k=Math.min(1,H/(s.reduce((a,b)=>a+b,0)*tall));list.forEach((e,i)=>e.style.fontSize=s[i]*k+'px');return
     }
     const stacked=Math.min(100*W/Math.max(...wide),H/(list.length*tall)),inline=Math.min(100*W/(wide.reduce((a,b)=>a+b,0)+26*(list.length-1)),H/tall)
     room.classList.toggle('oneline',kind==='line'&&inline>stacked*.62);room.style.fontSize=(room.classList.contains('oneline')?inline:stacked)+'px'
    }
    // Fetch the five typefaces before they are needed, so no name jumps.
    for(const f of ['Gloock','Shoulders','Young','Arsenal'])document.fonts?.load('40px '+f,'Aa').catch(()=>{})
    let shown=null
    function paint(jump){
     const pg=el('div','pg look'+me.look,'<div class="pgTop"><b></b><span>'+K.nav.map(caps).join('</span><span>')+'</span></div><div class="pgArt"><i></i><i></i><i></i><em></em></div><div class="pgName"></div><p class="pgRole"></p><p class="pgLine"></p><b class="pgGo"></b><small class="pgNow">'+K.today+'</small><div class="pgTape"></div>'),old=shown
     shown=pg;view.append(pg);words(pg)
     label.innerHTML='<b>'+K.looks[me.look][0]+'</b> '+K.looks.map((_,n)=>'<i'+(n===me.look?' class="on"':'')+'></i>').join('')
     if(!old)return
     if(calm||jump)return old.remove()
     pg.animate([{clipPath:'circle(0% at '+(rtl?88:12)+'% 100%)'},{clipPath:'circle(150% at '+(rtl?88:12)+'% 100%)'}],{duration:760,easing:'cubic-bezier(.6,0,.2,1)'}).finished.catch(()=>{}).then(()=>old.remove())
    }
    const look=()=>{me.look=(me.look+1)%K.looks.length;paint()}
    let mine=false
    function touched(){
     mine=true
     if(me.name.trim().length<2||done.has('site'))return
     const all=finish('site')&&parts.length>1
     say(K.suits,JOY);embers(frame.getBoundingClientRect(),80)
     buttons();if(all)setTimeout(()=>say(K.all,JOY),3200)
    }
    const order=()=>book('site',me.name.trim().length>1?{name:name(),job:K.jobs[me.job][0],look:K.looks[me.look][0]}:null)
    function buttons(){
     const next=left(),list=[press('pill go',K.mine,order),press('pill second',K.another,()=>{mine=true;look();const [,t]=K.looks[me.look];say(t,any([SMUG,WINK,LAUGH]))})]
     if(parts.length>1)list.push(next&&next!=='site'?press('plain',K.then[next],()=>open(next)):press('plain',K.book,()=>book('lesson')))
     acts.replaceChildren(...list)
    }
    input.oninput=()=>{me.name=input.value;size();words(shown);touched()}
    input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
    select.onchange=()=>{me.job=+select.value;mine=true;words(shown);touched()}
    const head=el('p','which',K.type);head.tabIndex=-1
    const foot=el('div','frameFoot');foot.append(label,el('p','stays',K.stays));box.replaceChildren(head,form,frame,foot);size();paint(true);buttons();say(K.start,SMUG,false)
    new ResizeObserver(()=>shown&&fit(shown)).observe(view)
    document.fonts?.addEventListener?.('loadingdone',()=>shown?.isConnected&&fit(shown))
    // Until somebody types, the page keeps changing its clothes.
    if(!calm){
     let seen=false;const eye=new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.4});eye.observe(frame)
     const turn=setInterval(()=>{if(!frame.isConnected||mine){clearInterval(turn);eye.disconnect();return}if(seen&&!document.hidden&&document.activeElement!==input)look()},3800)
    }
    changed()
   }
  }
  open(parts[0],true)
 })
})()
