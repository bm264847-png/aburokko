// Add, remove or reorder project objects here. Omit reelSlot for new projects.
const projects = [
  {
    "name": "Turkey Trainings",
    "status": "Live website",
    "description": "Study in Türkiye, or learn to <strong>fly a plane</strong>? Students can explore their options, browse professional courses and find a route into pilot training. I used a rotating globe and flight-board details to connect those paths.",
    "image": "assets/0.webp",
    "phone": "assets/0-phone.webp",
    "url": "https://bm264847-png.github.io/",
    "reelSlot": 0
  },
  {
    "name": "L & B Auto Repair",
    "status": "Redesign concept",
    "description": "Ever walked into a garage <strong>without leaving your couch</strong>? Scroll, and you go from the street, through the door, to the car on the lift. It’s my redesign concept for a family-owned shop in Brooklyn. It isn’t their official site, and the film is AI-made.",
    "image": "assets/3.webp",
    "phone": "assets/3-phone.webp",
    "url": "https://bm264847-png.github.io/lb-auto-repair-preview/"
  },
  {
    "name": "Manhattan Espresso Cafe",
    "status": "Café concept",
    "description": "Can a website make you <strong>smell the coffee</strong>? A one-page concept for a Midtown espresso bar. The menu, café story and directions share a warm coffee palette and a single scroll. The product visuals are concepts.",
    "image": "assets/1.webp",
    "url": "",
    "reelSlot": 1
  },
  {
    "name": "Selim Sensei",
    "status": "In progress",
    "description": "<strong>Inner peace</strong>, or a roundhouse kick? Choose yoga by the water or martial arts in the dojo. I designed the split screen so your choice sets the pace of the scroll, from a quiet walk to a descent through a torchlit hall. Trainer content is still pending.",
    "image": "assets/2.webp",
    "url": "",
    "reelSlot": 2
  }
]
// The words shown on the site live in words-*.js, once per language.
projects.forEach((p,i)=>{const words=TXT.home.projects[i];if(words)[p.status,p.description]=words})
