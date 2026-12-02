export const sessionNineSections = [
  { id: "tujuan", label: "Tujuan belajar" },
  { id: "theorem-proving", label: "Automated theorem proving" },
  { id: "literal-klausa", label: "Literal & klausa" },
  { id: "transformasi-cnf", label: "Transformasi ke CNF" },
  { id: "prinsip-resolution", label: "Prinsip resolution" },
  { id: "refutation", label: "Refutation" },
  { id: "contoh-resolution", label: "Contoh resolution" },
  { id: "term-substitusi", label: "Term & substitusi" },
  { id: "unification", label: "Unification & MGU" },
  { id: "gagal-unify", label: "Ketika unify gagal" },
  { id: "resolution-predikat", label: "Resolution pada predikat" },
  { id: "penerapan", label: "Penerapan dalam AI" },
  { id: "aktivitas", label: "Aktivitas: logic puzzle" },
  { id: "kesalahan", label: "Kesalahan umum" },
  { id: "kesimpulan", label: "Kesimpulan" },
  { id: "knowledge-check", label: "Knowledge check" },
];

export const sessionNineObjectives = [
  "Menjelaskan pengertian automated theorem proving dan perannya dalam AI.",
  "Membedakan pembuktian manual (Natural Deduction) dan pembuktian otomatis (resolution).",
  "Mengidentifikasi literal positif, literal negatif, klausa, dan klausa kosong.",
  "Mengubah formula logika proposisional ke bentuk CNF dan himpunan klausa.",
  "Menentukan complementary literals dan menghitung resolvent dari dua klausa.",
  "Membuktikan kesimpulan dengan resolution refutation (pembuktian melalui kontradiksi).",
  "Menjelaskan term, konstanta, variabel, fungsi, dan substitusi.",
  "Menentukan Most General Unifier (MGU) dan mengenali pasangan yang tidak dapat di-unify.",
  "Menggabungkan unification dan resolution untuk menarik kesimpulan dari knowledge base.",
  "Menghubungkan resolution dan unification dengan cara kerja Prolog.",
];

export const manualVsAutomatic = [
  ["Pelaku", "Manusia memilih aturan yang cocok pada setiap langkah.", "Mesin menjalankan prosedur yang sama berulang-ulang."],
  ["Jumlah aturan", "Banyak (∧I, ∧E, ∨E, →I, ¬I, ∀E, ...).", "Satu aturan inti: resolution (ditambah unification)."],
  ["Bentuk input", "Formula bebas.", "Harus diubah dulu ke bentuk klausa (CNF)."],
  ["Strategi", "Langsung menuju kesimpulan.", "Biasanya refutation: menegasikan tujuan lalu mencari kontradiksi."],
  ["Keunggulan", "Mudah dibaca dan dijelaskan.", "Mekanis, seragam, dan mudah diprogram."],
];

export const literalExamples = [
  ["P", "Literal positif", "Atom tanpa negasi."],
  ["¬Q", "Literal negatif", "Atom dengan negasi."],
  ["P ∨ ¬Q ∨ R", "Klausa", "Disjungsi dari beberapa literal."],
  ["P", "Klausa satuan (unit clause)", "Klausa yang hanya berisi satu literal."],
  ["□", "Klausa kosong", "Klausa tanpa literal; selalu bernilai false dan menandai kontradiksi."],
  ["(P ∨ Q) ∧ (¬P ∨ R)", "CNF", "Konjungsi dari klausa-klausa."],
];

export const cnfSteps = [
  ["1", "Hilangkan ↔", "A ↔ B  ≡  (A → B) ∧ (B → A)"],
  ["2", "Hilangkan →", "A → B  ≡  ¬A ∨ B"],
  ["3", "Dorong ¬ ke dalam", "¬(A ∧ B) ≡ ¬A ∨ ¬B,  ¬(A ∨ B) ≡ ¬A ∧ ¬B,  ¬¬A ≡ A"],
  ["4", "Distribusikan ∨ atas ∧", "A ∨ (B ∧ C)  ≡  (A ∨ B) ∧ (A ∨ C)"],
  ["5", "Pecah menjadi klausa", "Setiap konjungsi menjadi satu klausa tersendiri."],
];

export const cnfExampleOne = [
  ["1", "P → (Q ∧ R)", "Formula awal"],
  ["2", "¬P ∨ (Q ∧ R)", "Hilangkan →"],
  ["3", "(¬P ∨ Q) ∧ (¬P ∨ R)", "Distribusi ∨ atas ∧"],
  ["4", "{¬P, Q}, {¬P, R}", "Pecah menjadi dua klausa"],
];

export const cnfExampleTwo = [
  ["1", "¬(P ∧ Q) → R", "Formula awal"],
  ["2", "¬¬(P ∧ Q) ∨ R", "Hilangkan →"],
  ["3", "(P ∧ Q) ∨ R", "Negasi ganda"],
  ["4", "(P ∨ R) ∧ (Q ∨ R)", "Distribusi ∨ atas ∧"],
  ["5", "{P, R}, {Q, R}", "Pecah menjadi dua klausa"],
];

export const resolutionExamples = [
  ["P ∨ Q", "¬Q ∨ R", "Q dan ¬Q", "P ∨ R"],
  ["P ∨ ¬Q ∨ R", "Q ∨ S", "¬Q dan Q", "P ∨ R ∨ S"],
  ["¬P ∨ Q", "P", "¬P dan P", "Q (sama dengan Modus Ponens)"],
  ["¬P ∨ Q", "¬Q", "Q dan ¬Q", "¬P (sama dengan Modus Tollens)"],
  ["P", "¬P", "P dan ¬P", "□ (kontradiksi)"],
];

export const refutationSteps = [
  "Ubah semua premis (knowledge base) ke bentuk klausa.",
  "Negasikan kesimpulan yang ingin dibuktikan, lalu ubah juga ke bentuk klausa.",
  "Gabungkan semua klausa menjadi satu himpunan.",
  "Resolve pasangan klausa yang memiliki complementary literals dan tambahkan resolvent ke himpunan.",
  "Jika muncul klausa kosong □, kesimpulan terbukti. Jika tidak ada resolvent baru lagi, kesimpulan tidak mengikuti premis.",
];

export const borrowingClauses = [
  ["C1", "¬P ∨ ¬Q ∨ R", "Dari (P ∧ Q) → R"],
  ["C2", "¬R ∨ ¬S ∨ T", "Dari (R ∧ S) → T"],
  ["C3", "P", "Fakta"],
  ["C4", "Q", "Fakta"],
  ["C5", "S", "Fakta"],
  ["C6", "¬T", "Negasi tujuan"],
];

export const borrowingRefutation = [
  ["C7", "¬R ∨ ¬S", "Resolve C6 dan C2 pada T"],
  ["C8", "¬R", "Resolve C7 dan C5 pada S"],
  ["C9", "¬P ∨ ¬Q", "Resolve C8 dan C1 pada R"],
  ["C10", "¬Q", "Resolve C9 dan C3 pada P"],
  ["C11", "□", "Resolve C10 dan C4 pada Q — kontradiksi"],
];

export const termTypes = [
  ["Konstanta", "Dion, Sari, Logika", "Menunjuk objek tertentu."],
  ["Variabel", "x, y, z", "Menunjuk objek sembarang; dapat diganti term lain."],
  ["Fungsi", "Ibu(x), Wali(Dion)", "Memetakan objek ke objek lain; hasilnya juga term."],
  ["Atom / predikat", "Mengambil(Dion, Logika)", "Pernyataan yang bernilai true atau false."],
];

export const unificationExamples = [
  ["Lulus(x)", "Lulus(Dion)", "{x/Dion}", "Lulus(Dion)"],
  ["Mengambil(Dion, x)", "Mengambil(y, Logika)", "{y/Dion, x/Logika}", "Mengambil(Dion, Logika)"],
  ["Kenal(Dion, x)", "Kenal(y, Ibu(y))", "{y/Dion, x/Ibu(Dion)}", "Kenal(Dion, Ibu(Dion))"],
  ["Mengambil(x, y)", "Mengambil(Sari, z)", "{x/Sari, y/z}", "Mengambil(Sari, z)"],
];

export const unificationAlgorithm = [
  "Periksa simbol predikat dan jumlah argumennya. Jika berbeda, unification gagal.",
  "Bandingkan argumen dari kiri ke kanan.",
  "Jika keduanya konstanta yang sama, lanjut. Jika konstanta berbeda, gagal.",
  "Jika salah satu variabel, ikat variabel itu ke term pasangannya (misalnya x/Dion), lalu terapkan substitusi tersebut ke sisa ekspresi.",
  "Jika keduanya fungsi, fungsi harus sama, lalu unify argumen-argumennya secara rekursif.",
  "Variabel tidak boleh diikat ke term yang memuat variabel itu sendiri (occurs check).",
];

export const unificationFailures = [
  ["Hadir(Dion)", "Hadir(Sari)", "Konstanta berbeda: Dion ≠ Sari."],
  ["Lulus(x)", "Hadir(x)", "Simbol predikat berbeda."],
  ["Mengambil(x, y)", "Mengambil(Dion)", "Jumlah argumen (arity) berbeda."],
  ["Kenal(Dion, x)", "Kenal(x, Sari)", "x harus bernilai Dion sekaligus Sari. Solusi: ganti nama variabel salah satu klausa (standardizing apart)."],
  ["P(x)", "P(Ibu(x))", "Occurs check: x tidak boleh sama dengan Ibu(x) karena menghasilkan term tak berhingga."],
];

export const predicateClauseSteps = [
  ["1", "∀x (Mahasiswa(x) → ∃y Wali(y, x))", "Formula awal: setiap mahasiswa punya dosen wali."],
  ["2", "∀x (¬Mahasiswa(x) ∨ ∃y Wali(y, x))", "Hilangkan →"],
  ["3", "∀x (¬Mahasiswa(x) ∨ Wali(DosenWali(x), x))", "Skolemisasi: y bergantung pada x, diganti fungsi DosenWali(x)."],
  ["4", "¬Mahasiswa(x) ∨ Wali(DosenWali(x), x)", "Hapus ∀; variabel pada klausa dianggap universal."],
];

export const predicateKb = [
  ["C1", "¬Orangtua(x, y) ∨ ¬Orangtua(y, z) ∨ Eyang(x, z)", "Aturan: orangtua dari orangtua adalah eyang"],
  ["C2", "Orangtua(Budi, Andi)", "Fakta"],
  ["C3", "Orangtua(Andi, Citra)", "Fakta"],
  ["C4", "¬Eyang(Budi, Citra)", "Negasi tujuan"],
];

export const predicateRefutation = [
  ["C5", "¬Orangtua(Budi, y) ∨ ¬Orangtua(y, Citra)", "Resolve C4 dan C1, MGU {x/Budi, z/Citra}"],
  ["C6", "¬Orangtua(Andi, Citra)", "Resolve C5 dan C2, MGU {y/Andi}"],
  ["C7", "□", "Resolve C6 dan C3, MGU {} — kontradiksi"],
];

export const applicationCards = [
  {
    title: "Logic programming (Prolog)",
    description:
      "Prolog menjawab query dengan SLD-resolution: query dinegasikan, dicocokkan dengan head aturan melalui unification, lalu body aturan menjadi subgoal baru sampai semua subgoal habis.",
  },
  {
    title: "SAT solver",
    description:
      "Solver modern menerima formula dalam CNF (format DIMACS) dan mencari assignment yang memenuhi semua klausa. Mekanisme clause learning pada solver CDCL pada dasarnya membentuk resolvent baru.",
  },
  {
    title: "Automated theorem prover",
    description:
      "Prover seperti Vampire, E, dan Prover9 memakai resolution/superposition untuk membuktikan teorema first-order logic dan memeriksa konsistensi spesifikasi.",
  },
  {
    title: "Knowledge base & sistem pakar",
    description:
      "Sistem berbasis pengetahuan menurunkan fakta baru dari fakta dan aturan. Unification membuat satu aturan umum dapat dipakai untuk banyak objek berbeda.",
  },
];

export const hornComparison = [
  ["¬P ∨ ¬Q ∨ R", "Ya (satu literal positif)", "r :- p, q."],
  ["Orangtua(Budi, Andi)", "Ya (fakta)", "orangtua(budi, andi)."],
  ["¬Eyang(Budi, Citra)", "Ya (goal, tanpa literal positif)", "?- eyang(budi, citra)."],
  ["A ∨ B ∨ C", "Tidak (tiga literal positif)", "Tidak dapat ditulis langsung sebagai aturan Prolog"],
];

export const puzzleClauses = [
  ["C1", "¬A ∨ K", "Jika Ani pelakunya, kunci ruangan ada pada Ani"],
  ["C2", "¬K", "Kunci ruangan tidak ada pada Ani"],
  ["C3", "¬B ∨ V", "Jika Budi pelakunya, CCTV merekam Budi"],
  ["C4", "¬V", "CCTV tidak merekam Budi"],
  ["C5", "A ∨ B ∨ C", "Pelakunya Ani, Budi, atau Citra"],
  ["C6", "¬C", "Negasi tujuan: bukan Citra"],
];

export const puzzleRefutation = [
  ["C7", "¬A", "Resolve C1 dan C2 pada K"],
  ["C8", "¬B", "Resolve C3 dan C4 pada V"],
  ["C9", "A ∨ B", "Resolve C5 dan C6 pada C"],
  ["C10", "B", "Resolve C9 dan C7 pada A"],
  ["C11", "□", "Resolve C10 dan C8 pada B — kontradiksi"],
];

export const mguChallenges = [
  ["1", "Mengajar(x, Logika)", "Mengajar(Rina, y)", "{x/Rina, y/Logika}"],
  ["2", "Lulus(Dion, x)", "Lulus(y, Nilai(y))", "{y/Dion, x/Nilai(Dion)}"],
  ["3", "Teman(x, x)", "Teman(Dion, Sari)", "Gagal: x tidak bisa Dion sekaligus Sari"],
  ["4", "Pinjam(x, Buku(x))", "Pinjam(Sari, y)", "{x/Sari, y/Buku(Sari)}"],
  ["5", "Q(x)", "Q(Ayah(x))", "Gagal: occurs check"],
];

export const commonMistakes = [
  {
    title: "Resolve dua pasang literal sekaligus",
    description:
      "Dari P ∨ Q dan ¬P ∨ ¬Q tidak boleh langsung menghasilkan □. Resolution hanya menghapus satu pasang complementary literals; hasil yang benar adalah Q ∨ ¬Q atau P ∨ ¬P, yang merupakan tautologi.",
  },
  {
    title: "Lupa menegasikan tujuan",
    description:
      "Refutation bekerja dengan menambahkan ¬tujuan. Jika tujuan dimasukkan tanpa negasi, klausa kosong tidak membuktikan apa pun tentang tujuan tersebut.",
  },
  {
    title: "Salah menerapkan De Morgan",
    description:
      "¬(P ∧ Q) adalah ¬P ∨ ¬Q, bukan ¬P ∧ ¬Q. Kesalahan kecil saat konversi CNF membuat seluruh pembuktian tidak sah.",
  },
  {
    title: "Substitusi tidak diterapkan ke seluruh resolvent",
    description:
      "MGU yang ditemukan harus diterapkan ke semua literal sisa pada kedua klausa, bukan hanya pada literal yang di-resolve.",
  },
  {
    title: "Variabel dengan nama sama di klausa berbeda",
    description:
      "Variabel di setiap klausa bersifat lokal. Sebelum unify, ganti nama variabel agar tidak bentrok (standardizing apart).",
  },
  {
    title: "Mengikat konstanta ke konstanta lain",
    description:
      "Substitusi hanya boleh mengganti variabel. Dion tidak pernah bisa di-unify dengan Sari.",
  },
];
