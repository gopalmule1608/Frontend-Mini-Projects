const quotes = [
  "I stopped explaining myself and started focusing on what actually matters.",
  "Silence, discipline, and consistency changed my life more than words ever did.",
  "I’m not trying to impress anyone; I’m trying to improve myself.",
  "Calm mind, clear goals, and quiet progress—that’s the plan.",
  "I choose peace over drama and growth over comfort.",
  "Success didn’t come fast; it came when I stayed patient and consistent.",
  "I don’t rush the process—I trust it.",
  "Not loud, not flashy—just focused and determined.",
  "I learned that real power is staying calm under pressure.",
  "I’m building a future that doesn’t need validation.",
  "Less noise, more clarity, better decisions.",
  "I stay quiet while my work speaks for me.",
  "Growth begins when excuses end.",
  "I don’t compete with people; I compete with yesterday.",
  "Peace of mind is the real success.",
  "I choose progress even when it’s uncomfortable.",
  "Consistency is my secret weapon.",
  "I’m focused on becoming, not proving.",
  "Patience today creates power tomorrow.",
  "I walk my own path, at my own pace."
];


let Btn = document.querySelector('button');
let h3 = document.querySelector('h3');

Btn.addEventListener('click',()=>{
    quotes.map((item)=>{
      let random =  Math.floor(Math.random() * quotes.length)
        h3.textContent = quotes[random]
    })
})
