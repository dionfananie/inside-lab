// ============================================================================
// Sesi 7 — Interactive Walkthrough: 8 Aturan Dasar Natural Deduction
// ----------------------------------------------------------------------------
// Mengikuti blueprint `plan/interactive-walkthrough-blueprint.md`.
// Setiap aturan dihubungkan ke soal pembuktian pada `plan/soal-pembuktian.md`.
//
// Pemetaan aturan -> soal (plan/soal-pembuktian.md):
//   ∧I  -> §1  p ∧ q, r ⊢ q ∧ r                  (langkah akhir ∧I)
//   ∧E  -> §1  p ∧ q ∧ r, s ∧ t ⊢ q ∧ s          (ekstraksi ∧E berulang)
//   ∨I  -> §2  p ∨ q ⊢ q ∨ p                      (∨I di dalam tiap kasus)
//   ∨E  -> §2  p ∨ q ⊢ q ∨ p                      (struktur dua kasus)
//   →E  -> §3  p, p → q, p → (q → r) ⊢ r          (rantai Modus Ponens)
//   →I  -> §3  (p ∧ q) → r ⊢ p → (q → r)          (→I bersarang)
//   ¬I  -> §7  p → q, ¬q ⊢ ¬p  (Modus Tollens)    (kesimpulan ¬I)
//   ¬E  -> §8  p → (q → r), p, ¬r ⊢ ¬q            (langkah ¬E: r, ¬r ⊢ ⊥)
// ============================================================================

export type StepPhase = "PROBLEM" | "CONCEPT" | "SOLUTION" | "RECAP";

/**
 * Jenis node disesuaikan dari blueprint (`iconType`) untuk domain pembuktian.
 * node  = satu formula dalam pembuktian (premis, asumsi, turunan, kesimpulan).
 */
export type NodeKind =
  | "premise" // premis yang diberikan
  | "assumption" // asumsi sementara (dibuka/ditutup oleh →I / ¬I)
  | "derived" // formula turunan (hasil aturan elimination)
  | "conclusion" // kesimpulan akhir yang dibuktikan
  | "contradiction"; // ⊥ (kontradiksi)

/**
 * Jenis edge disesuaikan dari blueprint (`type`). Warna animasi pada komponen:
 *   infer  -> hijau (kesimpulan/turunan)
 *   assume -> amber (membuka asumsi)
 *   close  -> dashed (menutup asumsi)
 */
export type EdgeKind = "infer" | "assume" | "close";

export interface DiagramMetric {
  id: string;
  label: string;
  value: string;
  highlight?: "neutral" | "warning" | "success";
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // Koordinat SVG (0 - 800)
  y: number; // Koordinat SVG (0 - 300)
  iconType: NodeKind;
  status?: "active" | "idle" | "warning" | "cached";
}

export interface DiagramEdge {
  id: string;
  from: string; // Node ID asal
  to: string; // Node ID tujuan
  label?: string;
  type: EdgeKind;
  animated?: boolean;
  dashed?: boolean;
}

export interface WalkthroughStep {
  stepNumber: number;
  phase: StepPhase;
  shortTitle: string; // Untuk label tombol "Next: [shortTitle]"
  title: string; // Judul utama di panel narasi
  description: string; // Penjelasan konsep pada step ini
  whatChanged: string[]; // Poin perubahan pada step ini
  metrics: [DiagramMetric, DiagramMetric, DiagramMetric];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface WalkthroughConfig {
  id: string;
  ruleName: string;
  scenarioTitle: string;
  /** Rujukan ke soal pembuktian pada plan/soal-pembuktian.md. */
  source?: string;
  legends: { label: string; color: string }[];
  steps: WalkthroughStep[];
}

// Legend bersama untuk semua aturan (boleh ditimpa per-aturan bila perlu).
const PREMISE = { label: "Premis / Asumsi", color: "#f59e0b" };
const CONCLUSION = { label: "Kesimpulan / Turunan", color: "#10b981" };
const CONTRADICTION = { label: "Kontradiksi ⊥", color: "#ef4444" };

// ============================================================================
// 1. AND Introduction (∧I)
//    Soal: p ∧ q, r ⊢ q ∧ r  (soal-pembuktian.md §1)
//    1. p ∧ q   Premise
//    2. r       Premise
//    3. q       ∧E (1)
//    4. q ∧ r   ∧I (3, 2)
// ============================================================================
export const andIntroWalkthrough: WalkthroughConfig = {
  id: "and-intro",
  ruleName: "AND Introduction (∧I)",
  scenarioTitle: "Membuktikan q ∧ r dari p ∧ q dan r",
  source: "soal-pembuktian.md §1 — p ∧ q, r ⊢ q ∧ r",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Premis & target",
      title: "Premis p ∧ q dan r, target q ∧ r",
      description:
        "Kita memiliki p ∧ q (baris 1) dan r (baris 2). Kesimpulan yang ingin dibentuk adalah konjungsi q ∧ r, yang memuat q dan r sekaligus.",
      whatChanged: [
        "Premis 1: p ∧ q.",
        "Premis 2: r.",
        "Target: q ∧ r (butuh komponen q dan r).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "1–2" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p-and-q", label: "p ∧ q", sublabel: "Premis · baris 1", x: 180, y: 90, iconType: "premise", status: "idle" },
        { id: "r", label: "r", sublabel: "Premis · baris 2", x: 180, y: 210, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Siapkan komponen",
      title: "∧I butuh dua komponen yang sah",
      description:
        "∧I hanya bisa menggabungkan formula yang sudah tersedia. r sudah menjadi premis; q masih tersembunyi di dalam p ∧ q, jadi perlu dikeluarkan dulu dengan ∧E.",
      whatChanged: [
        "Komponen r sudah tersedia (baris 2).",
        "Komponen q belum tersedia — perlu ∧E dari p ∧ q.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "1–2" },
        { id: "aturan", label: "Aturan", value: "∧E (siap)" },
      ],
      nodes: [
        { id: "p-and-q", label: "p ∧ q", sublabel: "Premis · baris 1", x: 180, y: 90, iconType: "premise", status: "active" },
        { id: "r", label: "r", sublabel: "Premis · baris 2", x: 180, y: 210, iconType: "premise", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Ambil q (∧E)",
      title: "Ekstrak q dari p ∧ q",
      description:
        "Dengan ∧E kita mengambil q dari konjungsi p ∧ q (baris 3). Sekarang q dan r sama-sama tersedia, siap digabungkan.",
      whatChanged: [
        "Baris 3: q — alasan ∧E (1).",
        "q kini sah berdiri sendiri.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "3" },
        { id: "aturan", label: "Aturan", value: "∧E" },
      ],
      nodes: [
        { id: "p-and-q", label: "p ∧ q", sublabel: "Premis · baris 1", x: 180, y: 90, iconType: "premise", status: "cached" },
        { id: "r", label: "r", sublabel: "Premis · baris 2", x: 180, y: 210, iconType: "premise", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 3", x: 430, y: 90, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e-q", from: "p-and-q", to: "q", label: "∧E (1)", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Gabungkan (∧I)",
      title: "∧I: gabungkan q dan r",
      description:
        "Karena q (baris 3) dan r (baris 2) keduanya sah, ∧I membenarkan kesimpulan q ∧ r (baris 4). Inilah langkah introduction: operator ∧ muncul di kesimpulan.",
      whatChanged: [
        "Baris 4: q ∧ r — alasan ∧I (3, 2).",
        "Pembuktian selesai: p ∧ q, r ⊢ q ∧ r.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "4" },
        { id: "aturan", label: "Aturan", value: "∧I" },
      ],
      nodes: [
        { id: "p-and-q", label: "p ∧ q", sublabel: "Premis · baris 1", x: 180, y: 90, iconType: "premise", status: "cached" },
        { id: "r", label: "r", sublabel: "Premis · baris 2", x: 180, y: 210, iconType: "premise", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 3", x: 430, y: 90, iconType: "derived", status: "cached" },
        { id: "q-and-r", label: "q ∧ r", sublabel: "Kesimpulan · baris 4", x: 680, y: 150, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e-q", from: "p-and-q", to: "q", type: "infer" },
        { id: "e-i1", from: "q", to: "q-and-r", label: "∧I (3, 2)", type: "infer", animated: true },
        { id: "e-i2", from: "r", to: "q-and-r", label: "∧I (3, 2)", type: "infer", animated: true },
      ],
    },
  ],
};

// ============================================================================
// 2. AND Elimination (∧E)
//    Soal: p ∧ q ∧ r, s ∧ t ⊢ q ∧ s  (soal-pembuktian.md §1)
//    1. p ∧ q ∧ r   Premise
//    2. s ∧ t       Premise
//    3. p ∧ q       ∧E (1)
//    4. q           ∧E (3)
//    5. s           ∧E (2)
//    6. q ∧ s       ∧I (4, 5)
// ============================================================================
export const andElimWalkthrough: WalkthroughConfig = {
  id: "and-elim",
  ruleName: "AND Elimination (∧E)",
  scenarioTitle: "Mengambil q dan s dari dua konjungsi",
  source: "soal-pembuktian.md §1 — p ∧ q ∧ r, s ∧ t ⊢ q ∧ s",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Dua konjungsi",
      title: "Premis p ∧ q ∧ r dan s ∧ t",
      description:
        "Kita memegang dua konjungsi: p ∧ q ∧ r (baris 1) dan s ∧ t (baris 2). Untuk mencapai q ∧ s, kita perlu memisahkan q dan s dari masing-masing konjungsi.",
      whatChanged: [
        "Premis 1: p ∧ q ∧ r.",
        "Premis 2: s ∧ t.",
        "Target: q ∧ s (butuh q dan s).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "1–2" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "pqr", label: "p ∧ q ∧ r", sublabel: "Premis · baris 1", x: 200, y: 90, iconType: "premise", status: "idle" },
        { id: "st", label: "s ∧ t", sublabel: "Premis · baris 2", x: 200, y: 210, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Ide ∧E",
      title: "∧E memisahkan konjungsi",
      description:
        "∧E memanfaatkan operator ∧ yang sudah ada untuk mengekstrak salah satu komponennya. Konjungsi dapat dipecah berulang kali sampai komponen yang dibutuhkan keluar.",
      whatChanged: [
        "∧E mengambil komponen dari formula berbentuk konjungsi.",
        "Boleh diterapkan berulang pada konjungsi bertingkat.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "1–2" },
        { id: "aturan", label: "Aturan", value: "∧E (siap)" },
      ],
      nodes: [
        { id: "pqr", label: "p ∧ q ∧ r", sublabel: "Premis · baris 1", x: 200, y: 90, iconType: "premise", status: "active" },
        { id: "st", label: "s ∧ t", sublabel: "Premis · baris 2", x: 200, y: 210, iconType: "premise", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Ekstraksi ∧E",
      title: "Pecah hingga q dan s keluar",
      description:
        "Dari p ∧ q ∧ r, ∧E memisahkan p ∧ q (baris 3) lalu q (baris 4). Dari s ∧ t, ∧E langsung memisahkan s (baris 5). q dan s kini tersedia.",
      whatChanged: [
        "Baris 3: p ∧ q — alasan ∧E (1).",
        "Baris 4: q — alasan ∧E (3).",
        "Baris 5: s — alasan ∧E (2).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "3–5" },
        { id: "aturan", label: "Aturan", value: "∧E" },
      ],
      nodes: [
        { id: "pqr", label: "p ∧ q ∧ r", sublabel: "Premis · baris 1", x: 200, y: 90, iconType: "premise", status: "cached" },
        { id: "st", label: "s ∧ t", sublabel: "Premis · baris 2", x: 200, y: 210, iconType: "premise", status: "cached" },
        { id: "pq", label: "p ∧ q", sublabel: "Turunan · baris 3", x: 440, y: 40, iconType: "derived", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 440, y: 140, iconType: "derived", status: "active" },
        { id: "s", label: "s", sublabel: "Turunan · baris 5", x: 440, y: 260, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e-pq", from: "pqr", to: "pq", label: "∧E (1)", type: "infer", animated: true },
        { id: "e-q", from: "pq", to: "q", label: "∧E (3)", type: "infer", animated: true },
        { id: "e-s", from: "st", to: "s", label: "∧E (2)", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Gabungkan q ∧ s",
      title: "q ∧ s dibentuk (∧I)",
      description:
        "Setelah q dan s terpisah, ∧I menggabungkannya menjadi q ∧ s (baris 6). Inti ∧E: operator ∧ pada premis dipakai untuk memisahkan komponen.",
      whatChanged: [
        "Baris 6: q ∧ s — alasan ∧I (4, 5).",
        "Pembuktian selesai: p ∧ q ∧ r, s ∧ t ⊢ q ∧ s.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "6" },
        { id: "aturan", label: "Aturan", value: "∧E · ∧I" },
      ],
      nodes: [
        { id: "pqr", label: "p ∧ q ∧ r", sublabel: "Premis · baris 1", x: 200, y: 90, iconType: "premise", status: "cached" },
        { id: "st", label: "s ∧ t", sublabel: "Premis · baris 2", x: 200, y: 210, iconType: "premise", status: "cached" },
        { id: "pq", label: "p ∧ q", sublabel: "Turunan · baris 3", x: 440, y: 40, iconType: "derived", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 440, y: 140, iconType: "derived", status: "cached" },
        { id: "s", label: "s", sublabel: "Turunan · baris 5", x: 440, y: 260, iconType: "derived", status: "cached" },
        { id: "qs", label: "q ∧ s", sublabel: "Kesimpulan · baris 6", x: 690, y: 150, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e-pq", from: "pqr", to: "pq", type: "infer" },
        { id: "e-q", from: "pq", to: "q", type: "infer" },
        { id: "e-s", from: "st", to: "s", type: "infer" },
        { id: "e-i1", from: "q", to: "qs", label: "∧I (4, 5)", type: "infer", animated: true },
        { id: "e-i2", from: "s", to: "qs", label: "∧I (4, 5)", type: "infer", animated: true },
      ],
    },
  ],
};

// ============================================================================
// 3. OR Introduction (∨I)
//    Soal: p ∨ q ⊢ q ∨ p  (soal-pembuktian.md §2) — bagian ∨I di tiap kasus
//    Dari p simpulkan q ∨ p (∨I); dari q simpulkan q ∨ p (∨I).
// ============================================================================
export const orIntroWalkthrough: WalkthroughConfig = {
  id: "or-intro",
  ruleName: "OR Introduction (∨I)",
  scenarioTitle: "Melemahkan p menjadi q ∨ p",
  source: "soal-pembuktian.md §2 — p ∨ q ⊢ q ∨ p (langkah ∨I pada tiap kasus)",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Target disjungsi",
      title: "Target q ∨ p, satu proposisi cukup",
      description:
        "Kita ingin membentuk disjungsi q ∨ p. ∨I mengajarkan: untuk membentuk P ∨ Q, cukup salah satu sisinya sudah benar — tidak perlu tahu sisi mana.",
      whatChanged: [
        "Target: q ∨ p.",
        "∨I hanya butuh satu proposisi yang sudah benar.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "1" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 200, y: 150, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Ide ∨I",
      title: "∨I memperkenalkan ∨",
      description:
        "Jika kita memegang p, maka q ∨ p pasti benar (sisi kanan p terpenuhi). Jika kita memegang q, maka q ∨ p juga benar (sisi kiri q terpenuhi). Inilah pelemahan informasi.",
      whatChanged: [
        "Dari p, simpulkan q ∨ p (∨I sisi kanan).",
        "Dari q, simpulkan q ∨ p (∨I sisi kiri).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "2 kasus" },
        { id: "aturan", label: "Aturan", value: "∨I (siap)" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 200, y: 150, iconType: "premise", status: "active" },
        { id: "assume-p", label: "[p]", sublabel: "Kasus 1", x: 430, y: 80, iconType: "assumption", status: "active" },
        { id: "assume-q", label: "[q]", sublabel: "Kasus 2", x: 430, y: 220, iconType: "assumption", status: "active" },
      ],
      edges: [
        { id: "e1", from: "p-or-q", to: "assume-p", type: "assume", dashed: true },
        { id: "e2", from: "p-or-q", to: "assume-q", type: "assume", dashed: true },
      ],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Terapkan ∨I",
      title: "Tiap kasus dibentuk jadi q ∨ p",
      description:
        "Pada kasus 1, dari p disimpulkan q ∨ p lewat ∨I (menambah q di kiri). Pada kasus 2, dari q disimpulkan q ∨ p lewat ∨I (menambah p di kanan).",
      whatChanged: [
        "Kasus 1: q ∨ p — alasan ∨I (p).",
        "Kasus 2: q ∨ p — alasan ∨I (q).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "2 kasus" },
        { id: "aturan", label: "Aturan", value: "∨I" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 200, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Kasus 1", x: 430, y: 80, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Kasus 2", x: 430, y: 220, iconType: "assumption", status: "cached" },
        { id: "qop1", label: "q ∨ p", sublabel: "Dari kasus p", x: 660, y: 80, iconType: "derived", status: "active" },
        { id: "qop2", label: "q ∨ p", sublabel: "Dari kasus q", x: 660, y: 220, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e1", from: "p-or-q", to: "assume-p", type: "assume", dashed: true },
        { id: "e2", from: "p-or-q", to: "assume-q", type: "assume", dashed: true },
        { id: "e3", from: "assume-p", to: "qop1", label: "∨I", type: "infer", animated: true },
        { id: "e4", from: "assume-q", to: "qop2", label: "∨I", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Ringkasan",
      title: "∨I: cukup satu sisi benar",
      description:
        "Inti ∨I: dari satu proposisi (p atau q), bentuk disjungsi yang memuatnya. Kita tidak perlu membuktikan kedua sisinya.",
      whatChanged: [
        "∨I memperkenalkan operator ∨ pada kesimpulan.",
        "Hanya butuh satu proposisi yang sudah benar.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "2 kasus" },
        { id: "aturan", label: "Aturan", value: "∨I" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 200, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Kasus 1", x: 430, y: 80, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Kasus 2", x: 430, y: 220, iconType: "assumption", status: "cached" },
        { id: "qop1", label: "q ∨ p", sublabel: "Dari kasus p", x: 660, y: 80, iconType: "derived", status: "active" },
        { id: "qop2", label: "q ∨ p", sublabel: "Dari kasus q", x: 660, y: 220, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e3", from: "assume-p", to: "qop1", type: "infer" },
        { id: "e4", from: "assume-q", to: "qop2", type: "infer" },
      ],
    },
  ],
};

// ============================================================================
// 4. OR Elimination (∨E)
//    Soal: p ∨ q ⊢ q ∨ p  (soal-pembuktian.md §2)
//    1. p ∨ q   Premise
//    2. [p]     Asumsi (kasus 1)
//    3. q ∨ p   ∨I (2)
//    4. [q]     Asumsi (kasus 2)
//    5. q ∨ p   ∨I (4)
//    6. q ∨ p   ∨E (1, 2–3, 4–5)
// ============================================================================
export const orElimWalkthrough: WalkthroughConfig = {
  id: "or-elim",
  ruleName: "OR Elimination (∨E)",
  scenarioTitle: "Membuktikan q ∨ p dari dua kasus p ∨ q",
  source: "soal-pembuktian.md §2 — p ∨ q ⊢ q ∨ p",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Disjungsi p ∨ q",
      title: "Tahu p ∨ q, tapi tidak tahu yang mana",
      description:
        "Kita tahu p ∨ q benar, tetapi tidak tahu apakah p atau q yang benar. Untuk menyimpulkan q ∨ p, kesimpulan itu harus bisa dibuktikan dari kedua kemungkinan.",
      whatChanged: [
        "Premis: p ∨ q.",
        "Target: q ∨ p, apa pun kasusnya.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "1" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 140, y: 150, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Buka dua kasus",
      title: "∨E membuka subproof [p] dan [q]",
      description:
        "∨E memeriksa dua kemungkinan: asumsikan p dan buktikan q ∨ p; asumsikan q dan buktikan q ∨ p. Karena salah satu pasti benar, q ∨ p pasti mengikuti.",
      whatChanged: [
        "Subproof 1: [p] ⊢ q ∨ p.",
        "Subproof 2: [q] ⊢ q ∨ p.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "2 kasus" },
        { id: "aturan", label: "Aturan", value: "∨E (siap)" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 140, y: 150, iconType: "premise", status: "active" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · kasus 1", x: 400, y: 70, iconType: "assumption", status: "active" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · kasus 2", x: 400, y: 230, iconType: "assumption", status: "active" },
      ],
      edges: [
        { id: "e1", from: "p-or-q", to: "assume-p", type: "assume", dashed: true },
        { id: "e2", from: "p-or-q", to: "assume-q", type: "assume", dashed: true },
      ],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Dua subproof selesai",
      title: "Kedua kasus menghasilkan q ∨ p",
      description:
        "Dari [p] kita bentuk q ∨ p lewat ∨I (baris 3). Dari [q] kita bentuk q ∨ p lewat ∨I (baris 5). Kedua jalur bertemu pada formula yang sama.",
      whatChanged: [
        "Baris 3: q ∨ p — alasan ∨I (2).",
        "Baris 5: q ∨ p — alasan ∨I (4).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "3, 5" },
        { id: "aturan", label: "Aturan", value: "∨I" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 140, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · kasus 1", x: 400, y: 70, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · kasus 2", x: 400, y: 230, iconType: "assumption", status: "cached" },
        { id: "qop1", label: "q ∨ p", sublabel: "Baris 3 · dari p", x: 630, y: 70, iconType: "derived", status: "active" },
        { id: "qop2", label: "q ∨ p", sublabel: "Baris 5 · dari q", x: 630, y: 230, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e1", from: "p-or-q", to: "assume-p", type: "assume", dashed: true },
        { id: "e2", from: "p-or-q", to: "assume-q", type: "assume", dashed: true },
        { id: "e3", from: "assume-p", to: "qop1", label: "∨I (2)", type: "infer", animated: true },
        { id: "e4", from: "assume-q", to: "qop2", label: "∨I (4)", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Tutup dengan ∨E",
      title: "∨E menyimpulkan q ∨ p",
      description:
        "Karena q ∨ p terbukti dari p maupun dari q, dan kita tahu p ∨ q benar, maka ∨E menutup kedua subproof dan menyimpulkan q ∨ p (baris 6).",
      whatChanged: [
        "Baris 6: q ∨ p — alasan ∨E (1, 2–3, 4–5).",
        "Kesimpulan tidak bergantung pada sisi mana yang benar.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "6" },
        { id: "aturan", label: "Aturan", value: "∨E" },
      ],
      nodes: [
        { id: "p-or-q", label: "p ∨ q", sublabel: "Premis · baris 1", x: 140, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · kasus 1", x: 400, y: 70, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · kasus 2", x: 400, y: 230, iconType: "assumption", status: "cached" },
        { id: "qop1", label: "q ∨ p", sublabel: "Baris 3 · dari p", x: 630, y: 70, iconType: "derived", status: "cached" },
        { id: "qop2", label: "q ∨ p", sublabel: "Baris 5 · dari q", x: 630, y: 230, iconType: "derived", status: "cached" },
        { id: "qop", label: "q ∨ p", sublabel: "Kesimpulan · baris 6", x: 730, y: 150, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e1", from: "p-or-q", to: "assume-p", type: "assume", dashed: true },
        { id: "e2", from: "p-or-q", to: "assume-q", type: "assume", dashed: true },
        { id: "e3", from: "assume-p", to: "qop1", type: "infer" },
        { id: "e4", from: "assume-q", to: "qop2", type: "infer" },
        { id: "e5", from: "p-or-q", to: "qop", label: "∨E (1, 2–3, 4–5)", type: "infer", animated: true },
        { id: "e6", from: "qop1", to: "qop", type: "infer" },
        { id: "e7", from: "qop2", to: "qop", type: "infer" },
      ],
    },
  ],
};

// ============================================================================
// 5. Implication Elimination (→E) — Modus Ponens
//    Soal: p, p → q, p → (q → r) ⊢ r  (soal-pembuktian.md §3)
//    1. p           Premise
//    2. p → q       Premise
//    3. p → (q → r) Premise
//    4. q           →E (2, 1)
//    5. q → r       →E (3, 1)
//    6. r           →E (5, 4)
// ============================================================================
export const impElimWalkthrough: WalkthroughConfig = {
  id: "imp-elim",
  ruleName: "Implication Elimination (→E)",
  scenarioTitle: "Rantai Modus Ponens menuju r",
  source: "soal-pembuktian.md §3 — p, p → q, p → (q → r) ⊢ r",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Tiga premis",
      title: "Premis p, p → q, dan p → (q → r)",
      description:
        "Kita tahu p benar (baris 1), p → q (baris 2), dan p → (q → r) (baris 3). Dengan p sebagai pemicu, kita bisa menurunkan q lalu r secara berantai.",
      whatChanged: [
        "Premis 1: p.",
        "Premis 2: p → q.",
        "Premis 3: p → (q → r).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "1–3" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p", label: "p", sublabel: "Premis · baris 1", x: 150, y: 60, iconType: "premise", status: "idle" },
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 2", x: 150, y: 150, iconType: "premise", status: "idle" },
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 3", x: 150, y: 240, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Ide →E",
      title: "Modus Ponens memicu rantai",
      description:
        "→E memanfaatkan implikasi: bila antesedennya terpenuhi, konsekuennya wajib mengikuti. Karena p tersedia, kedua implikasi bisa langsung dipicu.",
      whatChanged: [
        "p → q punya anteseden p yang terpenuhi.",
        "p → (q → r) punya anteseden p yang terpenuhi.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "1–3" },
        { id: "aturan", label: "Aturan", value: "→E (siap)" },
      ],
      nodes: [
        { id: "p", label: "p", sublabel: "Premis · baris 1", x: 150, y: 60, iconType: "premise", status: "active" },
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 2", x: 150, y: 150, iconType: "premise", status: "active" },
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 3", x: 150, y: 240, iconType: "premise", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Turunkan q dan q → r",
      title: "→E membuka dua konsekuen",
      description:
        "Dari p → q dan p, →E memberi q (baris 4). Dari p → (q → r) dan p, →E memberi q → r (baris 5). Sekarang r tinggal selangkah lagi.",
      whatChanged: [
        "Baris 4: q — alasan →E (2, 1).",
        "Baris 5: q → r — alasan →E (3, 1).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "4–5" },
        { id: "aturan", label: "Aturan", value: "→E" },
      ],
      nodes: [
        { id: "p", label: "p", sublabel: "Premis · baris 1", x: 150, y: 60, iconType: "premise", status: "cached" },
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 2", x: 150, y: 150, iconType: "premise", status: "cached" },
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 3", x: 150, y: 240, iconType: "premise", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 440, y: 150, iconType: "derived", status: "active" },
        { id: "q-impl-r", label: "q → r", sublabel: "Turunan · baris 5", x: 440, y: 240, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e-q1", from: "p-impl-q", to: "q", label: "→E (2, 1)", type: "infer", animated: true },
        { id: "e-q2", from: "p", to: "q", type: "infer", animated: true },
        { id: "e-qr1", from: "p-impl-qr", to: "q-impl-r", label: "→E (3, 1)", type: "infer", animated: true },
        { id: "e-qr2", from: "p", to: "q-impl-r", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Simpulkan r",
      title: "→E menutup rantai: r",
      description:
        "Dari q → r (baris 5) dan q (baris 4), →E menyimpulkan r (baris 6). Rantai Modus Ponens selesai: p memicu q, lalu q memicu r.",
      whatChanged: [
        "Baris 6: r — alasan →E (5, 4).",
        "Pembuktian selesai: p, p → q, p → (q → r) ⊢ r.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "6" },
        { id: "aturan", label: "Aturan", value: "→E" },
      ],
      nodes: [
        { id: "p", label: "p", sublabel: "Premis · baris 1", x: 150, y: 60, iconType: "premise", status: "cached" },
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 2", x: 150, y: 150, iconType: "premise", status: "cached" },
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 3", x: 150, y: 240, iconType: "premise", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 440, y: 150, iconType: "derived", status: "cached" },
        { id: "q-impl-r", label: "q → r", sublabel: "Turunan · baris 5", x: 440, y: 240, iconType: "derived", status: "cached" },
        { id: "r", label: "r", sublabel: "Kesimpulan · baris 6", x: 680, y: 150, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e-q1", from: "p-impl-q", to: "q", type: "infer" },
        { id: "e-q2", from: "p", to: "q", type: "infer" },
        { id: "e-qr1", from: "p-impl-qr", to: "q-impl-r", type: "infer" },
        { id: "e-qr2", from: "p", to: "q-impl-r", type: "infer" },
        { id: "e-r1", from: "q-impl-r", to: "r", label: "→E (5, 4)", type: "infer", animated: true },
        { id: "e-r2", from: "q", to: "r", type: "infer", animated: true },
      ],
    },
  ],
};

// ============================================================================
// 6. Implication Introduction (→I)
//    Soal: (p ∧ q) → r ⊢ p → (q → r)  (soal-pembuktian.md §3)
//    1. (p ∧ q) → r   Premise
//    2. [p]           Asumsi
//    3.   [q]         Asumsi
//    4.   p ∧ q       ∧I (2, 3)
//    5.   r           →E (1, 4)
//    6. q → r         →I (3–5)
//    7. p → (q → r)   →I (2–6)
// ============================================================================
export const impIntroWalkthrough: WalkthroughConfig = {
  id: "imp-intro",
  ruleName: "Implication Introduction (→I)",
  scenarioTitle: "Membuktikan p → (q → r) dengan dua asumsi",
  source: "soal-pembuktian.md §3 — (p ∧ q) → r ⊢ p → (q → r)",
  legends: [PREMISE, CONCLUSION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Premis implikasi",
      title: "Premis (p ∧ q) → r, target p → (q → r)",
      description:
        "Kita hanya punya satu premis: (p ∧ q) → r. Kesimpulannya berbentuk implikasi bertingkat p → (q → r), sehingga kita perlu membuka asumsi.",
      whatChanged: [
        "Premis: (p ∧ q) → r.",
        "Target: p → (q → r).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "1" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "pandq-impl-r", label: "(p ∧ q) → r", sublabel: "Premis · baris 1", x: 150, y: 150, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Buka asumsi p",
      title: "Asumsikan p (subproof luar)",
      description:
        "Untuk membuktikan p → (q → r), kita asumsikan p (baris 2). Di dalam subproof ini, target kita menjadi q → r — yang juga implikasi, jadi butuh asumsi lagi.",
      whatChanged: [
        "Baris 2: p sebagai asumsi sementara.",
        "Subproof luar terbuka.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "2" },
        { id: "aturan", label: "Aturan", value: "Asumsi" },
      ],
      nodes: [
        { id: "pandq-impl-r", label: "(p ∧ q) → r", sublabel: "Premis · baris 1", x: 150, y: 150, iconType: "premise", status: "idle" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 2", x: 150, y: 60, iconType: "assumption", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "Subproof dalam",
      title: "Asumsikan q, bangun p ∧ q, dapatkan r",
      description:
        "Asumsikan q (baris 3). Dengan ∧I, p dan q membentuk p ∧ q (baris 4). Lalu →E dari (p ∧ q) → r memberi r (baris 5).",
      whatChanged: [
        "Baris 3: q sebagai asumsi (subproof dalam).",
        "Baris 4: p ∧ q — alasan ∧I (2, 3).",
        "Baris 5: r — alasan →E (1, 4).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "3–5" },
        { id: "aturan", label: "Aturan", value: "∧I · →E" },
      ],
      nodes: [
        { id: "pandq-impl-r", label: "(p ∧ q) → r", sublabel: "Premis · baris 1", x: 150, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 2", x: 150, y: 60, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · baris 3", x: 150, y: 240, iconType: "assumption", status: "cached" },
        { id: "p-and-q", label: "p ∧ q", sublabel: "Turunan · baris 4", x: 430, y: 60, iconType: "derived", status: "active" },
        { id: "r", label: "r", sublabel: "Turunan · baris 5", x: 430, y: 240, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e-p", from: "assume-p", to: "p-and-q", label: "∧I (2, 3)", type: "infer", animated: true },
        { id: "e-q", from: "assume-q", to: "p-and-q", label: "∧I (2, 3)", type: "infer", animated: true },
        { id: "e-r1", from: "pandq-impl-r", to: "r", label: "→E (1, 4)", type: "infer", animated: true },
        { id: "e-r2", from: "p-and-q", to: "r", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Tutup dua asumsi",
      title: "→I bersarang: q → r lalu p → (q → r)",
      description:
        "Karena r terbukti dari asumsi q, →I menutup subproof dalam dan menyimpulkan q → r (baris 6). Karena q → r terbukti dari asumsi p, →I menutup subproof luar dan menyimpulkan p → (q → r) (baris 7).",
      whatChanged: [
        "Baris 6: q → r — alasan →I (3–5).",
        "Baris 7: p → (q → r) — alasan →I (2–6).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "1" },
        { id: "baris", label: "Baris", value: "6–7" },
        { id: "aturan", label: "Aturan", value: "→I" },
      ],
      nodes: [
        { id: "pandq-impl-r", label: "(p ∧ q) → r", sublabel: "Premis · baris 1", x: 150, y: 150, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 2", x: 150, y: 60, iconType: "assumption", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · baris 3", x: 150, y: 240, iconType: "assumption", status: "cached" },
        { id: "p-and-q", label: "p ∧ q", sublabel: "Turunan · baris 4", x: 430, y: 60, iconType: "derived", status: "cached" },
        { id: "r", label: "r", sublabel: "Turunan · baris 5", x: 430, y: 240, iconType: "derived", status: "cached" },
        { id: "q-impl-r", label: "q → r", sublabel: "Turunan · baris 6", x: 640, y: 240, iconType: "derived", status: "cached" },
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Kesimpulan · baris 7", x: 640, y: 60, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e-p", from: "assume-p", to: "p-and-q", type: "infer" },
        { id: "e-q", from: "assume-q", to: "p-and-q", type: "infer" },
        { id: "e-r1", from: "pandq-impl-r", to: "r", type: "infer" },
        { id: "e-r2", from: "p-and-q", to: "r", type: "infer" },
        { id: "e-close-q", from: "assume-q", to: "q-impl-r", label: "→I (tutup)", type: "close", dashed: true, animated: true },
        { id: "e-close-p", from: "assume-p", to: "p-impl-qr", label: "→I (tutup)", type: "close", dashed: true, animated: true },
      ],
    },
  ],
};

// ============================================================================
// 7. Negation Introduction (¬I)
//    Soal: p → q, ¬q ⊢ ¬p  (Modus Tollens, soal-pembuktian.md §7)
//    1. p → q   Premise
//    2. ¬q      Premise
//    3. [p]     Asumsi
//    4. q       →E (1, 3)
//    5. ⊥       ¬E (4, 2)
//    6. ¬p      ¬I (3–5)
// ============================================================================
export const negIntroWalkthrough: WalkthroughConfig = {
  id: "neg-intro",
  ruleName: "Negation Introduction (¬I)",
  scenarioTitle: "Modus Tollens: membuktikan ¬p lewat kontradiksi",
  source: "soal-pembuktian.md §7 — Modus Tollens: p → q, ¬q ⊢ ¬p",
  legends: [PREMISE, CONCLUSION, CONTRADICTION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Premis & target ¬p",
      title: "Premis p → q dan ¬q, target ¬p",
      description:
        "Kita tahu p → q (baris 1) dan ¬q (baris 2). Targetnya negasi ¬p. Karena ¬q menolak konsekuen, kita akan menunjukkan bahwa p mustahil.",
      whatChanged: [
        "Premis 1: p → q.",
        "Premis 2: ¬q.",
        "Target: ¬p.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "1–2" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 1", x: 140, y: 80, iconType: "premise", status: "idle" },
        { id: "notq", label: "¬q", sublabel: "Premis · baris 2", x: 140, y: 220, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Asumsikan p",
      title: "Buka asumsi p untuk mencari konflik",
      description:
        "Untuk membuktikan ¬p, kita asumsikan p (baris 3). Jika p memunculkan kontradiksi, maka p tidak mungkin benar dan ¬p disimpulkan.",
      whatChanged: [
        "Baris 3: p sebagai asumsi sementara.",
        "Strategi: cari kontradiksi dari asumsi p.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "3" },
        { id: "aturan", label: "Aturan", value: "Asumsi" },
      ],
      nodes: [
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 1", x: 140, y: 80, iconType: "premise", status: "idle" },
        { id: "notq", label: "¬q", sublabel: "Premis · baris 2", x: 140, y: 220, iconType: "premise", status: "idle" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 3", x: 140, y: 150, iconType: "assumption", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "q lalu ⊥",
      title: "Asumsi p menurunkan q, lalu kontradiksi",
      description:
        "Dari p → q dan asumsi p, →E memberi q (baris 4). Namun premis menyatakan ¬q. q dan ¬q tidak mungkin sama-sama benar, sehingga ¬E menandai kontradiksi ⊥ (baris 5).",
      whatChanged: [
        "Baris 4: q — alasan →E (1, 3).",
        "Baris 5: ⊥ — alasan ¬E (4, 2).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "4–5" },
        { id: "aturan", label: "Aturan", value: "→E · ¬E" },
      ],
      nodes: [
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 1", x: 140, y: 80, iconType: "premise", status: "cached" },
        { id: "notq", label: "¬q", sublabel: "Premis · baris 2", x: 140, y: 220, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 3", x: 140, y: 150, iconType: "assumption", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 420, y: 80, iconType: "derived", status: "active" },
        { id: "bot", label: "⊥", sublabel: "Kontradiksi · baris 5", x: 420, y: 220, iconType: "contradiction", status: "warning" },
      ],
      edges: [
        { id: "e-q1", from: "p-impl-q", to: "q", label: "→E (1, 3)", type: "infer", animated: true },
        { id: "e-q2", from: "assume-p", to: "q", type: "infer", animated: true },
        { id: "e-bot1", from: "q", to: "bot", label: "¬E (4, 2)", type: "infer", animated: true },
        { id: "e-bot2", from: "notq", to: "bot", label: "¬E (4, 2)", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "Tutup dengan ¬I",
      title: "¬I: tutup asumsi, simpulkan ¬p",
      description:
        "Karena asumsi p menghasilkan kontradiksi ⊥, ¬I menutup subproof dan menyimpulkan ¬p (baris 6). Inilah pola Modus Tollens yang sah.",
      whatChanged: [
        "Baris 6: ¬p — alasan ¬I (3–5), tutup asumsi.",
        "Pembuktian selesai: p → q, ¬q ⊢ ¬p.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "2" },
        { id: "baris", label: "Baris", value: "6" },
        { id: "aturan", label: "Aturan", value: "¬I" },
      ],
      nodes: [
        { id: "p-impl-q", label: "p → q", sublabel: "Premis · baris 1", x: 140, y: 80, iconType: "premise", status: "cached" },
        { id: "notq", label: "¬q", sublabel: "Premis · baris 2", x: 140, y: 220, iconType: "premise", status: "cached" },
        { id: "assume-p", label: "[p]", sublabel: "Asumsi · baris 3", x: 140, y: 150, iconType: "assumption", status: "cached" },
        { id: "q", label: "q", sublabel: "Turunan · baris 4", x: 420, y: 80, iconType: "derived", status: "cached" },
        { id: "bot", label: "⊥", sublabel: "Kontradiksi · baris 5", x: 420, y: 220, iconType: "contradiction", status: "warning" },
        { id: "notp", label: "¬p", sublabel: "Kesimpulan · baris 6", x: 680, y: 150, iconType: "conclusion", status: "active" },
      ],
      edges: [
        { id: "e-q1", from: "p-impl-q", to: "q", type: "infer" },
        { id: "e-q2", from: "assume-p", to: "q", type: "infer" },
        { id: "e-bot1", from: "q", to: "bot", type: "infer" },
        { id: "e-bot2", from: "notq", to: "bot", type: "infer" },
        { id: "e-close", from: "assume-p", to: "notp", label: "¬I (tutup)", type: "close", dashed: true, animated: true },
      ],
    },
  ],
};

// ============================================================================
// 8. Negation Elimination (¬E)
//    Soal: p → (q → r), p, ¬r ⊢ ¬q  (soal-pembuktian.md §8)
//    Langkah ¬E terjadi pada baris 7: r dan ¬r menghasilkan ⊥.
//    1. p → (q → r)   Premise
//    2. p             Premise
//    3. ¬r            Premise
//    4. q → r         →E (1, 2)
//    5. [q]           Asumsi
//    6. r             →E (4, 5)
//    7. ⊥             ¬E (6, 3)
// ============================================================================
export const negElimWalkthrough: WalkthroughConfig = {
  id: "neg-elim",
  ruleName: "Negation Elimination (¬E)",
  scenarioTitle: "Menandai kontradiksi ⊥ dari r dan ¬r",
  source: "soal-pembuktian.md §8 — p → (q → r), p, ¬r ⊢ ¬q (langkah ¬E baris 7)",
  legends: [PREMISE, CONTRADICTION],
  steps: [
    {
      stepNumber: 1,
      phase: "PROBLEM",
      shortTitle: "Menuju konflik",
      title: "Premis p → (q → r), p, dan ¬r",
      description:
        "Kita memiliki p → (q → r) (baris 1), p (baris 2), dan ¬r (baris 3). Dalam pembuktian ini, ¬E akan dipakai saat r dan ¬r saling bertabrakan.",
      whatChanged: [
        "Premis 1: p → (q → r).",
        "Premis 2: p.",
        "Premis 3: ¬r.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "1–3" },
        { id: "aturan", label: "Aturan", value: "—" },
      ],
      nodes: [
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 1", x: 160, y: 70, iconType: "premise", status: "idle" },
        { id: "p", label: "p", sublabel: "Premis · baris 2", x: 160, y: 150, iconType: "premise", status: "idle" },
        { id: "notr", label: "¬r", sublabel: "Premis · baris 3", x: 160, y: 230, iconType: "premise", status: "idle" },
      ],
      edges: [],
    },
    {
      stepNumber: 2,
      phase: "CONCEPT",
      shortTitle: "Ide ¬E",
      title: "¬E menandai pasangan yang bertentangan",
      description:
        "¬E menyatakan: dari P dan ¬P kita boleh menyimpulkan ⊥. Untuk memakainya, kita perlu menghadirkan r (dari asumsi q) sehingga bertabrakan dengan premis ¬r.",
      whatChanged: [
        "¬E butuh sepasang formula P dan ¬P.",
        "Di sini pasangannya: r (dari asumsi q) dan ¬r (premis).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "4–6" },
        { id: "aturan", label: "Aturan", value: "→E (siap)" },
      ],
      nodes: [
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 1", x: 160, y: 70, iconType: "premise", status: "active" },
        { id: "p", label: "p", sublabel: "Premis · baris 2", x: 160, y: 150, iconType: "premise", status: "active" },
        { id: "notr", label: "¬r", sublabel: "Premis · baris 3", x: 160, y: 230, iconType: "premise", status: "active" },
      ],
      edges: [],
    },
    {
      stepNumber: 3,
      phase: "SOLUTION",
      shortTitle: "r dan ¬r bertemu",
      title: "→E menurunkan r dari asumsi q",
      description:
        "Dari p → (q → r) dan p, →E memberi q → r (baris 4). Asumsikan q (baris 5), lalu →E memberi r (baris 6). Kini r siap bertabrakan dengan ¬r.",
      whatChanged: [
        "Baris 4: q → r — alasan →E (1, 2).",
        "Baris 5: [q] asumsi sementara.",
        "Baris 6: r — alasan →E (4, 5).",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "4–6" },
        { id: "aturan", label: "Aturan", value: "→E" },
      ],
      nodes: [
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 1", x: 160, y: 70, iconType: "premise", status: "cached" },
        { id: "p", label: "p", sublabel: "Premis · baris 2", x: 160, y: 150, iconType: "premise", status: "cached" },
        { id: "notr", label: "¬r", sublabel: "Premis · baris 3", x: 160, y: 230, iconType: "premise", status: "cached" },
        { id: "q-impl-r", label: "q → r", sublabel: "Turunan · baris 4", x: 430, y: 70, iconType: "derived", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · baris 5", x: 430, y: 150, iconType: "assumption", status: "cached" },
        { id: "r", label: "r", sublabel: "Turunan · baris 6", x: 430, y: 230, iconType: "derived", status: "active" },
      ],
      edges: [
        { id: "e-qr1", from: "p-impl-qr", to: "q-impl-r", label: "→E (1, 2)", type: "infer", animated: true },
        { id: "e-qr2", from: "p", to: "q-impl-r", type: "infer", animated: true },
        { id: "e-r1", from: "q-impl-r", to: "r", label: "→E (4, 5)", type: "infer", animated: true },
        { id: "e-r2", from: "assume-q", to: "r", type: "infer", animated: true },
      ],
    },
    {
      stepNumber: 4,
      phase: "RECAP",
      shortTitle: "¬E: simpulkan ⊥",
      title: "r dan ¬r menghasilkan kontradiksi ⊥",
      description:
        "Dengan ¬E, pasangan r (baris 6) dan ¬r (baris 3) menyimpulkan ⊥ (baris 7). Langkah berikutnya adalah ¬I untuk menutup asumsi q dan menyimpulkan ¬q.",
      whatChanged: [
        "Baris 7: ⊥ — alasan ¬E (6, 3).",
        "⊥ menjadi bahan ¬I: tutup asumsi q → ¬q.",
      ],
      metrics: [
        { id: "premis", label: "Premis", value: "3" },
        { id: "baris", label: "Baris", value: "7" },
        { id: "aturan", label: "Aturan", value: "¬E" },
      ],
      nodes: [
        { id: "p-impl-qr", label: "p → (q → r)", sublabel: "Premis · baris 1", x: 160, y: 70, iconType: "premise", status: "cached" },
        { id: "p", label: "p", sublabel: "Premis · baris 2", x: 160, y: 150, iconType: "premise", status: "cached" },
        { id: "notr", label: "¬r", sublabel: "Premis · baris 3", x: 160, y: 230, iconType: "premise", status: "cached" },
        { id: "q-impl-r", label: "q → r", sublabel: "Turunan · baris 4", x: 430, y: 70, iconType: "derived", status: "cached" },
        { id: "assume-q", label: "[q]", sublabel: "Asumsi · baris 5", x: 430, y: 150, iconType: "assumption", status: "cached" },
        { id: "r", label: "r", sublabel: "Turunan · baris 6", x: 430, y: 230, iconType: "derived", status: "cached" },
        { id: "bot", label: "⊥", sublabel: "Kontradiksi · baris 7", x: 680, y: 230, iconType: "contradiction", status: "warning" },
      ],
      edges: [
        { id: "e-qr1", from: "p-impl-qr", to: "q-impl-r", type: "infer" },
        { id: "e-qr2", from: "p", to: "q-impl-r", type: "infer" },
        { id: "e-r1", from: "q-impl-r", to: "r", type: "infer" },
        { id: "e-r2", from: "assume-q", to: "r", type: "infer" },
        { id: "e-bot1", from: "r", to: "bot", label: "¬E (6, 3)", type: "infer", animated: true },
        { id: "e-bot2", from: "notr", to: "bot", label: "¬E (6, 3)", type: "infer", animated: true },
      ],
    },
  ],
};

// Kumpulan seluruh walkthrough Sesi 7 (urutan sesuai ringkasan aturan).
export const sessionSevenWalkthroughs: WalkthroughConfig[] = [
  andIntroWalkthrough,
  andElimWalkthrough,
  orIntroWalkthrough,
  orElimWalkthrough,
  impElimWalkthrough,
  impIntroWalkthrough,
  negIntroWalkthrough,
  negElimWalkthrough,
];
