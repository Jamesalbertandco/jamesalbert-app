// Private Students – homework for one-on-one students (Homework tab › Private Students).
//
// Each student has a personal code. Only a fingerprint of the code is kept here (codeHash = SHA-256 of
// "PV:" + code in lower case with spaces and dashes removed), so the code itself is never written in this public file.
// Once a student enters their code, the app remembers it on that phone and shows only their page.
//
// TO ADD HOMEWORK: put the PDF in homework/private/<student folder>/ and add ONE line to "items" below:
//   { student: "sara", teacher: "Teacher Eleonora", date: "2026-12-14", title: "…", file: "…pdf" },
// Optional extras on a line: note (text), video (.mp4 path), poster (.jpg shown before the video plays), videoSoon: true (shows "video coming soon"),
// deck (name of a flashcard deck below), videos ([{t, src, poster}] for several videos), image (picture at the top), audio (.mp3 path), due (text). Text can be plain English, or { en: "…", it: "…" } for both languages.
// Newest items show first automatically. When a new line appears, that student gets a notification.
// (January 2027: teachers' drop folder will add lines here automatically, in this same format.)

window.PRIVATE = {
  // Teacher master codes: one code opens EVERY private student's page (for James and chosen teachers).
  // One line per person, so a single teacher's access can be removed without changing the others.
  teachers: {
    james: "b5582bf7b52bb5372f2010e320707246e219dbe47b2f38edff4dbb80e1f35ce5",
    arianna: "50d3161ffa0d14af91eb50f12fda00f611c9ff8f06b8d31ee622a0b71d81961d",
    eleonora: "74f9a6ac52dfa589f1b835384a946c6c83de03b1f181d8ff78e4c07cc54bbe41",
    diana: "af55378e2210fec34201ff5a042448697b18ea878404b89aa2959a7cce4385cc",
    barbara: "ca1c9ae32ddc2e857c78091e62927bce48737d38b35f18ed3770dde7d938267c"
  },
  students: {
    sara: {
      first: "Sara",
      course: { en: "Private One-on-One", it: "Lezioni individuali" },
      teacher: "Teacher Eleonora",
      codeHash: "d73a75ef4fc48ec2fbc0b2355e24ba52d0f3d3ce9cde561b5fd6f337ab7a0545"
    },
    ines: {
      first: "Ines",
      course: { en: "B2 First Preparation", it: "Preparazione B2 First" },
      teacher: "Teacher James",
      codeHash: "811b5c95bfb250319a0786b3452da6532eb72f29d9e778cec42574f07d40e68a"
    },
    alide: {
      first: "Alide",
      course: { en: "Online One-on-One", it: "Lezioni individuali online" },
      teacher: "Teacher James",
      codeHash: "2db7c2274b2dc4609246788f3b191d5423527ddfa9abf5828f7ffd5c984504e2"
    },
    michele: {
      first: "Michele",
      course: { en: "Private One-on-One", it: "Lezioni individuali" },
      teacher: "Teacher James",
      codeHash: "1c3c3b8a3a72a129496f853a8137649a035a9bc4de49c999de2fbbc34453c5dd"
    }
  },

  // Flashcard decks for private students (opened from an item with deck: "<name>"). Same format as the hub decks.
  decks: {
    // Same cards as the Adults hub "Around the City" deck (shared pictures and audio).
    city: [
     {
      "w": "Traffic lights",
      "i": "images/city/city-traffic-lights.jpg",
      "a": "audio/city/city-traffic-lights.mp3"
     },
     {
      "w": "Zebra crossing",
      "i": "images/city/city-zebra-crossing.jpg",
      "a": "audio/city/city-zebra-crossing.mp3"
     },
     {
      "w": "Bus stop",
      "i": "images/city/city-bus-stop.jpg",
      "a": "audio/city/city-bus-stop.mp3"
     },
     {
      "w": "Bus",
      "i": "images/city/city-bus.jpg",
      "a": "audio/city/city-bus.mp3"
     },
     {
      "w": "Bicycle",
      "i": "images/city/city-bicycle.jpg",
      "a": "audio/city/city-bicycle.mp3"
     },
     {
      "w": "Car",
      "i": "images/city/city-car.jpg",
      "a": "audio/city/city-car.mp3"
     },
     {
      "w": "Bench",
      "i": "images/city/city-bench.jpg",
      "a": "audio/city/city-bench.mp3"
     },
     {
      "w": "Tree",
      "i": "images/city/city-tree.jpg",
      "a": "audio/city/city-tree.mp3"
     },
     {
      "w": "Litter bin",
      "i": "images/city/city-litter-bin.jpg",
      "a": "audio/city/city-litter-bin.mp3"
     },
     {
      "w": "Postbox",
      "i": "images/city/city-postbox.jpg",
      "a": "audio/city/city-postbox.mp3"
     },
     {
      "w": "Street lamp",
      "i": "images/city/city-street-lamp.jpg",
      "a": "audio/city/city-street-lamp.mp3"
     },
     {
      "w": "Fountain",
      "i": "images/city/city-fountain.jpg",
      "a": "audio/city/city-fountain.mp3"
     }
    ],
    // Same cards as the Adults hub "At the Airport" deck (shared pictures and audio).
    airport: [
     {
      "w": "Passport",
      "i": "images/airport/airport-passport.jpg",
      "a": "audio/airport/airport-passport.mp3"
     },
     {
      "w": "Boarding pass",
      "i": "images/airport/airport-boarding-pass.jpg",
      "a": "audio/airport/airport-boarding-pass.mp3"
     },
     {
      "w": "Suitcase",
      "i": "images/airport/airport-suitcase.jpg",
      "a": "audio/airport/airport-suitcase.mp3"
     },
     {
      "w": "Luggage trolley",
      "i": "images/airport/airport-luggage-trolley.jpg",
      "a": "audio/airport/airport-luggage-trolley.mp3"
     },
     {
      "w": "Check-in desk",
      "i": "images/airport/airport-check-in-desk.jpg",
      "a": "audio/airport/airport-check-in-desk.mp3"
     },
     {
      "w": "Departures board",
      "i": "images/airport/airport-departures-board.jpg",
      "a": "audio/airport/airport-departures-board.mp3"
     },
     {
      "w": "Metal detector",
      "i": "images/airport/airport-metal-detector.jpg",
      "a": "audio/airport/airport-metal-detector.mp3"
     },
     {
      "w": "Baggage scanner",
      "i": "images/airport/airport-baggage-scanner.jpg",
      "a": "audio/airport/airport-baggage-scanner.mp3"
     },
     {
      "w": "Seats",
      "i": "images/airport/airport-seats.jpg",
      "a": "audio/airport/airport-seats.mp3"
     },
     {
      "w": "Aeroplane",
      "i": "images/airport/airport-aeroplane.jpg",
      "a": "audio/airport/airport-aeroplane.mp3"
     },
     {
      "w": "Control tower",
      "i": "images/airport/airport-control-tower.jpg",
      "a": "audio/airport/airport-control-tower.mp3"
     },
     {
      "w": "Baggage carousel",
      "i": "images/airport/airport-baggage-carousel.jpg",
      "a": "audio/airport/airport-baggage-carousel.mp3"
     }
    ],
    fashion: [
     {
      "w": "Tailored blazer",
      "i": "images/private/fashion/fashion-tailored-blazer.jpg",
      "a": "audio/private/fashion/fashion-tailored-blazer.mp3"
     },
     {
      "w": "Bow-neck blouse",
      "i": "images/private/fashion/fashion-bow-neck-blouse.jpg",
      "a": "audio/private/fashion/fashion-bow-neck-blouse.mp3"
     },
     {
      "w": "Cable-knit cardigan",
      "i": "images/private/fashion/fashion-cable-knit-cardigan.jpg",
      "a": "audio/private/fashion/fashion-cable-knit-cardigan.mp3"
     },
     {
      "w": "Button-up shirt",
      "i": "images/private/fashion/fashion-button-up-shirt.jpg",
      "a": "audio/private/fashion/fashion-button-up-shirt.mp3"
     },
     {
      "w": "Roll-neck jumper",
      "i": "images/private/fashion/fashion-roll-neck-jumper.jpg",
      "a": "audio/private/fashion/fashion-roll-neck-jumper.mp3"
     },
     {
      "w": "Crew-neck T-shirt",
      "i": "images/private/fashion/fashion-crew-neck-t-shirt.jpg",
      "a": "audio/private/fashion/fashion-crew-neck-t-shirt.mp3"
     },
     {
      "w": "Wide-leg trousers",
      "i": "images/private/fashion/fashion-wide-leg-trousers.jpg",
      "a": "audio/private/fashion/fashion-wide-leg-trousers.mp3"
     },
     {
      "w": "Pleated skirt",
      "i": "images/private/fashion/fashion-pleated-skirt.jpg",
      "a": "audio/private/fashion/fashion-pleated-skirt.mp3"
     },
     {
      "w": "Straight-leg jeans",
      "i": "images/private/fashion/fashion-straight-leg-jeans.jpg",
      "a": "audio/private/fashion/fashion-straight-leg-jeans.mp3"
     },
     {
      "w": "Wrap dress",
      "i": "images/private/fashion/fashion-wrap-dress.jpg",
      "a": "audio/private/fashion/fashion-wrap-dress.mp3"
     },
     {
      "w": "Trench coat",
      "i": "images/private/fashion/fashion-trench-coat.jpg",
      "a": "audio/private/fashion/fashion-trench-coat.mp3"
     },
     {
      "w": "Leather biker jacket",
      "i": "images/private/fashion/fashion-leather-biker-jacket.jpg",
      "a": "audio/private/fashion/fashion-leather-biker-jacket.mp3"
     }
    ]
  },

  items: [
    { student: "michele", teacher: "Teacher James", date: "2026-12-29",
      title: { en: "Reading Large Numbers in English", it: "Leggere i numeri grandi in inglese" },
      note:  { en: "Read each number aloud in English. Page 1 shows you how. Then practise the numbers on page 2, slowly at first, then with confidence.",
               it: "Leggi ogni numero ad alta voce in inglese. La pagina 1 ti mostra come fare. Poi esercitati con i numeri di pagina 2, prima lentamente e poi con sicurezza." },
      due:   { en: "Due: Saturday 9 January", it: "Da consegnare: sabato 9 gennaio" },
      image: "/homework/private/9043a803/2026-12-29-reading-large-numbers-cover.jpg",
      file:  "/homework/private/9043a803/2026-12-29-reading-large-numbers.pdf" },

    { student: "alide", teacher: "Teacher James", date: "2026-12-16",
      title: { en: "Around the City – Vocabulary Flashcards", it: "In città – Flashcard di vocabolario" },
      note:  { en: "Travel vocabulary: practise the 12 flashcards. Look at each picture, say the word out loud, then listen and check.",
               it: "Vocabolario di viaggio: esercitati con le 12 flashcard. Guarda ogni immagine, di' la parola ad alta voce, poi ascolta e controlla." },
      image: "/images/city/city-cover.jpg",
      deck: "city" },

    { student: "alide", teacher: "Teacher James", date: "2026-12-16",
      title: { en: "At the Airport – Vocabulary Flashcards", it: "All'aeroporto – Flashcard di vocabolario" },
      note:  { en: "Travel vocabulary: practise the 12 flashcards. Look at each picture, say the word out loud, then listen and check.",
               it: "Vocabolario di viaggio: esercitati con le 12 flashcard. Guarda ogni immagine, di' la parola ad alta voce, poi ascolta e controlla." },
      image: "/images/airport/airport-cover.jpg",
      deck: "airport" },

    { student: "alide", teacher: "Teacher James", date: "2026-12-16",
      title: { en: "Fashion and Clothing – Vocabulary Flashcards", it: "Moda e abbigliamento – Flashcard di vocabolario" },
      note:  { en: "Practise the 12 flashcards: look at each garment, say its name out loud, then listen and check. Then open the worksheet and write the name of each garment below its picture.",
               it: "Esercitati con le 12 flashcard: guarda ogni capo, di' il nome ad alta voce, poi ascolta e controlla. Poi apri la scheda e scrivi il nome di ogni capo sotto l'immagine." },
      due:   { en: "Due: Saturday 19 December", it: "Da consegnare: sabato 19 dicembre" },
      image: "/homework/private/28ac44c7/2026-12-16-fashion-cover-v2.jpg",
      deck: "fashion",
      file: "/homework/private/28ac44c7/2026-12-16-fashion-and-clothing.pdf" },

    { student: "ines", teacher: "Teacher James", date: "2026-12-08",
      title: { en: "B2 First Writing – Mini Essay Practice", it: "B2 First Writing – Mini Essay Practice" },
      note:  { en: "Part 1: watch the four videos in order. Part 2: open the worksheet, choose ONE topic and practise writing a mini essay of 50–80 words using the phrase bank. In class you will write it on your own and we will mark it together.",
               it: "Parte 1: guarda i quattro video in ordine. Parte 2: apri la scheda, scegli UN argomento ed esercitati a scrivere un mini essay di 50–80 parole usando le frasi utili. In classe lo scriverai da sola e lo correggeremo insieme." },
      due:   { en: "Due for class: Monday 15 December", it: "Per la lezione di lunedì 15 dicembre" },
      image: "/homework/TG/2026-12-08-b2-mini-essay.jpg",
      videos: [
        { t: { en: "1. The B2 First Essay", it: "1. Il B2 First Essay" }, src: "/homework/TG/2026-12-08-b2-1-essay.mp4", poster: "/homework/TG/2026-12-08-b2-1-essay-poster.jpg" },
        { t: { en: "2. The Introduction", it: "2. L'introduzione" }, src: "/homework/TG/2026-12-08-b2-2-intro.mp4", poster: "/homework/TG/2026-12-08-b2-2-intro-poster.jpg" },
        { t: { en: "3. The Body Paragraph", it: "3. Il paragrafo centrale" }, src: "/homework/TG/2026-12-08-b2-3-body.mp4", poster: "/homework/TG/2026-12-08-b2-3-body-poster.jpg" },
        { t: { en: "4. The Conclusion", it: "4. La conclusione" }, src: "/homework/TG/2026-12-08-b2-4-conclusion.mp4", poster: "/homework/TG/2026-12-08-b2-4-conclusion-poster.jpg" }
      ],
      file:  "/homework/TG/2026-12-08-b2-mini-essay-practice.pdf" },

    { student: "sara", teacher: "Teacher Eleonora", date: "2026-12-14",
      title: { en: "Countable and Uncountable Nouns", it: "Nomi numerabili e non numerabili" },
      note:  { en: "Exercise 1: sort the words into the right column. Exercise 2: translate the sentences, then write them in the negative.",
               it: "Esercizio 1: metti ogni parola nella colonna giusta. Esercizio 2: traduci le frasi, poi scrivile in forma negativa." },
      file:  "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable.pdf",
      video: "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable.mp4",
      poster: "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable-poster.jpg" }
  ]
};
