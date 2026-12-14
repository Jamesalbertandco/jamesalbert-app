// Private Students – homework for one-on-one students (Homework tab › Private Students).
//
// Each student has a personal code. Only a fingerprint of the code is kept here (codeHash = SHA-256 of
// "PV:" + code in lower case with spaces and dashes removed), so the code itself is never written in this public file.
// Once a student enters their code, the app remembers it on that phone and shows only their page.
//
// TO ADD HOMEWORK: put the PDF in homework/private/<student folder>/ and add ONE line to "items" below:
//   { student: "sara", teacher: "Teacher Eleonora", date: "2026-12-14", title: "…", file: "…pdf" },
// Optional extras on a line: note (text), video (.mp4 path), poster (.jpg shown before the video plays), videoSoon: true (shows "video coming soon"),
// audio (.mp3 path), due (text). Text can be plain English, or { en: "…", it: "…" } for both languages.
// Newest items show first automatically. When a new line appears, that student gets a notification.
// (January 2027: teachers' drop folder will add lines here automatically, in this same format.)

window.PRIVATE = {
  students: {
    sara: {
      first: "Sara",
      course: { en: "Private One-on-One", it: "Lezioni individuali" },
      teacher: "Teacher Eleonora",
      codeHash: "d73a75ef4fc48ec2fbc0b2355e24ba52d0f3d3ce9cde561b5fd6f337ab7a0545"
    }
  },

  items: [
    { student: "sara", teacher: "Teacher Eleonora", date: "2026-12-14",
      title: { en: "Countable and Uncountable Nouns", it: "Nomi numerabili e non numerabili" },
      note:  { en: "Exercise 1: sort the words into the right column. Exercise 2: translate the sentences, then write them in the negative.",
               it: "Esercizio 1: metti ogni parola nella colonna giusta. Esercizio 2: traduci le frasi, poi scrivile in forma negativa." },
      file:  "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable.pdf",
      video: "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable.mp4",
      poster: "/homework/private/0ab5d3d1/2026-12-14-countable-uncountable-poster.jpg" }
  ]
};
