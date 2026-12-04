export type FormulaCategory = "inferensi" | "ekuivalensi" | "tautologi" | "predikat";

export type FormulaTile = {
  id: string;
  name: string;
  formula: string;
  category: FormulaCategory;
  /** Posisi awal dalam persen lebar/tinggi papan. */
  x: number;
  y: number;
};

export const CATEGORY_STYLE: Record<FormulaCategory, { label: string; tile: string; chip: string }> = {
  inferensi: {
    label: "Aturan inferensi",
    tile: "border-[#9cc7ae] bg-[#eef7f1]",
    chip: "bg-[#255a43] text-white",
  },
  ekuivalensi: {
    label: "Ekuivalensi",
    tile: "border-[#b8c4e6] bg-[#f0f3fb]",
    chip: "bg-[#33468a] text-white",
  },
  tautologi: {
    label: "Tautologi",
    tile: "border-[#e5c79a] bg-[#fdf6ea]",
    chip: "bg-[#8a5a16] text-white",
  },
  predikat: {
    label: "Logika predikat",
    tile: "border-[#d6b3d6] bg-[#faf1fa]",
    chip: "bg-[#6e2f6e] text-white",
  },
};

// Posisi awal mengikuti grid 4 kolom × 4 baris dengan sedikit geseran
// agar terlihat acak tetapi tidak saling menumpuk di layar lebar.
export const FORMULA_TILES: FormulaTile[] = [
  { id: "mp", name: "Modus Ponens", formula: "p → q, p ⊢ q", category: "inferensi", x: 0, y: 2 },
  { id: "mt", name: "Modus Tollens", formula: "p → q, ¬q ⊢ ¬p", category: "inferensi", x: 34, y: 6 },
  { id: "hs", name: "Silogisme Hipotetis", formula: "p → q, q → r ⊢ p → r", category: "inferensi", x: 67, y: 0 },
  { id: "ue", name: "Universal Elimination", formula: "∀x P(x) ⊢ P(a)", category: "predikat", x: 100, y: 5 },
  { id: "ds", name: "Silogisme Disjungtif", formula: "p ∨ q, ¬p ⊢ q", category: "inferensi", x: 2, y: 36 },
  { id: "res", name: "Resolution", formula: "p ∨ q, ¬q ∨ r ⊢ p ∨ r", category: "inferensi", x: 33, y: 32 },
  { id: "dm1", name: "De Morgan", formula: "¬(p ∧ q) ≡ ¬p ∨ ¬q", category: "ekuivalensi", x: 66, y: 37 },
  { id: "imp", name: "Implikasi", formula: "p → q ≡ ¬p ∨ q", category: "ekuivalensi", x: 99, y: 33 },
  { id: "dm2", name: "De Morgan", formula: "¬(p ∨ q) ≡ ¬p ∧ ¬q", category: "ekuivalensi", x: 1, y: 66 },
  { id: "kp", name: "Kontraposisi", formula: "p → q ≡ ¬q → ¬p", category: "ekuivalensi", x: 34, y: 63 },
  { id: "dist", name: "Distributif", formula: "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)", category: "ekuivalensi", x: 67, y: 64 },
  { id: "lem", name: "Excluded Middle", formula: "p ∨ ¬p", category: "tautologi", x: 100, y: 67 },
  { id: "nc", name: "Non-Kontradiksi", formula: "¬(p ∧ ¬p)", category: "tautologi", x: 18, y: 98 },
  { id: "nq", name: "Negasi Kuantor", formula: "¬∀x P(x) ≡ ∃x ¬P(x)", category: "predikat", x: 82, y: 100 },
];
