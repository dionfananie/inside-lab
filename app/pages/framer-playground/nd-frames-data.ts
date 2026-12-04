/* Data contoh natural deduction gaya Fitch dengan kotak asumsi.
   Komponen NaturalDeductionFrames generik: ganti data ini untuk soal lain. */

export type RuleKey =
  | "andI"
  | "andE"
  | "orI"
  | "orE"
  | "impI"
  | "impE"
  | "notI"
  | "notE"
  | "dnE";

export type LineKind = "premise" | "assume" | RuleKey;

export interface FrameRule {
  key: RuleKey;
  symbol: string;
  name: string;
  form: string;
}

export interface FrameLine {
  n: number;
  formula: string;
  /** Teks justifikasi yang tampil di kolom kanan. */
  rule: string;
  kind: LineKind;
  /** Nomor baris yang dirujuk (untuk sorotan amber). */
  refs: number[];
  /** Id kotak dari luar ke dalam; [] berarti di bukti utama. */
  scopes: string[];
  /** Rentang kotak yang ditutup oleh baris ini. */
  discharges?: [number, number][];
  title: string;
  narration: string;
}

export interface FrameProof {
  /** Judul singkat di header komponen. */
  label: string;
  premises: string[];
  goal: string;
  lines: FrameLine[];
  intro: { title: string; narration: string };
}

export const FRAME_RULES: FrameRule[] = [
  { key: "andI", symbol: "∧I", name: "AND Introduction", form: "P, Q ⊢ P ∧ Q" },
  { key: "andE", symbol: "∧E", name: "AND Elimination", form: "P ∧ Q ⊢ P  |  Q" },
  { key: "orI", symbol: "∨I", name: "OR Introduction", form: "P ⊢ P ∨ Q" },
  { key: "orE", symbol: "∨E", name: "OR Elimination", form: "P ∨ Q, [P]…R, [Q]…R ⊢ R" },
  { key: "impI", symbol: "→I", name: "Implication Introduction", form: "[P]…Q ⊢ P → Q" },
  { key: "impE", symbol: "→E", name: "Implication Elimination", form: "P → Q, P ⊢ Q" },
  { key: "notI", symbol: "¬I", name: "Negation Introduction", form: "[P]…⊥ ⊢ ¬P" },
  { key: "notE", symbol: "¬E", name: "Negation Elimination", form: "P, ¬P ⊢ ⊥" },
  { key: "dnE", symbol: "¬¬E", name: "Double Negation Elimination", form: "¬¬P ⊢ P" },
];

export const ALL_RULES_PROOF: FrameProof = {
  label: "Satu soal, sembilan aturan",
  premises: ["(P ∨ Q) ∧ ¬¬S", "P → R", "Q → R"],
  goal: "((R ∧ S) ∨ U) ∧ (T → ¬(R → ¬T))",
  intro: {
    title: "Baca soal dan pecah tujuannya",
    narration:
      "Tujuan berbentuk konjungsi, jadi nanti ditutup dengan ∧I. Kita perlu dua bagian: (R ∧ S) ∨ U, lalu T → ¬(R → ¬T). Bagian kiri butuh R dan S dari premis; bagian kanan butuh kotak asumsi.",
  },
  lines: [
    {
      n: 1,
      formula: "(P ∨ Q) ∧ ¬¬S",
      rule: "Premis",
      kind: "premise",
      refs: [],
      scopes: [],
      title: "Tulis premis 1",
      narration: "Premis pertama adalah konjungsi. Isinya, P ∨ Q dan ¬¬S, bisa diambil dengan ∧E.",
    },
    {
      n: 2,
      formula: "P → R",
      rule: "Premis",
      kind: "premise",
      refs: [],
      scopes: [],
      title: "Tulis premis 2",
      narration: "Kalau P, maka R.",
    },
    {
      n: 3,
      formula: "Q → R",
      rule: "Premis",
      kind: "premise",
      refs: [],
      scopes: [],
      title: "Tulis premis 3",
      narration: "Kalau Q, maka R. Kedua kasus P dan Q sama-sama menuju R, ini petunjuk untuk ∨E.",
    },
    {
      n: 4,
      formula: "P ∨ Q",
      rule: "∧E (1)",
      kind: "andE",
      refs: [1],
      scopes: [],
      title: "Ambil sisi kiri premis 1",
      narration: "Dari (P ∨ Q) ∧ ¬¬S, ∧E memberi P ∨ Q.",
    },
    {
      n: 5,
      formula: "¬¬S",
      rule: "∧E (1)",
      kind: "andE",
      refs: [1],
      scopes: [],
      title: "Ambil sisi kanan premis 1",
      narration: "∧E sekali lagi memberi ¬¬S.",
    },
    {
      n: 6,
      formula: "S",
      rule: "¬¬E (5)",
      kind: "dnE",
      refs: [5],
      scopes: [],
      title: "Hapus negasi ganda",
      narration: "Dari ¬¬S, aturan klasik ¬¬E memberi S.",
    },
    {
      n: 7,
      formula: "P",
      rule: "Asumsi (kasus kiri dari 4)",
      kind: "assume",
      refs: [4],
      scopes: ["case-p"],
      title: "Buka kotak kasus P",
      narration:
        "P tidak diturunkan dari baris mana pun: P adalah asumsi. Kita boleh mengasumsikan apa saja asalkan di kotak baru yang nanti ditutup. Pilihannya P karena baris 4 berisi P ∨ Q, dan ∨E meminta kita memeriksa kedua sisinya. Kasus pertama: andaikan sisi kiri, P, benar.",
    },
    {
      n: 8,
      formula: "R",
      rule: "→E (2, 7)",
      kind: "impE",
      refs: [2, 7],
      scopes: ["case-p"],
      title: "Kasus P menghasilkan R",
      narration: "Premis P → R dan asumsi P memberi R lewat Modus Ponens (→E).",
    },
    {
      n: 9,
      formula: "Q",
      rule: "Asumsi (kasus kanan dari 4)",
      kind: "assume",
      refs: [4],
      scopes: ["case-q"],
      title: "Buka kotak kasus Q",
      narration:
        "Kotak P selesai dengan hasil R. Sekarang kasus kedua dari P ∨ Q di baris 4: andaikan sisi kanan, Q, benar. Q juga harus berujung ke R.",
    },
    {
      n: 10,
      formula: "R",
      rule: "→E (3, 9)",
      kind: "impE",
      refs: [3, 9],
      scopes: ["case-q"],
      title: "Kasus Q juga menghasilkan R",
      narration: "Premis Q → R dan asumsi Q memberi R. Kedua kotak berakhir di formula yang sama.",
    },
    {
      n: 11,
      formula: "R",
      rule: "∨E (4, 7–8, 9–10)",
      kind: "orE",
      refs: [4, 7, 8, 9, 10],
      scopes: [],
      discharges: [
        [7, 8],
        [9, 10],
      ],
      title: "Tutup kedua kotak dengan ∨E",
      narration:
        "P ∨ Q benar, dan kedua kasus sama-sama menghasilkan R. Jadi R berlaku di bukti utama, dan kedua kotak ditutup.",
    },
    {
      n: 12,
      formula: "R ∧ S",
      rule: "∧I (11, 6)",
      kind: "andI",
      refs: [11, 6],
      scopes: [],
      title: "Gabungkan R dan S",
      narration: "R (baris 11) dan S (baris 6) digabung dengan ∧I.",
    },
    {
      n: 13,
      formula: "(R ∧ S) ∨ U",
      rule: "∨I (12)",
      kind: "orI",
      refs: [12],
      scopes: [],
      title: "Lemahkan menjadi disjungsi",
      narration: "∨I boleh menambah disjung apa pun. Dari R ∧ S, kita dapat (R ∧ S) ∨ U. Bagian kiri tujuan selesai.",
    },
    {
      n: 14,
      formula: "T",
      rule: "Asumsi",
      kind: "assume",
      refs: [],
      scopes: ["imp-t"],
      title: "Buka kotak untuk →I",
      narration: "Bagian kanan berbentuk T → …, jadi asumsikan T dan targetkan ¬(R → ¬T) di dalam kotak.",
    },
    {
      n: 15,
      formula: "R → ¬T",
      rule: "Asumsi",
      kind: "assume",
      refs: [],
      scopes: ["imp-t", "neg"],
      title: "Buka kotak bersarang untuk ¬I",
      narration:
        "Target berbentuk negasi, jadi asumsikan kebalikannya, R → ¬T, lalu cari kontradiksi. Kotak ini ada di dalam kotak T.",
    },
    {
      n: 16,
      formula: "¬T",
      rule: "→E (15, 11)",
      kind: "impE",
      refs: [15, 11],
      scopes: ["imp-t", "neg"],
      title: "Pakai R dari bukti utama",
      narration: "R di baris 11 ada di luar kotak dan masih berlaku di dalamnya. Dengan asumsi R → ¬T, →E memberi ¬T.",
    },
    {
      n: 17,
      formula: "⊥",
      rule: "¬E (14, 16)",
      kind: "notE",
      refs: [14, 16],
      scopes: ["imp-t", "neg"],
      title: "Kontradiksi",
      narration: "T (asumsi kotak luar) dan ¬T berlawanan. ¬E menghasilkan ⊥.",
    },
    {
      n: 18,
      formula: "¬(R → ¬T)",
      rule: "¬I (15–17)",
      kind: "notI",
      refs: [15, 16, 17],
      scopes: ["imp-t"],
      discharges: [[15, 17]],
      title: "Tutup kotak dalam dengan ¬I",
      narration: "Asumsi R → ¬T berujung ⊥, jadi asumsi itu salah. Kotak dalam ditutup dan kita dapat ¬(R → ¬T).",
    },
    {
      n: 19,
      formula: "T → ¬(R → ¬T)",
      rule: "→I (14–18)",
      kind: "impI",
      refs: [14, 18],
      scopes: [],
      discharges: [[14, 18]],
      title: "Tutup kotak luar dengan →I",
      narration: "Dari asumsi T kita sampai ke ¬(R → ¬T). Kotak T ditutup dan menjadi implikasi.",
    },
    {
      n: 20,
      formula: "((R ∧ S) ∨ U) ∧ (T → ¬(R → ¬T))",
      rule: "∧I (13, 19)",
      kind: "andI",
      refs: [13, 19],
      scopes: [],
      title: "Gabungkan kedua bagian tujuan",
      narration: "Baris 13 dan 19 digabung dengan ∧I. Tujuan tercapai, dan kesembilan aturan sudah terpakai.",
    },
  ],
};

/* ---------- Soal pendek: modus tollens (P → Q, ¬Q ⊢ ¬P) ---------- */

export const MODUS_TOLLENS_PROOF: FrameProof = {
  label: "Soal pendek: modus tollens",
  premises: ["P → Q", "¬Q"],
  goal: "¬P",
  intro: {
    title: "Baca soal dan lihat bentuk tujuannya",
    narration:
      "Tujuannya ¬P, sebuah negasi. Strategi untuk negasi adalah ¬I: andaikan P, lalu tunjukkan bahwa andaian itu berujung kontradiksi.",
  },
  lines: [
    {
      n: 1,
      formula: "P → Q",
      rule: "Premis",
      kind: "premise",
      refs: [],
      scopes: [],
      title: "Tulis premis 1",
      narration: "Kalau P, maka Q.",
    },
    {
      n: 2,
      formula: "¬Q",
      rule: "Premis",
      kind: "premise",
      refs: [],
      scopes: [],
      title: "Tulis premis 2",
      narration: "Q tidak benar.",
    },
    {
      n: 3,
      formula: "P",
      rule: "Asumsi (untuk ¬I)",
      kind: "assume",
      refs: [],
      scopes: ["neg-p"],
      title: "Buka kotak: andaikan P",
      narration:
        "P tidak diturunkan dari baris mana pun, tetapi diasumsikan. Pilihannya P karena tujuan kita ¬P: untuk ¬I, kita mengandaikan kebalikannya dan mencari kontradiksi.",
    },
    {
      n: 4,
      formula: "Q",
      rule: "→E (1, 3)",
      kind: "impE",
      refs: [1, 3],
      scopes: ["neg-p"],
      title: "Dari P dan P → Q, dapatkan Q",
      narration: "Premis 1 dan asumsi P memberi Q lewat Modus Ponens (→E).",
    },
    {
      n: 5,
      formula: "⊥",
      rule: "¬E (4, 2)",
      kind: "notE",
      refs: [4, 2],
      scopes: ["neg-p"],
      title: "Kontradiksi",
      narration: "Q (baris 4) bertabrakan dengan ¬Q (premis 2). ¬E menghasilkan ⊥.",
    },
    {
      n: 6,
      formula: "¬P",
      rule: "¬I (3–5)",
      kind: "notI",
      refs: [3, 4, 5],
      scopes: [],
      discharges: [[3, 5]],
      title: "Tutup kotak dengan ¬I",
      narration:
        "Andaian P berujung ⊥, jadi P pasti salah. Kotak ditutup dan kita dapat ¬P. Pola ini disebut modus tollens.",
    },
  ],
};
