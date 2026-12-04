import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "~/lib/utils";
import { FRAME_RULES, type FrameLine, type FrameProof } from "./nd-frames-data";

type TreeNode =
  | { type: "line"; line: FrameLine }
  | { type: "box"; id: string; first: number; last: number; children: TreeNode[] };

/** Kelompokkan baris berurutan dengan id kotak yang sama menjadi kotak bersarang. */
function buildTree(lines: FrameLine[], depth = 0): TreeNode[] {
  const out: TreeNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.scopes.length > depth) {
      const id = line.scopes[depth];
      let j = i;
      while (j < lines.length && lines[j].scopes[depth] === id) j++;
      const group = lines.slice(i, j);
      out.push({
        type: "box",
        id,
        first: group[0].n,
        last: group[group.length - 1].n,
        children: buildTree(group, depth + 1),
      });
      i = j;
    } else {
      out.push({ type: "line", line });
      i++;
    }
  }
  return out;
}

const AUTOPLAY_MS = 2500;
const FADE = { duration: 0.15 };

export default function NaturalDeductionFrames({ proof }: { proof: FrameProof }) {
  const { lines } = proof;
  const total = lines.length;
  const [step, setStep] = useState(0);
  const [playRequested, setPlaying] = useState(false);
  const [pinned, setPinned] = useState<number | null>(null);
  // Otomatis berhenti di langkah terakhir tanpa setState di dalam effect.
  const playing = playRequested && step < total;

  const tree = useMemo(() => buildTree(lines), [lines]);
  const lastPremise = useMemo(
    () => lines.filter((l) => l.kind === "premise").at(-1)?.n ?? 0,
    [lines],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setStep((s) => Math.min(s + 1, total)), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, step, total]);

  const go = (next: number) => {
    setPinned(null);
    setStep(Math.max(0, Math.min(total, next)));
  };
  const onArrowKeys = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(step + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(step - 1);
    }
  };

  const current = step > 0 ? lines[step - 1] : null;
  const focus = pinned != null ? lines[pinned - 1] : current;
  const refSet = new Set(focus?.refs ?? []);
  const done = step === total;

  const usage = useMemo(() => {
    const map = new Map<string, number>();
    for (const l of lines.slice(0, step)) map.set(l.kind, (map.get(l.kind) ?? 0) + 1);
    return map;
  }, [lines, step]);
  // Hanya aturan yang memang dipakai soal ini yang dihitung sebagai target.
  const needed = useMemo(() => new Set<string>(lines.map((l) => l.kind)), [lines]);
  const neededCount = FRAME_RULES.filter((r) => needed.has(r.key)).length;
  const usedCount = FRAME_RULES.filter((r) => usage.has(r.key)).length;

  const changes: string[] = [];
  if (current) {
    if (current.kind === "assume") changes.push(`Kotak dibuka: asumsi ${current.formula}`);
    for (const [a, b] of current.discharges ?? []) changes.push(`Kotak ${a}–${b} ditutup`);
    changes.push(`+ Baris ${current.n}: ${current.formula}`);
  }

  const renderLine = (line: FrameLine): ReactNode => {
    const shown = line.n <= step;
    const isCurrent = line.n === focus?.n;
    const isRef = refSet.has(line.n);
    const isBottom = line.formula === "⊥";
    const barAfter = line.kind === "assume" || line.n === lastPremise;
    return (
      <div key={line.n}>
        <button
          type="button"
          disabled={!shown}
          onClick={() => setPinned((p) => (p === line.n ? null : line.n))}
          aria-label={shown ? `Baris ${line.n}: ${line.formula}, ${line.rule}` : `Baris ${line.n} belum muncul`}
          className={cn(
            "flex min-h-10 w-full items-center gap-3 rounded px-2 text-left transition-colors duration-150",
            shown ? "cursor-pointer hover:bg-black/[0.03]" : "cursor-default",
            isCurrent && "bg-[#e3f1e8] ring-1 ring-[#7bbf97]",
            isRef && !isCurrent && "bg-[#fdf0cf] ring-1 ring-[#e2b64f]",
          )}
        >
          {/* Nomor baris diletakkan absolut terhadap kanvas, jadi selalu sejajar di kolom kiri. */}
          <span className="absolute left-0 w-8 text-right font-mono text-xs text-[#93a198]">{line.n}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={shown ? "f" : "q"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={FADE}
              className={cn(
                "font-mono text-[15px]",
                !shown && "text-[#c3ccc6]",
                shown && (isBottom ? "font-bold text-[#c0392b]" : "text-[#17231e]"),
              )}
            >
              {shown ? line.formula : "?"}
            </motion.span>
          </AnimatePresence>
          <span
            className={cn(
              "ml-auto shrink-0 whitespace-nowrap font-mono text-[12px]",
              shown ? "text-[#5c6b62]" : "text-[#c3ccc6]",
            )}
          >
            {shown ? line.rule : "?"}
          </span>
        </button>
        {barAfter && (
          <motion.div
            initial={false}
            animate={{ width: shown ? 112 : 40, opacity: shown ? 1 : 0.35 }}
            transition={{ duration: 0.3 }}
            className="ml-2 h-[2px] bg-[#17231e]"
          />
        )}
      </div>
    );
  };

  const renderNodes = (nodes: TreeNode[]): ReactNode =>
    nodes.map((node) => {
      if (node.type === "line") return renderLine(node.line);
      const notStarted = step < node.first;
      const closed = step > node.last;
      const open = !notStarted && !closed;
      return (
        <motion.div
          key={node.id}
          initial={false}
          animate={{
            borderColor: open ? "#2f8f5b" : closed ? "#b5bfb8" : "#d6ddd8",
            backgroundColor: open ? "rgba(47,143,91,0.05)" : closed ? "rgba(0,0,0,0.02)" : "rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.3 }}
          className={cn("my-2 rounded-md border-2 py-1 pl-2 pr-1", notStarted && "border-dashed")}
        >
          <div className="mb-0.5 flex items-center gap-2 px-2 font-mono text-[10px] font-semibold tracking-wider">
            <span className={open ? "text-[#2f8f5b]" : "text-[#a3aea7]"}>
              {notStarted ? "KOTAK ASUMSI" : open ? "KOTAK TERBUKA" : "KOTAK DITUTUP"}
            </span>
            <span className="text-[#b9c3bc]">
              baris {node.first}–{node.last}
            </span>
          </div>
          {renderNodes(node.children)}
        </motion.div>
      );
    });

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden rounded-xl border border-[#d7e1d4] bg-white shadow-sm">
        {/* Header kontrol */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6ebe4] bg-[#f6f8f3] px-4 py-3">
          <div>
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-[#619277]">
              NATURAL DEDUCTION · KOTAK FITCH
            </div>
            <div className="text-sm font-semibold text-[#17231e]">{proof.label}</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (done) go(0);
                setPlaying(!playing);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#255a43] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#1d4836]"
            >
              {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Jeda" : "Putar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                go(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#cfd9cc] px-3 py-1.5 text-sm font-semibold text-[#255a43] hover:bg-white"
            >
              <RotateCcw size={14} /> Ulang
            </button>
          </div>
        </div>

        {/* Soal dan status */}
        <div className="grid gap-4 border-b border-[#e6ebe4] px-4 py-4 md:grid-cols-[1fr_auto]">
          <div>
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-[#8b9a90]">SOAL</div>
            <p className="mt-1 text-[14.5px] text-[#3d4b43]">Buktikan dengan natural deduction:</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[14px]">
              {proof.premises.map((p) => (
                <span key={p} className="rounded border border-[#d7e1d4] bg-[#fbfaf4] px-2 py-0.5">
                  {p}
                </span>
              ))}
              <span className="px-1 text-lg text-[#255a43]">⊢</span>
              <motion.span
                animate={{
                  backgroundColor: done ? "#dff3e6" : "#fff7e0",
                  borderColor: done ? "#2f8f5b" : "#e2b64f",
                }}
                className="inline-flex items-center gap-1.5 rounded border-2 px-2 py-0.5 font-semibold"
              >
                {proof.goal}
                <AnimatePresence>
                  {done && (
                    <motion.span
                      initial={{ scale: 1.8, rotate: -20, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="inline-flex"
                    >
                      <Check size={16} className="text-[#2f8f5b]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.span>
            </div>
          </div>
          <div className="flex items-end gap-4 font-mono text-xs text-[#5c6b62] md:flex-col md:items-end md:gap-1">
            <span>
              Langkah <b className="text-[#17231e]">{step}</b>/{total}
            </span>
            <span>
              Aturan terpakai <b className={usedCount === neededCount ? "text-[#2f8f5b]" : "text-[#17231e]"}>{usedCount}</b>/
              {neededCount}
            </span>
          </div>
        </div>

        {/* Legenda dan papan aturan */}
        <div className="border-b border-[#e6ebe4] px-4 py-3">
          <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#5c6b62]">
            <span className="inline-flex items-center gap-1.5">
              <i className="h-3 w-3 rounded-sm border-2 border-[#2f8f5b] bg-[#2f8f5b]/10" /> kotak terbuka
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="h-3 w-3 rounded-sm border-2 border-[#b5bfb8]" /> kotak ditutup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <i className="h-3 w-3 rounded-sm bg-[#fdf0cf] ring-1 ring-[#e2b64f]" /> baris yang dirujuk
            </span>
            <span className="inline-flex items-center gap-1.5">
              <b className="font-mono text-[#c0392b]">⊥</b> kontradiksi
            </span>
            <span className="hidden sm:inline">Klik baris untuk melihat rujukannya.</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-9">
            {FRAME_RULES.map((r) => {
              const count = usage.get(r.key) ?? 0;
              const active = focus?.kind === r.key;
              const inProof = needed.has(r.key);
              return (
                <motion.div
                  key={r.key}
                  title={`${r.name}: ${r.form}`}
                  animate={{ scale: active ? 1.06 : 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className={cn(
                    "relative rounded-md border px-1 py-1.5 text-center transition-colors duration-150",
                    active
                      ? "border-[#e2b64f] bg-[#fff7e0]"
                      : count > 0
                        ? "border-[#9fcdb1] bg-[#e9f5ee]"
                        : inProof
                          ? "border-[#e1e6df] bg-white"
                          : "border-dashed border-[#eceee9] bg-white opacity-50",
                  )}
                >
                  <div className={cn("font-mono text-sm font-bold", count > 0 ? "text-[#255a43]" : "text-[#b0bab3]")}>
                    {r.symbol}
                  </div>
                  <div className="font-mono text-[10px] text-[#8b9a90]">
                    {count > 0 ? `×${count}` : inProof ? "—" : "tidak dipakai"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Kanvas bukti */}
        <div className="relative px-4 py-4 pl-12">{renderNodes(tree)}</div>

        {/* Narasi */}
        <div className="border-t border-[#e6ebe4] bg-[#fbfaf4] px-4 py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={focus?.n ?? 0}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={FADE}
            >
              <div className="text-sm font-semibold text-[#17231e]">
                {focus ? `Baris ${focus.n} · ${focus.title}` : proof.intro.title}
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-[#4a5a50]">
                {focus ? focus.narration : proof.intro.narration}
              </p>
              {pinned != null && (
                <p className="mt-1 text-[12px] text-[#a07a1c]">Menampilkan baris yang diklik. Klik lagi untuk kembali.</p>
              )}
            </motion.div>
          </AnimatePresence>
          {changes.length > 0 && (
            <div className="mt-3">
              <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">YANG BERUBAH</div>
              <ul className="mt-1 space-y-0.5 font-mono text-[12px] text-[#3d4b43]">
                {changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Kontrol langkah */}
        <div className="flex items-center justify-between gap-3 border-t border-[#e6ebe4] px-4 py-3">
          <button
            type="button"
            onClick={() => go(step - 1)}
            onKeyDown={onArrowKeys}
            disabled={step === 0}
            className="inline-flex items-center gap-1 rounded-md border border-[#cfd9cc] px-3 py-1.5 text-sm font-semibold text-[#255a43] disabled:opacity-40"
          >
            <ChevronLeft size={15} /> Kembali
          </button>
          <div className="hidden flex-wrap justify-center gap-1 sm:flex">
            {Array.from({ length: total + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ke langkah ${i}`}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-150",
                  i === step ? "w-5 bg-[#255a43]" : i < step ? "w-2 bg-[#9fcdb1]" : "w-2 bg-[#dfe5dc]",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(step + 1)}
            onKeyDown={onArrowKeys}
            disabled={done}
            className="inline-flex items-center gap-1 rounded-md bg-[#255a43] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-40"
          >
            Lanjut <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
