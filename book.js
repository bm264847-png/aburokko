// A short booking request. It only writes the WhatsApp message or email; Ahmed confirms the time himself.
// One form, used twice: in the window behind every Book button, and standing open at the end of a page.
const book=(()=>{
 const B=TXT.book,tag={ar:'ar-u-nu-latn',tr:'tr-TR'}[document.documentElement.lang]||'en-GB'
 const days=Array.from({length:7},(_,i)=>{const d=new Date;d.setDate(d.getDate()+i+1);return d})
 const say=(d,o)=>d.toLocaleDateString(tag,o),forms=[]
 let sample=null // the website the visitor just made with their own name, if they made one
 function form(host,first){
  const n=forms.length,group=(name,label,list)=>'<fieldset class="'+name+'"><legend>'+label+'</legend><div class="picks">'+list.map(([value,text])=>'<label><input type="radio" name="'+name+n+'" value="'+value+'"'+(value===first?' checked':'')+'><span>'+text+'</span></label>').join('')+'</div></fieldset>'
  const el=document.createElement('form')
  el.innerHTML=group('what',B.what,Object.entries(B.things))+
   group('day',B.day,days.map((d,i)=>[i,'<b>'+say(d,{weekday:'short'})+'</b> '+say(d,{day:'numeric'})]).concat([['any',B.any]]))+
   group('part',B.part,Object.entries(B.parts))+
   '<figure class="letter"><figcaption>'+B.preview+'</figcaption><p dir="auto"></p></figure><a class="send" target="_blank" rel="noopener noreferrer">'+B.send+'</a><p class="small">'+B.small+' <a class="mail">'+B.mail+'</a></p>'
  host.append(el)
  const pick=name=>el.querySelector('.'+name+' input:checked')?.value,fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k])
  function write(){
   const what=pick('what')||'lesson',day=pick('day'),part=pick('part'),W=B.when
   const d=day&&day!=='any'?say(days[day],{weekday:'long',day:'numeric',month:'long'}):'',p=part?B.partsIn[part]:''
   const text=B.hello[what]+(what==='site'&&sample?' '+fill(B.site,sample):'')+' '+fill(d?p?W.both:W.day:p?W.part:day==='any'?W.any:W.none,{day:d,part:p})
   el.querySelector('.letter p').textContent=text
   el.querySelector('.send').href='https://wa.me/905389867594?text='+encodeURIComponent(text)
   el.querySelector('.mail').href='mailto:ahmedaburokko@gmail.com?subject='+encodeURIComponent(B.subject)+'&body='+encodeURIComponent(text)
  }
  el.onchange=write;el.onsubmit=e=>e.preventDefault();write()
  const it={write,want(v){const r=el.querySelector('.what input[value="'+v+'"]');if(r)r.checked=true}}
  forms.push(it);return it
 }
 const box=document.createElement('dialog');box.id='book';box.className='bk';box.setAttribute('aria-labelledby','bookTitle')
 box.innerHTML='<button class="close" type="button" aria-label="'+B.close+'">×</button><h2 id="bookTitle">'+B.title+'</h2>'
 document.body.append(box)
 const shown=form(box,'lesson')
 document.querySelectorAll('[data-form]').forEach(host=>form(host,host.dataset.form))
 box.querySelector('.close').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box)box.close()}
 function open(want,made){
  if(made)sample=made
  shown.want(want||'lesson');forms.forEach(f=>f.write());box.showModal();box.scrollTop=0
 }
 // Every button that says "book" leads here. Without this script the link still opens WhatsApp.
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-book]')
  if(b&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();open(b.dataset.book)}
 })
 return open
})()
