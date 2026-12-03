export type ClauseId = "C1" | "C2" | "C3" | "C4" | "C5" | "C6" | "C7" | "C8" | "C9" | "C10" | "C11";
export type ClauseKind = "premise" | "fact" | "goal" | "resolvent" | "empty";
export type EdgeType = "parent" | "resolvent" | "contradiction";

export interface ClauseNode {
  id: ClauseId;
  literals: string[];
  origin: string;
  kind: ClauseKind;
  /** Titik tengah node pada viewBox SVG (800 x 560). */
  x: number;
  y: number;
}

export interface DerivationEdge {
  id: string;
  from: ClauseId;
  to: ClauseId;
  label?: string;
  type: EdgeType;
}

export interface ResolutionStep {
  stepNumber: number;
  shortLabel: string;
  phaseBadge: string;
  title: string;
  description: string;
  status: {
    activeClauses: string;
    complementary: string;
    clauseCount: string;
  };
  visibleNodes: ClauseId[];
  activeNodes: ClauseId[];
  newNode?: ClauseId;
  /** Literal komplementer yang dicoret pada klausa induk. */
  cancelled?: Partial<Record<ClauseId, string>>;
  edges: DerivationEdge[];
  whatChanged: string[];
}

export const CLAUSE_NODES: Record<ClauseId, ClauseNode> = {
  C6: { id: "C6", literals: ["¬T"], origin: "Negasi tujuan", kind: "goal", x: 70, y: 50 },
  C2: { id: "C2", literals: ["¬R", "¬S", "T"], origin: "(R ∧ S) → T", kind: "premise", x: 200, y: 50 },
  C5: { id: "C5", literals: ["S"], origin: "Fakta", kind: "fact", x: 330, y: 50 },
  C1: { id: "C1", literals: ["¬P", "¬Q", "R"], origin: "(P ∧ Q) → R", kind: "premise", x: 460, y: 50 },
  C3: { id: "C3", literals: ["P"], origin: "Fakta", kind: "fact", x: 590, y: 50 },
  C4: { id: "C4", literals: ["Q"], origin: "Fakta", kind: "fact", x: 720, y: 50 },
  C7: { id: "C7", literals: ["¬R", "¬S"], origin: "C6 + C2", kind: "resolvent", x: 135, y: 150 },
  C8: { id: "C8", literals: ["¬R"], origin: "C7 + C5", kind: "resolvent", x: 232, y: 240 },
  C9: { id: "C9", literals: ["¬P", "¬Q"], origin: "C8 + C1", kind: "resolvent", x: 346, y: 330 },
  C10: { id: "C10", literals: ["¬Q"], origin: "C9 + C3", kind: "resolvent", x: 468, y: 420 },
  C11: { id: "C11", literals: [], origin: "C10 + C4", kind: "empty", x: 594, y: 510 },
};

export const CLAUSE_ORDER: ClauseId[] = ["C6", "C2", "C5", "C1", "C3", "C4", "C7", "C8", "C9", "C10", "C11"];

const KB: ClauseId[] = ["C1", "C2", "C3", "C4", "C5"];

export const RESOLUTION_STEPS: ResolutionStep[] = [
  {
    stepNumber: 1,
    shortLabel: "Klausa",
    phaseBadge: "SETUP",
    title: "Ubah premis menjadi klausa",
    description:
      "(P ∧ Q) → R menjadi ¬(P ∧ Q) ∨ R, lalu dengan De Morgan menjadi ¬P ∨ ¬Q ∨ R. Aturan kedua diubah dengan cara yang sama. Fakta P, Q, dan S sudah berbentuk klausa satuan.",
    status: { activeClauses: "C1 – C5", complementary: "—", clauseCount: "5 klausa" },
    visibleNodes: KB,
    activeNodes: ["C1", "C2"],
    edges: [],
    whatChanged: ["+ C1: ¬P ∨ ¬Q ∨ R", "+ C2: ¬R ∨ ¬S ∨ T", "+ C3, C4, C5: fakta P, Q, S"],
  },
  {
    stepNumber: 2,
    shortLabel: "Negasi",
    phaseBadge: "REFUTATION",
    title: "Andaikan tujuan salah: tambahkan ¬T",
    description:
      "Refutation tidak membuktikan T secara langsung. Kita berpura-pura peminjaman tidak dapat dilakukan (¬T), lalu mencari kontradiksi dengan knowledge base.",
    status: { activeClauses: "C6", complementary: "—", clauseCount: "6 klausa" },
    visibleNodes: [...KB, "C6"],
    activeNodes: ["C6"],
    newNode: "C6",
    edges: [],
    whatChanged: ["+ C6: ¬T (negasi tujuan)"],
  },
  {
    stepNumber: 3,
    shortLabel: "C7",
    phaseBadge: "RESOLUTION",
    title: "Resolve C6 dan C2 pada T",
    description:
      "C6 berisi ¬T dan C2 berisi T: pasangan complementary. Hapus pasangan itu dan gabungkan sisa literal C2 menjadi resolvent ¬R ∨ ¬S.",
    status: { activeClauses: "C6 + C2", complementary: "T / ¬T", clauseCount: "7 klausa" },
    visibleNodes: [...KB, "C6", "C7"],
    activeNodes: ["C6", "C2", "C7"],
    newNode: "C7",
    cancelled: { C6: "¬T", C2: "T" },
    edges: [
      { id: "c6-c7", from: "C6", to: "C7", type: "parent" },
      { id: "c2-c7", from: "C2", to: "C7", label: "T / ¬T", type: "parent" },
    ],
    whatChanged: ["Pasangan T dan ¬T dihapus", "+ C7: ¬R ∨ ¬S"],
  },
  {
    stepNumber: 4,
    shortLabel: "C8",
    phaseBadge: "RESOLUTION",
    title: "Resolve C7 dan C5 pada S",
    description:
      "Buku tersedia (S) bertemu ¬S di C7. Setelah pasangan S dan ¬S dihapus, yang tersisa hanya ¬R.",
    status: { activeClauses: "C7 + C5", complementary: "S / ¬S", clauseCount: "8 klausa" },
    visibleNodes: [...KB, "C6", "C7", "C8"],
    activeNodes: ["C7", "C5", "C8"],
    newNode: "C8",
    cancelled: { C7: "¬S", C5: "S" },
    edges: [
      { id: "c7-c8", from: "C7", to: "C8", type: "parent" },
      { id: "c5-c8", from: "C5", to: "C8", label: "S / ¬S", type: "parent" },
    ],
    whatChanged: ["Pasangan S dan ¬S dihapus", "+ C8: ¬R"],
  },
  {
    stepNumber: 5,
    shortLabel: "C9",
    phaseBadge: "RESOLUTION",
    title: "Resolve C8 dan C1 pada R",
    description:
      "¬R di C8 berpasangan dengan R di C1. Sisa literal C1 menjadi resolvent ¬P ∨ ¬Q: sekarang yang harus dibantah adalah syarat pengguna.",
    status: { activeClauses: "C8 + C1", complementary: "R / ¬R", clauseCount: "9 klausa" },
    visibleNodes: [...KB, "C6", "C7", "C8", "C9"],
    activeNodes: ["C8", "C1", "C9"],
    newNode: "C9",
    cancelled: { C8: "¬R", C1: "R" },
    edges: [
      { id: "c8-c9", from: "C8", to: "C9", type: "parent" },
      { id: "c1-c9", from: "C1", to: "C9", label: "R / ¬R", type: "parent" },
    ],
    whatChanged: ["Pasangan R dan ¬R dihapus", "+ C9: ¬P ∨ ¬Q"],
  },
  {
    stepNumber: 6,
    shortLabel: "C10",
    phaseBadge: "RESOLUTION",
    title: "Resolve C9 dan C3 pada P",
    description:
      "Fakta P (pengguna terdaftar) menghapus ¬P dari C9. Resolvent-nya tinggal satu literal: ¬Q.",
    status: { activeClauses: "C9 + C3", complementary: "P / ¬P", clauseCount: "10 klausa" },
    visibleNodes: [...KB, "C6", "C7", "C8", "C9", "C10"],
    activeNodes: ["C9", "C3", "C10"],
    newNode: "C10",
    cancelled: { C9: "¬P", C3: "P" },
    edges: [
      { id: "c9-c10", from: "C9", to: "C10", type: "parent" },
      { id: "c3-c10", from: "C3", to: "C10", label: "P / ¬P", type: "parent" },
    ],
    whatChanged: ["Pasangan P dan ¬P dihapus", "+ C10: ¬Q"],
  },
  {
    stepNumber: 7,
    shortLabel: "□",
    phaseBadge: "CONTRADICTION",
    title: "Resolve C10 dan C4: klausa kosong □",
    description:
      "¬Q dan Q saling meniadakan dan tidak ada literal yang tersisa. Klausa kosong □ selalu false, jadi himpunan klausa ini tidak mungkin dipenuhi bersama-sama.",
    status: { activeClauses: "C10 + C4", complementary: "Q / ¬Q", clauseCount: "11 klausa" },
    visibleNodes: [...KB, "C6", "C7", "C8", "C9", "C10", "C11"],
    activeNodes: ["C10", "C4", "C11"],
    newNode: "C11",
    cancelled: { C10: "¬Q", C4: "Q" },
    edges: [
      { id: "c10-c11", from: "C10", to: "C11", type: "contradiction" },
      { id: "c4-c11", from: "C4", to: "C11", label: "Q / ¬Q", type: "contradiction" },
    ],
    whatChanged: ["Pasangan Q dan ¬Q dihapus", "+ C11: □ (kontradiksi)"],
  },
  {
    stepNumber: 8,
    shortLabel: "Kesimpulan",
    phaseBadge: "SUMMARY",
    title: "Asumsi ¬T gugur, T terbukti",
    description:
      "Kontradiksi muncul karena kita menambahkan ¬T, jadi ¬T tidak mungkin benar bersama knowledge base. Kesimpulan: peminjaman dapat dilakukan (T). Perhatikan arahnya mundur dari tujuan, mirip backward chaining: T → R dan S → P dan Q.",
    status: { activeClauses: "C6 … C11", complementary: "—", clauseCount: "11 klausa · UNSAT" },
    visibleNodes: [...KB, "C6", "C7", "C8", "C9", "C10", "C11"],
    activeNodes: ["C6", "C11"],
    edges: [],
    whatChanged: ["KB ∧ ¬T tidak dapat dipenuhi", "Terbukti: KB ⊨ T"],
  },
];
