// Private Students – homework for one-on-one students (Homework tab › Private Students).
//
// Each student has a personal code. Only a fingerprint of the code is kept here (codeHash = SHA-256 of
// "PV:" + code in lower case with spaces and dashes removed), so the code itself is never written in this public file.
// Once a student enters their code, the app remembers it on that phone and shows only their page.
//
// TO ADD HOMEWORK: put the PDF in homework/private/<student folder>/ and add ONE line to "items" below:
//   { student: "sara", teacher: "Teacher Eleonora", date: "2026-12-14", title: "…", file: "…pdf" },
// Optional extras on a line: note (text), video (.mp4 path), poster (.jpg shown before the video plays), videoSoon: true (shows "video coming soon"),
// videos ([{t, src, poster}] for several videos), image (picture at the top), audio (.mp3 path), due (text). Text can be plain English, or { en: "…", it: "…" } for both languages.
// Newest items show first automatically. When a new line appears, that student gets a notification.
// (January 2027: teachers' drop folder will add lines here automatically, in this same format.)

window.PRIVATE = {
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
    }
  },

  items: [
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
