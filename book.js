// A short booking request. It only writes the WhatsApp message or email; Ahmed confirms the time himself.
const book=(()=>{
 const box=document.createElement('dialog');box.id='book';box.setAttribute('aria-labelledby','bookTitle')
 const days=Array.from({length:7},(_,i)=>{const d=new Date;d.setDate(d.getDate()+i+1);return d})
 const long=d=>d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})
 const group=(name,label,list)=>'<fieldset class="'+name+'"><legend>'+label+'</legend><div class="chips">'+list.map(([value,text],i)=>'<label><input type="radio" name="'+name+'" value="'+value+'"'+(name==='what'&&!i?' checked':'')+'><span>'+text+'</span></label>').join('')+'</div></fieldset>'
 box.innerHTML='<button class="close" type="button" aria-label="Close">×</button><form><h2 id="bookTitle"><strong>Book a time</strong> with me</h2>'+
  group('what','What do you need help with?',[['my website','My website'],['English lessons','My English'],['coaching for a sales call','A sales call'],['coaching for a presentation','A presentation']])+
  group('day','Which day?',days.map(d=>[long(d),d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric'})]).concat([['any','Any day']]))+
  group('part','What time?',[['in the morning','Morning'],['in the afternoon','Afternoon'],['in the evening','Evening']])+
  '<a class="send" target="_blank" rel="noopener noreferrer">Send it on WhatsApp</a><p class="small">I’ll reply to confirm the time. <a class="mail">Email me instead</a></p></form>'
 document.body.append(box)
 const form=box.querySelector('form'),send=box.querySelector('.send'),mail=box.querySelector('.mail')
 function write(){
  const pick=n=>form.querySelector('[name='+n+']:checked')?.value,day=pick('day'),part=pick('part')
  const when=day==='any'?' Any day works for me'+(part?', '+part:'')+'.':day?' '+day+(part?', '+part:'')+', works for me.':part?' Any day '+part+' works for me.':' When are you free?'
  const text='Hi Ahmed! I’d like to book '+(pick('what')==='my website'?'a call about my website':pick('what'))+'.'+when
  send.href='https://wa.me/905389867594?text='+encodeURIComponent(text)
  mail.href='mailto:ahmedaburokko@gmail.com?subject='+encodeURIComponent('Booking request')+'&body='+encodeURIComponent(text)
 }
 form.onchange=write;form.onsubmit=e=>e.preventDefault()
 box.querySelector('.close').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box)box.close()}
 return function(){
  write();box.showModal();box.scrollTop=0
 }
})()
