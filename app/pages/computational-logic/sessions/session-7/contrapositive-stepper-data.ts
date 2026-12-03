export type ProofLineKind = "premise" | "assumption" | "derived" | "contradiction" | "conclusion";

export interface ProofLine {
  id: string;
  formula: string;
  reason: string;
  kind: ProofLineKind;
  /** Subproof yang memuat baris ini, dari terluar ke terdalam. */
  scopes: string[];
}

export interface ProofScope {
  id: string;
  label: string;
}

export interface ProofStep {
  stepNumber: number;
  shortLabel: string;
  phaseBadge: string;
  title: string;
  description: string;
  /** Baris yang muncul pada langkah ini. */
  newLine: string;
  /** Baris yang dirujuk aturan pada langkah ini. */
  refs: string[];
  rule: string;
  openAssumptions: string[];
  /** Subproof yang sudah ditutup setelah langkah ini. */
  closedScopes: string[];
  /** Subproof yang ditutup tepat pada langkah ini. */
  closingScope?: string;
  whatChanged: string[];
}

export const CONTRAPOSITIVE_SCOPES: Record<string, ProofScope> = {
  s1: { id: "s1", label: "Subproof 1 · asumsi P" },
  s2: { id: "s2", label: "Subproof 2 · asumsi ¬Q" },
};

export const CONTRAPOSITIVE_LINES: ProofLine[] = [
  { id: "1", formula: "¬Q → ¬P", reason: "Premise", kind: "premise", scopes: [] },
  { id: "2.1", formula: "P", reason: "Asumsi sementara (buka subproof 1)", kind: "assumption", scopes: ["s1"] },
  { id: "2.2.1", formula: "¬Q", reason: "Asumsi sementara (buka subproof 2)", kind: "assumption", scopes: ["s1", "s2"] },
  { id: "2.2.2", formula: "¬P", reason: "→E (1, 2.2.1)", kind: "derived", scopes: ["s1", "s2"] },
  { id: "2.2.3", formula: "⊥", reason: "¬E (2.1, 2.2.2)", kind: "contradiction", scopes: ["s1", "s2"] },
  { id: "2.3", formula: "¬¬Q", reason: "¬I (2.2.1–2.2.3), tutup subproof 2", kind: "derived", scopes: ["s1"] },
  { id: "2.4", formula: "Q", reason: "¬¬E (2.3)", kind: "derived", scopes: ["s1"] },
  { id: "3", formula: "P → Q", reason: "→I (2.1–2.4), tutup subproof 1", kind: "conclusion", scopes: [] },
];

export const CONTRAPOSITIVE_STEPS: ProofStep[] = [
  {
    stepNumber: 1,
    shortLabel: "Premis",
    phaseBadge: "PREMISE",
    title: "Tulis premis yang diketahui",
    description:
      "Kita hanya punya satu premis: ¬Q → ¬P. Tujuannya P → Q, yaitu arah kebalikan dari kontrapositif.",
    newLine: "1",
    refs: [],
    rule: "Premise",
    openAssumptions: [],
    closedScopes: [],
    whatChanged: ["+ Baris 1: ¬Q → ¬P"],
  },
  {
    stepNumber: 2,
    shortLabel: "Asumsi P",
    phaseBadge: "SUBPROOF",
    title: "Tujuan berbentuk implikasi: asumsikan P",
    description:
      "Untuk membuktikan P → Q dengan →I, buka subproof dengan asumsi P. Di dalamnya kita harus sampai ke Q.",
    newLine: "2.1",
    refs: [],
    rule: "Asumsi",
    openAssumptions: ["P"],
    closedScopes: [],
    whatChanged: ["Subproof 1 dibuka", "+ Baris 2.1: P"],
  },
  {
    stepNumber: 3,
    shortLabel: "Asumsi ¬Q",
    phaseBadge: "SUBPROOF",
    title: "Q belum terlihat: andaikan ¬Q",
    description:
      "Tidak ada aturan yang langsung menghasilkan Q. Strateginya: andaikan kebalikannya (¬Q) di subproof kedua, lalu cari kontradiksi.",
    newLine: "2.2.1",
    refs: [],
    rule: "Asumsi",
    openAssumptions: ["P", "¬Q"],
    closedScopes: [],
    whatChanged: ["Subproof 2 dibuka (di dalam subproof 1)", "+ Baris 2.2.1: ¬Q"],
  },
  {
    stepNumber: 4,
    shortLabel: "→E",
    phaseBadge: "ELIMINATION",
    title: "Pakai premis: dari ¬Q dapatkan ¬P",
    description:
      "Premis ¬Q → ¬P dan asumsi ¬Q cocok untuk Modus Ponens (→E), sehingga diperoleh ¬P.",
    newLine: "2.2.2",
    refs: ["1", "2.2.1"],
    rule: "→E",
    openAssumptions: ["P", "¬Q"],
    closedScopes: [],
    whatChanged: ["→E memakai baris 1 dan 2.2.1", "+ Baris 2.2.2: ¬P"],
  },
  {
    stepNumber: 5,
    shortLabel: "⊥",
    phaseBadge: "CONTRADICTION",
    title: "P dan ¬P bertabrakan: kontradiksi",
    description:
      "Di dalam subproof kita sekaligus punya P (baris 2.1) dan ¬P (baris 2.2.2). ¬E menghasilkan ⊥.",
    newLine: "2.2.3",
    refs: ["2.1", "2.2.2"],
    rule: "¬E",
    openAssumptions: ["P", "¬Q"],
    closedScopes: [],
    whatChanged: ["¬E memakai baris 2.1 dan 2.2.2", "+ Baris 2.2.3: ⊥"],
  },
  {
    stepNumber: 6,
    shortLabel: "¬I",
    phaseBadge: "CLOSE SUBPROOF",
    title: "Tutup subproof 2: asumsi ¬Q salah",
    description:
      "Karena asumsi ¬Q berujung pada ⊥, ¬I menutup subproof 2 dan menyimpulkan ¬¬Q. Baris 2.2.1–2.2.3 tidak boleh dipakai lagi.",
    newLine: "2.3",
    refs: ["2.2.1", "2.2.3"],
    rule: "¬I",
    openAssumptions: ["P"],
    closedScopes: ["s2"],
    closingScope: "s2",
    whatChanged: ["Subproof 2 ditutup", "Asumsi ¬Q dilepas", "+ Baris 2.3: ¬¬Q"],
  },
  {
    stepNumber: 7,
    shortLabel: "¬¬E",
    phaseBadge: "LOGIKA KLASIK",
    title: "Hapus negasi ganda: ¬¬Q menjadi Q",
    description:
      "Inilah peran ¬¬E: dari ¬¬Q kita boleh menyimpulkan Q. Langkah ini sah di logika klasik, tetapi tidak di logika intuisionistik.",
    newLine: "2.4",
    refs: ["2.3"],
    rule: "¬¬E",
    openAssumptions: ["P"],
    closedScopes: ["s2"],
    whatChanged: ["¬¬E memakai baris 2.3", "+ Baris 2.4: Q"],
  },
  {
    stepNumber: 8,
    shortLabel: "→I",
    phaseBadge: "CONCLUSION",
    title: "Tutup subproof 1: P → Q terbukti",
    description:
      "Dari asumsi P kita berhasil sampai ke Q. →I menutup subproof 1 dan menghasilkan P → Q tanpa asumsi terbuka. Jadi ¬Q → ¬P ⊢ P → Q.",
    newLine: "3",
    refs: ["2.1", "2.4"],
    rule: "→I",
    openAssumptions: [],
    closedScopes: ["s2", "s1"],
    closingScope: "s1",
    whatChanged: ["Subproof 1 ditutup", "Asumsi P dilepas", "+ Baris 3: P → Q", "Tidak ada asumsi terbuka"],
  },
];
