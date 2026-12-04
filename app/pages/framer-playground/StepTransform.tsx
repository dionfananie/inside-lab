import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "framer-motion";
import { Check, ChevronRight, Lightbulb, RotateCcw, Sparkles, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { cn } from "~/lib/utils";
import { LAWS, type LawKey, type TransformPuzzle } from "./transform-data";

/* ---------- Token formula yang "dibawa" antar langkah ----------
   Setiap langkah dipecah menjadi token. Token yang sama dengan langkah sebelumnya
   (dicocokkan lewat LCS) memakai id yang sama, sehingga Framer Motion bisa
   menggesernya ke posisi baru, sementara token baru muncul dan token lama hilang. */

type Token = { id: string; t: string; fresh: boolean; leaving: boolean };

const TOKEN_RE = /[A-Z]|¬|∧|∨|→|↔|\(|\)/g;
const BINARY = new Set(["∧", "∨", "→", "↔"]);

function tokenize(formula: string): string[] {
  return formula.match(TOKEN_RE) ?? [];
}

/** Pasangan indeks (lama → baru) dari longest common subsequence. */
function lcsMatch(a: string[], b: string[]): Map<number, number> {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const pairs = new Map<number, number>();
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      pairs.set(j, i);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return pairs;
}

function buildStages(formulas: string[]): Token[][] {
  let counter = 0;
  const stages: Token[][] = [];
  formulas.forEach((formula, s) => {
    const toks = tokenize(formula);
    const prev = stages[s - 1];
    const match = prev ? lcsMatch(prev.map((p) => p.t), toks) : new Map<number, number>();
    stages.push(
      toks.map((t, j) => {
        const from = match.get(j);
        return { id: from != null && prev ? prev[from].id : `k${counter++}`, t, fresh: s > 0 && from == null, leaving: false };
      }),
    );
    if (prev) {
      const kept = new Set(match.values());
      prev.forEach((tok, i) => {
        tok.leaving = !kept.has(i);
      });
    }
  });
  return stages;
}

const starsFor = (mistakes: number) => Math.max(3 - mistakes, 1);

export default function StepTransform({ puzzles }: { puzzles: TransformPuzzle[] }) {
  const [pIndex, setPIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(false);
  const [wrong, setWrong] = useState<{ key: LawKey | null; n: number }>({ key: null, n: 0 });
  const [solved, setSolved] = useState<Record<string, number>>({});

  const puzzle = puzzles[pIndex];
  const stages = useMemo(() => buildStages([puzzle.start, ...puzzle.steps.map((s) => s.formula)]), [puzzle]);
  const total = puzzle.steps.length;
  const done = step === total;
  const tokens = stages[step];
  const expected = done ? null : puzzle.steps[step].law;

  const openPuzzle = (i: number) => {
    setPIndex(i);
    setStep(0);
    setMistakes(0);
    setHint(false);
    setWrong({ key: null, n: 0 });
  };

  const apply = (law: LawKey) => {
    if (done) return;
    if (law !== expected) {
      setMistakes((m) => m + 1);
      setHint(true);
      setWrong((w) => ({ key: law, n: w.n + 1 }));
      return;
    }
    const next = step + 1;
    setStep(next);
    setHint(false);
    setWrong({ key: null, n: 0 });
    if (next === total) setSolved((s) => ({ ...s, [puzzle.id]: starsFor(mistakes) }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden rounded-xl border border-[#d6dcef] bg-[#f7f8fd] shadow-sm">
        {/* Tab puzzle */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#e1e5f3] bg-white px-3 py-2">
          <span className="mr-2 font-mono text-[10.5px] font-semibold tracking-wider text-[#5b67a6]">KE CNF ·</span>
          {puzzles.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => openPuzzle(i)}
              className={cn(
                "relative rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors",
                i === pIndex ? "text-[#1d2554]" : "text-[#7a83b0] hover:text-[#1d2554]",
              )}
            >
              {i === pIndex && (
                <motion.span layoutId="transform-tab" className="absolute inset-0 rounded-md bg-[#e8ebfa]" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
              )}
              <span className="relative inline-flex items-center gap-1">
                {solved[p.id] != null && <Check size={13} className="text-[#2f8f5b]" />}
                {p.title}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-0 md:grid-cols-[1fr_250px]">
          <div className="p-4 sm:p-6">
            {/* Panggung formula */}
            <div className="flex items-center justify-between font-mono text-[11px] text-[#7a83b0]">
              <span>
                Langkah {step}/{total}
              </span>
              <span>
                Target: <b className="text-[#1d2554]">CNF</b> (konjungsi dari klausa ∨)
              </span>
            </div>
            <div className="relative mt-3 flex min-h-[132px] items-center justify-center rounded-xl border border-[#e1e5f3] bg-white px-4 py-8">
              <LayoutGroup id={puzzle.id}>
                <div className="flex flex-wrap items-center justify-center font-mono text-[26px] leading-none text-[#1d2554] sm:text-[32px]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {tokens.map((tok) => (
                      <motion.span
                        key={tok.id}
                        layout="position"
                        initial={{ opacity: 0, y: 14, color: "#2f8f5b" }}
                        animate={{ opacity: 1, y: 0, color: tok.fresh ? ["#2f8f5b", "#2f8f5b", "#1d2554"] : "#1d2554" }}
                        exit={{ opacity: 0, y: -14, scale: 0.6, color: "#d0503f" }}
                        transition={{ duration: 0.4, color: { duration: 1.4 } }}
                        className={cn(
                          "relative inline-block",
                          BINARY.has(tok.t) && "mx-2",
                          hint && tok.leaving && "rounded bg-[#fff1cc] shadow-[inset_0_-3px_0_#e2b64f]",
                        )}
                      >
                        {tok.t}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </LayoutGroup>
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ scale: 0, rotate: -25 }}
                    animate={{ scale: 1, rotate: -8 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.3 }}
                    className="absolute top-2 right-3 rounded-md border-2 border-[#2f8f5b] px-2 py-0.5 font-mono text-[12px] font-bold text-[#2f8f5b]"
                  >
                    CNF ✓
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Narasi langkah */}
            <div className="mt-3 min-h-[48px] text-[14px] text-[#4a5280]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${puzzle.id}-${step}-${hint}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-start gap-2"
                >
                  {hint && !done ? (
                    <>
                      <Lightbulb size={16} className="mt-0.5 shrink-0 text-[#c9962a]" />
                      <span>
                        Belum tepat. Bagian yang disorot kuning adalah bagian yang harus berubah di langkah ini. Hukum mana
                        yang cocok dengan bentuknya?
                      </span>
                    </>
                  ) : step > 0 ? (
                    <span>{puzzle.steps[step - 1].note}</span>
                  ) : (
                    <span>Pilih hukum ekuivalensi yang tepat untuk langkah pertama.</span>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Dek hukum */}
            {done ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#bfe0cb] bg-[#eef8f1] px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.5 + i * 0.12 }}
                      >
                        <Star size={20} className={i < starsFor(mistakes) ? "fill-[#f0b429] text-[#f0b429]" : "text-[#c9d3cc]"} />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-1 text-[13px] text-[#2c5a40]">
                    Selesai dalam {total} langkah{mistakes > 0 ? `, ${mistakes} kali salah pilih` : " tanpa salah"}.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openPuzzle(pIndex)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#9fcdb1] px-3 py-1.5 text-sm font-semibold text-[#255a43]"
                  >
                    <RotateCcw size={14} /> Ulang
                  </button>
                  {pIndex + 1 < puzzles.length && (
                    <button
                      type="button"
                      onClick={() => openPuzzle(pIndex + 1)}
                      className="inline-flex items-center gap-1 rounded-md bg-[#255a43] px-3 py-1.5 text-sm font-semibold text-white"
                    >
                      Puzzle berikutnya <ChevronRight size={15} />
                    </button>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LAWS.map((law) => {
                  const shaking = wrong.key === law.key;
                  return (
                    <motion.button
                      key={shaking ? `${law.key}-${wrong.n}` : law.key}
                      type="button"
                      onClick={() => apply(law.key)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.96 }}
                      animate={shaking ? { x: [0, -7, 7, -4, 4, 0], borderColor: ["#e0645c", "#e0645c", "#d6dcef"] } : { x: 0 }}
                      transition={{ duration: 0.4 }}
                      className="rounded-lg border border-[#d6dcef] bg-white px-3 py-2 text-left shadow-[0_1px_0_#d6dcef] hover:border-[#8e9ad6]"
                    >
                      <div className="text-[13px] font-semibold text-[#1d2554]">{law.name}</div>
                      <div className="mt-0.5 font-mono text-[11.5px] text-[#6b74a3]">{law.form}</div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Riwayat langkah */}
          <aside className="hidden border-l border-[#e1e5f3] bg-white p-4 md:block">
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-[#7a83b0]">RIWAYAT</div>
            <ol className="mt-3 space-y-2">
              <li className="font-mono text-[12.5px] text-[#1d2554]">{puzzle.start}</li>
              <AnimatePresence initial={false}>
                {puzzle.steps.slice(0, step).map((s, i) => (
                  <motion.li
                    key={`${puzzle.id}-${i}`}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-1 text-[11px] text-[#5b67a6]">
                      <Sparkles size={11} /> {LAWS.find((l) => l.key === s.law)?.name}
                    </div>
                    <div className="font-mono text-[12.5px] text-[#1d2554]">≡ {s.formula}</div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </aside>
        </div>
      </div>
    </MotionConfig>
  );
}
