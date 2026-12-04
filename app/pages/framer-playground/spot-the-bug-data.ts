/* Data game "Spot the Bug": setiap ronde berisi satu penurunan dengan tepat satu
   langkah salah pertama. Baris setelahnya ikut terbawa salah, seperti pekerjaan
   mahasiswa sungguhan. Komponen SpotTheBug generik: tambah ronde cukup di sini. */

export interface BugLine {
  text: string;
  rule: string;
  /** Kedalaman kotak asumsi (Fitch); 0 = bukti utama. */
  depth?: number;
}

export interface BugRound {
  id: string;
  topic: string;
  prompt: string;
  lines: BugLine[];
  /** Indeks baris salah pertama (mulai 0). */
  bugIndex: number;
  /** Versi benar dari baris itu; `note` dipakai jika baris harus dihapus. */
  fix: { text?: string; rule?: string; note?: string };
  explanation: string;
}

export const BUG_ROUNDS: BugRound[] = [
  {
    id: "precedence",
    topic: "Sesi 3 · Precedence",
    prompt: "Evaluasi P ∨ Q ∧ R dengan P = T, Q = F, R = F.",
    lines: [
      { text: "P ∨ Q ∧ R", rule: "Formula awal" },
      { text: "(P ∨ Q) ∧ R", rule: "Tambah kurung sesuai precedence" },
      { text: "(T ∨ F) ∧ F", rule: "Substitusi nilai" },
      { text: "T ∧ F", rule: "Evaluasi ∨" },
      { text: "F", rule: "Evaluasi ∧" },
    ],
    bugIndex: 1,
    fix: { text: "P ∨ (Q ∧ R)", rule: "∧ lebih kuat daripada ∨" },
    explanation:
      "Konjungsi (∧) dievaluasi lebih dulu daripada disjungsi (∨), jadi kurungnya mengelilingi Q ∧ R. Hasil yang benar: T ∨ (F ∧ F) = T ∨ F = T.",
  },
  {
    id: "implication",
    topic: "Sesi 3 · Truth table",
    prompt: "Evaluasi (P ∧ Q) → R dengan P = T, Q = F, R = F.",
    lines: [
      { text: "P ∧ Q = T ∧ F = F", rule: "Evaluasi kurung dulu" },
      { text: "(P ∧ Q) → R = F → F", rule: "Substitusi hasil" },
      { text: "F → F = F", rule: "Evaluasi →" },
      { text: "Formula bernilai FALSE", rule: "Kesimpulan" },
    ],
    bugIndex: 2,
    fix: { text: "F → F = T", rule: "Evaluasi →" },
    explanation:
      "Implikasi hanya FALSE ketika anteseden TRUE dan konsekuen FALSE. Jika anteseden FALSE, implikasi selalu TRUE, jadi formula ini bernilai TRUE.",
  },
  {
    id: "de-morgan",
    topic: "Sesi 4 · Ubah ke CNF",
    prompt: "Ubah (P → Q) → R ke bentuk CNF.",
    lines: [
      { text: "(P → Q) → R", rule: "Formula awal" },
      { text: "¬(P → Q) ∨ R", rule: "A → B ≡ ¬A ∨ B (luar)" },
      { text: "¬(¬P ∨ Q) ∨ R", rule: "A → B ≡ ¬A ∨ B (dalam)" },
      { text: "(P ∨ ¬Q) ∨ R", rule: "De Morgan + ¬¬ hapus" },
      { text: "P ∨ ¬Q ∨ R", rule: "Hapus kurung (asosiatif)" },
    ],
    bugIndex: 3,
    fix: { text: "(P ∧ ¬Q) ∨ R", rule: "De Morgan: ¬(A ∨ B) ≡ ¬A ∧ ¬B" },
    explanation:
      "De Morgan mengubah ∨ menjadi ∧ saat negasi masuk ke dalam kurung. Setelah itu distribusikan: (P ∧ ¬Q) ∨ R ≡ (P ∨ R) ∧ (¬Q ∨ R), itulah CNF-nya.",
  },
  {
    id: "wrong-ref",
    topic: "Sesi 7 · Natural deduction",
    prompt: "Buktikan P → Q, Q → R, P ⊢ R.",
    lines: [
      { text: "P → Q", rule: "Premis" },
      { text: "Q → R", rule: "Premis" },
      { text: "P", rule: "Premis" },
      { text: "Q", rule: "→E (1, 3)" },
      { text: "R", rule: "→E (2, 3)" },
    ],
    bugIndex: 4,
    fix: { text: "R", rule: "→E (2, 4)" },
    explanation:
      "→E membutuhkan implikasi dan antesedennya. Anteseden Q → R adalah Q (baris 4), bukan P (baris 3). Formulanya sudah benar, tetapi rujukannya salah.",
  },
  {
    id: "closed-box",
    topic: "Sesi 7 · Kotak asumsi",
    prompt: "Buktikan Q ⊢ P → (P ∧ Q), lalu tulis P ∧ Q di luar kotak.",
    lines: [
      { text: "Q", rule: "Premis" },
      { text: "P", rule: "Asumsi", depth: 1 },
      { text: "P ∧ Q", rule: "∧I (2, 1)", depth: 1 },
      { text: "P → (P ∧ Q)", rule: "→I (2–3)" },
      { text: "P ∧ Q", rule: "Reiterasi (3)" },
    ],
    bugIndex: 4,
    fix: { note: "Hapus baris ini: baris 3 hanya berlaku di dalam kotak 2–3 yang sudah ditutup." },
    explanation:
      "Isi kotak asumsi bergantung pada asumsi P. Setelah kotak ditutup oleh →I, baris 2–3 tidak boleh dirujuk lagi dari luar kotak.",
  },
  {
    id: "resolution",
    topic: "Sesi 9 · Resolution",
    prompt: "Tunjukkan apakah klausa {P, Q} dan {¬P, ¬Q} unsatisfiable.",
    lines: [
      { text: "{P, Q}", rule: "Klausa 1" },
      { text: "{¬P, ¬Q}", rule: "Klausa 2" },
      { text: "{ }", rule: "Resolusi (1, 2) pada P dan Q" },
      { text: "UNSAT: klausa kosong ditemukan", rule: "Kesimpulan" },
    ],
    bugIndex: 2,
    fix: { text: "{Q, ¬Q}", rule: "Resolusi (1, 2) pada P saja" },
    explanation:
      "Resolusi hanya boleh menghapus satu pasangan literal sekaligus. Hasilnya {Q, ¬Q} adalah tautologi, jadi tidak ada klausa kosong. Klausa ini satisfiable, misalnya P = T dan Q = F.",
  },
];
