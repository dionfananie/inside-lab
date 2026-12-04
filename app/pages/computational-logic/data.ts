import type { LogicSession } from "./types";

export const logicSessions: LogicSession[] = [
  {
    session: 1,
    topic: "Pengantar logika formal: sintaks, semantik, dan inference rules",
    target: "Memahami logika formal, sintaks, semantik, dan peran aturan dalam keputusan AI.",
    activity: "AI Decision Challenge: periksa keputusan sistem AI, identifikasi aturan logisnya, dan debat validitasnya.",
    status: "ready",
    href: "/computational-logic/session/1",
  },
  {
    session: 2,
    topic: "Logika proposisional dan simbol logika",
    target: "Memahami proposisi, logical connectives, dan mengubah kalimat menjadi formula simbolik.",
    activity: "Truth Table Race: buat tabel kebenaran untuk skenario login atau akses fitur, lalu verifikasi hasil kelompok lain.",
    status: "ready",
    href: "/computational-logic/session/2",
    tool: { label: "Buka Logic Lab", href: "/computational-logic/proportional-logic" },
  },
  {
    session: 3,
    topic: "Truth table, evaluasi logika, dan well-formed formula",
    target: "Mengevaluasi formula melalui seluruh kombinasi nilai kebenaran dan mengklasifikasikan formula.",
    activity: "Logic Transformation Puzzle: ubah ekspresi ke bentuk normal dan periksa kesetaraan hasil kelompok lain.",
    status: "ready",
    href: "/computational-logic/session/3",
    tool: { label: "Buka SAT Solver", href: "/computational-logic/sat-solver" },
  },
  {
    session: 4,
    topic: "Ekuivalensi logis, konsekuensi logis, dan validitas",
    target: "Membuktikan kesetaraan formula dan menentukan validitas argumen.",
    activity: "Valid or Invalid?: adili argumen, tentukan validitasnya, dan bela keputusan dengan aturan inferensi.",
    status: "ready",
    href: "/computational-logic/session/4",
    tool: { label: "Buka Logic Lab", href: "/computational-logic/proportional-logic" },
  },
  {
    session: 5,
    topic: "Logical consequence dan inference rules",
    target: "Menarik kesimpulan dari fakta dan aturan menggunakan inference rules.",
    activity: "Circuit Optimization Challenge: sederhanakan aturan akses atau rangkaian digital dan bandingkan solusi.",
    status: "ready",
    href: "/computational-logic/session/5",
  },
  {
    session: 6,
    topic: "Predicate logic dan first-order logic",
    target: "Merepresentasikan objek, properti, hubungan, dan quantifier dalam first-order logic.",
    activity: "Translate the World: ubah pernyataan sehari-hari menjadi logika predikat dan uji dengan counterexample.",
    status: "ready",
    href: "/computational-logic/session/6",
  },
  {
    session: 7,
    topic: "Formal proof dan Natural Deduction",
    target: "Membuktikan kesimpulan dari premis menggunakan aturan introduction, elimination, dan subproof.",
    activity: "Proof Construction Challenge: susun pembuktian formal untuk studi kasus peminjaman buku dan periksa justifikasi setiap langkah.",
    status: "ready",
    href: "/computational-logic/session/7",
    tool: { label: "Latihan Sesi 1–7", href: "/computational-logic/quest-1" },
  },
  {
    session: 8,
    topic: "Ujian Tengah Semester (UTS)",
    target: "Menunjukkan pemahaman materi Sesi 1 sampai Sesi 7.",
    activity: "UTS Time: berdoa sebelum mengerjakan, tenangkan pikiran, dan kerjakan dengan jujur.",
    status: "ready",
    href: "/computational-logic/session/8",
  },
  {
    session: 9,
    topic: "Resolution dan Unification",
    target: "Menerapkan resolution dan unification sebagai mekanisme penalaran otomatis dalam AI.",
    activity: "Logic Puzzle: ubah fakta dan aturan menjadi klausa, buktikan kesimpulan dengan resolution refutation, lalu tentukan MGU.",
    status: "ready",
    href: "/computational-logic/session/9",
    tool: { label: "Buka SAT Solver", href: "/computational-logic/sat-solver" },
  },
  {
    session: 10,
    topic: "Representasi pengetahuan berbasis logika",
    target: "Merepresentasikan pengetahuan sebuah domain ke dalam fakta, predikat, relasi, dan aturan logika.",
    activity: "Build Your Own Knowledge Base: pilih domain perpustakaan, universitas, atau toko online, lalu ubah deskripsi kasus menjadi facts, predicates, dan rules.",
    status: "ready",
    href: "/computational-logic/session/10",
  },
];

export function findLogicSession(sessionId: string | undefined) {
  const session = Number(sessionId);
  return logicSessions.find((item) => item.session === session);
}

export const logicPrinciples = [
  ["Formal", "Aturan ditulis dengan simbol dan grammar yang dapat diperiksa."],
  ["Sintaks", "Menentukan apakah sebuah ekspresi memiliki bentuk yang sah."],
  ["Semantik", "Menentukan makna dan nilai kebenaran sebuah ekspresi."],
  ["Validitas", "Memeriksa apakah kesimpulan benar-benar mengikuti premis."],
] as const;

export const sessionLessons: Record<number, {
  question: string;
  concepts: string[];
  example: string;
  takeaway: string;
  practice?: { label: string; formula: string; verdict: string }[];
}> = {
  2: {
    question: "Kapan sebuah proposisi atau kombinasi proposisi bernilai benar?",
    concepts: ["Proposisi", "Nilai kebenaran", "¬, ∧, ∨, →, ↔", "Tabel kebenaran"],
    example: "(login ∧ memiliki_izin) → akses_diberikan",
    takeaway: "Tabel kebenaran membantu memeriksa semua kemungkinan, bukan hanya contoh yang kebetulan terlihat benar.",
  },
  3: {
    question: "Bagaimana ekspresi dapat ditulis ulang tanpa mengubah maknanya?",
    concepts: ["Ekivalensi logis", "CNF", "DNF", "Klausa dan literal"],
    example: "(p → q) ≡ (¬p ∨ q)",
    takeaway: "Bentuk normal membuat formula lebih mudah diproses oleh algoritma dan solver.",
  },
  4: {
    question: "Apakah kesimpulan benar-benar mengikuti premis?",
    concepts: ["Premis dan kesimpulan", "Modus ponens", "Kontrapositif", "Counterexample"],
    example: "p → q, p ⊢ q",
    takeaway: "Argumen valid bukan berarti premisnya selalu benar; validitas hanya memeriksa hubungan premis dan kesimpulan.",
    practice: [
      { label: "Valid", formula: "p → q, p ⊢ q", verdict: "Modus ponens: kesimpulan mengikuti premis." },
      { label: "Invalid", formula: "p → q, q ⊢ p", verdict: "Affirming the consequent: q benar tidak menjamin p benar." },
    ],
  },
  5: {
    question: "Bagaimana aturan Boolean dibuat lebih sederhana?",
    concepts: ["Identitas Boolean", "Absorpsi", "De Morgan", "Optimasi aturan"],
    example: "(p ∧ q) ∨ (p ∧ ¬q) ≡ p",
    takeaway: "Penyederhanaan dapat mengurangi kompleksitas aturan tanpa mengubah perilakunya.",
  },
  6: {
    question: "Bagaimana kita menyatakan objek, sifat, dan hubungan di dunia nyata?",
    concepts: ["Predikat", "Kuantor universal ∀", "Kuantor eksistensial ∃", "Interpretasi dan counterexample"],
    example: "∀x (pengguna(x) → memiliki_id(x))",
    takeaway: "Logika predikat membuat klaim tentang banyak objek menjadi eksplisit dan dapat diuji.",
  },
};
