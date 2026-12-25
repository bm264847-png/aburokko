// Every word the scripts show, in English. words-ar.js and words-tr.js hold the same list.
// Change a text here and it changes on the site. Keep the names on the left as they are.
const TXT={
 skip:'Skip intro ↗',
 copied:'Email copied ✓',
 book:{
  title:'<strong>Book a time</strong> with me',close:'Close',
  what:'What do you need?',day:'Which day?',part:'What time?',any:'Any day',
  things:{lesson:'English for me',child:'English for my child',work:'English for work',talk:'Speaking with confidence',site:'A website'},
  parts:{morning:'Morning',afternoon:'Afternoon',evening:'Evening'},
  preview:'Your message, ready to go',
  send:'Send it on WhatsApp',small:'WhatsApp opens with your message written. Press send, and I’ll answer to agree on the time.',mail:'Email me instead',
  subject:'Booking request',
  hello:{lesson:'Hi Ahmed! I’d like to book a first English lesson.',child:'Hi Ahmed! I’d like to book a first English lesson for my child.',work:'Hi Ahmed! I’d like to book business English lessons.',talk:'Hi Ahmed! I’d like to book confidence and speaking lessons.',site:'Hi Ahmed! I’d like to talk about a website.'},
  when:{both:'{day} {part} works for me.',day:'{day} works for me.',part:'Any day {part} works for me.',any:'Any day works for me.',none:'When are you free?'},
  partsIn:{morning:'in the morning',afternoon:'in the afternoon',evening:'in the evening'},
  site:'My name is {name} ({job}) and I liked the “{look}” look.'
 },
 kit:{
  tabs:{talk:'English',speak:'Speaking',site:'Your website'},
  book:'Book a lesson',next:'Next one',then:{talk:'Next: English',speak:'Next: speaking',site:'Next: your website'},again:'One more round',
  // ---- 1. English: which one would you say? s = the situation, o = the two answers, r = the right one, y / n = what I say back
  which:'Which one would you say?',first:'Go on. Nobody’s watching. Except me.',
  talk:[
   {s:'The meeting refuses to end. You lean over and whisper:',o:['I’m boring.','I’m bored.'],r:1,y:'Exactly. The meeting is boring. <strong>You’re just trapped in it.</strong>',n:'Careful. <strong>That’s a confession.</strong>'},
   {s:'You need the report, and you’d like to keep the colleague:',o:['Could you send me the report?','Give me the report.'],r:0,y:'Same report. <strong>And you’re still invited to lunch.</strong>',n:'Perfect grammar. <strong>Also how people stop inviting you to lunch.</strong>'},
   {s:'Someone asks: “How are you?”',o:['I’m fine, thank you, and you?','Good, you?'],r:1,y:'There it is. <strong>A human being.</strong>',n:'Correct, <strong>if you’re a textbook from 1987.</strong>'},
   {s:'A friend shows you a terrible haircut:',o:['It’s very bad.','It’s… interesting.'],r:1,y:'Fluent. <strong>“Interesting” is English for “run”.</strong>',n:'Honest. <strong>You now have one friend less.</strong>'},
   {s:'“How long have you lived here?”',o:['I’ve lived here since 2019.','I live here since 2019.'],r:0,y:'Yes. It started then, <strong>and you still haven’t escaped.</strong>',n:'So close. “Since” drags the past along: <strong>I’ve lived.</strong>'},
   {s:'Your boss begins: “With all due respect…” What comes next?',o:['Respect.','No respect at all.'],r:1,y:'You don’t need a teacher. <strong>You need a union.</strong>',n:'Sweet. <strong>Never change.</strong>'},
   {s:'“We must have lunch sometime!” So, when is lunch?',o:['Sometime soon.','Never.'],r:1,y:'Correct. <strong>That was goodbye.</strong>',n:'I admire your optimism. <strong>That was goodbye.</strong>'}
  ],
  score:['Zero. Honestly, <strong>that takes talent.</strong> Let’s use it.','One out of three. Good. <strong>Now we know where to start.</strong>','Two out of three. The third one is <strong>why I have a job.</strong>','Three out of three. <strong>So who told you your English was bad?</strong>'],
  // ---- 2. Speaking: tap what makes you sound small. 1 = burns, 0 = stays
  small:'Tap the words that make you sound small.',nervous:['This is how most of us ask for things.','Now say your price.','Last one. This one’s about you.'],
  keep:['Keep that one. It’s doing all the work.','Not that one. That one’s you.'],
  speak:[
   {t:[['Sorry,',1],['um,',1],['I just think',1],['maybe',1],['we should move the meeting,',0],['if that’s okay?',1]],done:'Same person. Same message. <strong>Now they listen.</strong>'},
   {t:[['So, um,',1],['my price is 500,',0],['but we can talk about it,',1],['sorry.',1]],done:'And then you stop talking. <strong>That’s the hard part.</strong>'},
   {t:[['I’m not sure, but',1],['I guess',1],['I can do this,',0],['probably.',1]],done:'Now say it out loud. <strong>I’ll wait.</strong>'}
  ],
  // ---- 3. Website: your name on five different sites
  type:'Type your name. Watch it become a website.',sentence:'My name is {name} and I’m {job}.',name:'your name',blank:'Your Name',
  another:'Another look',mine:'I want mine',stays:'Your name stays on this page until you press send.',
  start:'Type your name first. <strong>I’ll act surprised.</strong>',suits:'Look at that. <strong>Suits you.</strong>',
  frame:'A sample website for {name}',nav:['Work','About','Contact'],today:'Here today',
  looks:[['Midnight','This one arrives late <strong>and nobody minds.</strong>'],['Poster','This one <strong>doesn’t need a microphone.</strong>'],['Paper','This one smells like <strong>good coffee.</strong>'],['Statesman','This one reads the whole contract. <strong>Yes, all of it.</strong>'],['Signal','This one answers your email <strong>before you send it.</strong>']],
  // what they do: in the sentence, on the site, one line about them, the button
  jobs:[['a doctor','Doctor','You’ll feel heard before you feel better.','Book a visit'],['a lawyer','Lawyer','Calm in rooms where nobody else is.','Talk to me'],['a consultant','Consultant','I ask the question everyone’s avoiding.','Let’s talk'],['an architect','Architect','Space, light, and nothing you’d remove.','See the work'],['a photographer','Photographer','You had to be there. I was.','See the photos'],['a chef','Chef','Come hungry. Leave quiet.','Book a table'],['a teacher','Teacher','The lesson you’ll still quote in ten years.','Join a class'],['something else','Hello','You’ll remember the name.','Say hello']],
  all:'A lesson, a pep talk and a website. <strong>In two minutes.</strong> Imagine what we’d do with a real hour.'
 },
 home:{
  touch:'Touch the glass',hold:'Hold on…',missed:'So close. Hold longer.',
  sites:'Featured websites',live:'Visit live site ↗',liveLabel:'{name}, visit live site (opens in a new tab)',seeLabel:'{name}, {status}, see details',
  details:'Details',detailsLabel:'Details about {name}',tap:', tap it to visit',click:', click it to visit',
  swipe:'Swipe to spin',drag:'Drag to spin',tapVisit:'Tap to visit',clickVisit:'Click to visit',inside:'You’re in.',turn:'Your turn.',
  shot:'{name} home page',visit:'Visit site ↗',clickCard:' · Click to visit',
  projects:[
   ['Live website','Study in Türkiye, or learn to <strong>fly a plane</strong>? Students can explore their options, browse professional courses and find a route into pilot training. I used a rotating globe and flight-board details to connect those paths.'],
   ['Redesign concept','Ever walked into a garage <strong>without leaving your couch</strong>? Scroll, and you go from the street, through the door, to the car on the lift. It’s my redesign concept for a family-owned shop in Brooklyn. It isn’t their official site, and the film is AI-made.'],
   ['Café concept','Can a website make you <strong>smell the coffee</strong>? A one-page concept for a Midtown espresso bar. The menu, café story and directions share a warm coffee palette and a single scroll. The product visuals are concepts.'],
   ['In progress','<strong>Inner peace</strong>, or a roundhouse kick? Choose yoga by the water or martial arts in the dojo. I designed the split screen so your choice sets the pace of the scroll, from a quiet walk to a descent through a torchlit hall. Trainer content is still pending.']
  ]
 },
 about:{
  play:'▶ Sit back, I’ll scroll for you',pause:'Ⅱ Pause',
  profiles:[
   ['Web designer','What should people <strong>do before they leave</strong> your website? Call, book, buy? I design the page around <strong>that</strong>. Then we can talk about making the logo bigger.'],
   ['Software team manager','Is your team <strong>stuck on a decision</strong>, or just on its ninth meeting about it? I manage the software team at Istanbul Consulting Group (ICG) and study software engineering. I can help you <strong>weigh the options</strong> and <strong>plan the next build</strong>.'],
   ['English teacher','Which <strong>conversation</strong> are you avoiding right now? Bring that one. English gives you the words, and I teach you to <strong>use them</strong>. Almost a decade of it, from five-year-olds to businessmen.'],
   ['Photographer','What does your <strong>profile picture</strong> say about you? People often see it <strong>before they read a word</strong>. If yours is cropped from a wedding, we should talk.']
  ],
  skills:[
   ['Web design','Page structure','Visual design','Interaction design','Development'],
   ['Technology','Software engineering','Team management','AI workflows','AI training'],
   ['Coaching','English conversation','Business English','Speaking with confidence','Sales conversations'],
   ['Photography','Portraits','Light','Composition','Visual storytelling']
  ]
 },
 play:{
  hold:'Hold on to something.',
  // The fall into the black hole
  fall:['Don’t blink.','You blinked.','Hold still.','Now relax your jaw.','You just did it. <strong>Didn’t you?</strong>','Follow the ring.','Smaller.','Smaller.','Wake up.','Say the <strong>color.</strong><br>Not the word.','Red','Blue','Yellow','Green','You read the word.<br><strong>Everyone does.</strong>','And when did the text<br><strong>turn orange?</strong>','Deeper.','The only thing in your way?<br><strong>Glass.</strong>','Put your hand on it.','You didn’t look away.<br><strong>Neither will they.</strong>'],
  // Poking the small figure
  dont:'<strong>Don’t poke me.</strong>',
  pokes:['I study software engineering so strangers can poke me.','I’m not ignoring you. I’m loading.','I set boundaries. You clicked through them.','Again and I’ll open a pop-up. With a newsletter.','Five pokes, zero emails. <a href="#play">At least play my game →</a>'],
  // Feeding the black hole
  feed:'Feed the black hole: ',six:'Six down. <a href="#play">Now try building one →</a>',
  junk:[['Cookie banner','Nobody ever read it. <strong>Not even the lawyer.</strong>'],['Pop-up','It asked for your email <strong>before your name.</strong>'],['Autoplay music','<strong>2007 called.</strong> The hole hung up.'],['Lorem ipsum','It was live for <strong>three years.</strong>'],['Stock handshake','Those two men <strong>have never met.</strong>'],['Comic Sans','Last seen <strong>on a gravestone.</strong>'],['Slow loading','Your client had <strong>grandkids</strong> by the time it opened.'],['Chatbot','“I didn’t get that.” <strong>It gets it now.</strong>'],['12 fonts','<strong>Ransom notes</strong> have more discipline.'],['Bigger logo','The client cried. <strong>The hole didn’t.</strong>'],['CAPTCHA','It couldn’t prove <strong>it wasn’t a snack.</strong>'],['Error 404','It’s not lost anymore. <strong>It’s just gone.</strong>']],
  // Stacking a homepage
  names:['Footer','Contact form','Reviews','Gallery','Prices','About us','Big promise','Menu','Bigger logo','Newsletter','Cookie banner','Dark mode','Even bigger logo','Live chat','Pop-up (sorry)','Confetti','FAQ nobody reads','Secret page','Logo, but huge','Easter egg'],
  lines:{2:'Two sections. <strong>Some agencies would invoice now.</strong>',4:'Client: “Make the <strong>logo bigger</strong>.” It’s the only thing on the page.',7:'Client: “My nephew could do this.” <strong>So where is he?</strong>',10:'Ten. <strong>Fine. I was wrong.</strong> Don’t screenshot this.',14:'final_v2_REAL_final. <strong>We both know it isn’t.</strong>',19:'Your boss thinks you’re in a meeting. <strong>So does mine.</strong>',25:'You’ve now outlasted <strong>all my gym memberships</strong>.',35:'Go home. <strong>They’ve changed the locks.</strong>'},
  cheers:['Pixel perfect.','Disgustingly good.','Your mother was wrong about you.','My designer is crying. I’m the designer.','Do you have friends?'],
  best:['Your best: {n}. Ouch.','Your best: {n}. Lucky.'],drop:'Drop the section',over:'Play again',aim:'Tap to <strong>drop</strong>. Line it up.',
  sections:'{n} sections',one:'1 section',record:'New best! ',
  ends:['That lasted as long as my New Year’s resolutions.','“It worked on my computer.” Beautiful last words.','So close to 10. We’ll put that on the gravestone.','You got your 10. I was wrong. Tell no one.','It died doing what it loved: almost working.','Incredible. Nobody will believe you. Nobody asked, either.'],
  real:'So who’s building your real one? <strong>Not you, obviously.</strong>',boss:'I’m <strong>management</strong>. I point at things until they break.',
  // The story of the logo
  replies:['Yes.','It hasn’t blinked at you yet. I’d take that as a good sign.','He never called back, so I can’t ask him.','You’re the first person to ask twice.','Lower your voice.'],askAgain:'Ask again'
 }
}
