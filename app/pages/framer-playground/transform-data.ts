/* Data game "Transformasi langkah demi langkah": ubah formula ke CNF dengan memilih
   hukum ekuivalensi yang tepat di setiap langkah. Komponen StepTransform generik:
   puzzle baru cukup berupa urutan formula + aturan yang dipakai per langkah. */

export type LawKey = "impl" | "bicond" | "dmAnd" | "dmOr" | "dneg" | "dist";

export interface Law {
  key: LawKey;
  name: string;
  form: string;
}

export const LAWS: Law[] = [
  { key: "impl", name: "Eliminasi implikasi", form: "A → B ≡ ¬A ∨ B" },
  { key: "bicond", name: "Eliminasi biimplikasi", form: "A ↔ B ≡ (A → B) ∧ (B → A)" },
  { key: "dmAnd", name: "De Morgan (∧)", form: "¬(A ∧ B) ≡ ¬A ∨ ¬B" },
  { key: "dmOr", name: "De Morgan (∨)", form: "¬(A ∨ B) ≡ ¬A ∧ ¬B" },
  { key: "dneg", name: "Negasi ganda", form: "¬¬A ≡ A" },
  { key: "dist", name: "Distribusi ∨ atas ∧", form: "A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C)" },
];

export interface TransformStep {
  /** Hukum yang benar untuk sampai ke formula ini dari formula sebelumnya. */
  law: LawKey;
  formula: string;
  note: string;
}

export interface TransformPuzzle {
  id: string;
  title: string;
  start: string;
  steps: TransformStep[];
}

export const TRANSFORM_PUZZLES: TransformPuzzle[] = [
  {
    id: "neg-impl",
    title: "Pemanasan",
    start: "¬(P → Q)",
    steps: [
      { law: "impl", formula: "¬(¬P ∨ Q)", note: "Implikasi di dalam negasi diganti dulu dengan ¬A ∨ B." },
      { law: "dmOr", formula: "¬¬P ∧ ¬Q", note: "Negasi masuk ke dalam kurung: ∨ berubah menjadi ∧." },
      { law: "dneg", formula: "P ∧ ¬Q", note: "¬¬P disederhanakan menjadi P. Sudah CNF: dua klausa satu literal." },
    ],
  },
  {
    id: "bicond",
    title: "Biimplikasi",
    start: "P ↔ Q",
    steps: [
      { law: "bicond", formula: "(P → Q) ∧ (Q → P)", note: "↔ dipecah menjadi dua implikasi yang digabung ∧." },
      { law: "impl", formula: "(¬P ∨ Q) ∧ (Q → P)", note: "Implikasi pertama dihapus." },
      { law: "impl", formula: "(¬P ∨ Q) ∧ (¬Q ∨ P)", note: "Implikasi kedua dihapus. Hasilnya CNF dengan dua klausa." },
    ],
  },
  {
    id: "nested-impl",
    title: "Implikasi bersarang",
    start: "(P → Q) → R",
    steps: [
      { law: "impl", formula: "¬(P → Q) ∨ R", note: "Hapus implikasi luar lebih dulu." },
      { law: "impl", formula: "¬(¬P ∨ Q) ∨ R", note: "Lalu implikasi di dalam kurung." },
      { law: "dmOr", formula: "(¬¬P ∧ ¬Q) ∨ R", note: "Dorong negasi ke dalam: ∨ menjadi ∧." },
      { law: "dneg", formula: "(P ∧ ¬Q) ∨ R", note: "Hapus negasi ganda." },
      { law: "dist", formula: "(P ∨ R) ∧ (¬Q ∨ R)", note: "∨ didistribusikan atas ∧ supaya menjadi konjungsi klausa." },
    ],
  },
  {
    id: "neg-and",
    title: "Negasi konjungsi",
    start: "¬(P ∧ (Q ∨ ¬R))",
    steps: [
      { law: "dmAnd", formula: "¬P ∨ ¬(Q ∨ ¬R)", note: "De Morgan pada ∧ terluar." },
      { law: "dmOr", formula: "¬P ∨ (¬Q ∧ ¬¬R)", note: "De Morgan lagi pada ∨ di dalam." },
      { law: "dneg", formula: "¬P ∨ (¬Q ∧ R)", note: "¬¬R menjadi R." },
      { law: "dist", formula: "(¬P ∨ ¬Q) ∧ (¬P ∨ R)", note: "Distribusi menghasilkan dua klausa." },
    ],
  },
];
