import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, type PanInfo } from "framer-motion";
import { Check, GripVertical, RotateCcw, Star, Timer, X } from "lucide-react";

export interface MatchPair {
  id: string;
  name: string;
  formula: string;
}

interface MatchingGameProps {
  pairs: MatchPair[];
  eyebrow: string;
  heading: string;
  ariaLabel: string;
  /** Sebutan untuk item di kiri, mis. "hukum" atau "connective". */
  itemNoun: string;
  /** Sebutan untuk kartu di kanan, mis. "formula" atau "simbol". */
  cardNoun: string;
}

type Feedback = { tone: "correct" | "wrong" | "info"; text: string };

/** Acak deterministik agar hasil render server dan browser sama. */
function seededShuffle<T>(items: T[], seed: number): T[] {
  const result = [...items];
  let s = seed;
  const random = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function starCount(mistakes: number) {
  if (mistakes === 0) return 3;
  if (mistakes <= 3) return 2;
  return 1;
}

export default function MatchingGame({ pairs, eyebrow, heading, ariaLabel, itemNoun, cardNoun }: MatchingGameProps) {
  const [seed, setSeed] = useState(7);
  const [solved, setSolved] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);
  const [wrong, setWrong] = useState<{ slot: string; n: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>({
    tone: "info",
    text: `Seret kartu ${cardNoun} ke nama ${itemNoun} yang cocok, atau klik kartu lalu klik namanya.`,
  });
  const justDragged = useRef(false);

  const byId = useMemo(() => new Map(pairs.map((pair) => [pair.id, pair])), [pairs]);
  const pool = useMemo(() => seededShuffle(pairs, seed).filter((pair) => !solved.includes(pair.id)), [pairs, seed, solved]);
  const finished = solved.length === pairs.length;

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [started, finished]);

  const attempt = (formulaId: string, slotId: string) => {
    if (solved.includes(slotId)) return;
    setStarted(true);
    const formula = byId.get(formulaId);
    const law = byId.get(slotId);
    if (!formula || !law) return;
    if (formulaId === slotId) {
      setSolved((prev) => [...prev, slotId]);
      setSelected(null);
      setFeedback({ tone: "correct", text: `Benar! ${law.name}: ${law.formula}` });
    } else {
      setMistakes((value) => value + 1);
      setWrong((prev) => ({ slot: slotId, n: (prev?.n ?? 0) + 1 }));
      setFeedback({
        tone: "wrong",
        text: `Belum tepat. ${formula.formula} bukan ${law.name}, coba lagi.`,
      });
    }
  };

  const slotAtPoint = (info: PanInfo) => {
    const x = info.point.x - window.scrollX;
    const y = info.point.y - window.scrollY;
    const target = document
      .elementsFromPoint(x, y)
      .find((element) => element instanceof HTMLElement && element.dataset.matchSlot) as HTMLElement | undefined;
    return target?.dataset.matchSlot ?? null;
  };

  const handleDrag = (info: PanInfo) => {
    const slot = slotAtPoint(info);
    if (slot !== hoveredSlot) setHoveredSlot(slot);
  };

  const handleDragEnd = (formulaId: string, info: PanInfo) => {
    justDragged.current = true;
    setTimeout(() => {
      justDragged.current = false;
    }, 50);
    const slot = slotAtPoint(info);
    setHoveredSlot(null);
    if (slot) attempt(formulaId, slot);
  };

  const handleCardClick = (formulaId: string) => {
    if (justDragged.current) return;
    setStarted(true);
    setSelected((prev) => (prev === formulaId ? null : formulaId));
    setFeedback({ tone: "info", text: `Kartu dipilih. Sekarang klik nama ${itemNoun} yang cocok.` });
  };

  const handleSlotClick = (slotId: string) => {
    if (!selected) {
      setFeedback({ tone: "info", text: `Pilih dulu kartu ${cardNoun} di sebelah kanan.` });
      return;
    }
    attempt(selected, slotId);
  };

  const restart = () => {
    setSeed(Math.floor(Math.random() * 100000));
    setSolved([]);
    setSelected(null);
    setWrong(null);
    setMistakes(0);
    setSeconds(0);
    setStarted(false);
    setDismissed(false);
    setFeedback({ tone: "info", text: "Kartu diacak ulang. Selamat mencoba!" });
  };

  const progress = solved.length / pairs.length;
  const stars = starCount(mistakes);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div
          role="region"
          aria-label={ariaLabel}
          className="relative my-6 overflow-hidden rounded-lg border border-[#d7e1d4] bg-white"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e0e6de] px-4 py-3">
            <div>
              <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">
                {eyebrow}
              </div>
              <div className="text-[15px] font-semibold text-[#17231e]">{heading}</div>
            </div>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-3 py-1.5 text-xs font-semibold text-[#255a43] hover:bg-[#eef4e9]"
            >
              <RotateCcw size={14} /> Acak ulang
            </button>
          </div>

          {/* Status */}
          <div className="grid grid-cols-3 gap-2 bg-[#fbfaf4] px-4 py-3">
            <div className="rounded-md border border-[#d7e1d4] bg-white px-3 py-2">
              <div className="font-mono text-[10px] font-semibold tracking-wider text-[#68756e]">TERPASANG</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#17231e]">
                {solved.length} / {pairs.length}
              </div>
            </div>
            <div className="rounded-md border border-[#d7e1d4] bg-white px-3 py-2">
              <div className="font-mono text-[10px] font-semibold tracking-wider text-[#68756e]">KESALAHAN</div>
              <motion.div
                key={mistakes}
                initial={{ scale: mistakes ? 1.35 : 1 }}
                animate={{ scale: 1 }}
                className={`mt-0.5 font-mono text-sm font-semibold ${mistakes ? "text-[#b91c1c]" : "text-[#17231e]"}`}
              >
                {mistakes}
              </motion.div>
            </div>
            <div className="rounded-md border border-[#d7e1d4] bg-white px-3 py-2">
              <div className="flex items-center gap-1 font-mono text-[10px] font-semibold tracking-wider text-[#68756e]">
                <Timer size={11} /> WAKTU
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#17231e]">{formatTime(seconds)}</div>
            </div>
          </div>
          <div className="h-1.5 bg-[#eef1ec]">
            <motion.div
              className="h-full bg-[#10B981]"
              initial={false}
              animate={{ width: `${progress * 100}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>

          {/* Feedback */}
          <div className="border-b border-[#e0e6de] px-4 py-2" aria-live="polite">
            {/* Remount per pesan: fade-in tanpa exit agar pesan baru langsung tampil. */}
            <motion.p
                key={`${feedback.text}-${mistakes}-${solved.length}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                className={`m-0 text-[13px] font-medium ${
                  feedback.tone === "correct"
                    ? "text-[#047857]"
                    : feedback.tone === "wrong"
                      ? "text-[#b91c1c]"
                      : "text-[#526357]"
                }`}
              >
                {feedback.text}
              </motion.p>
          </div>

          {/* Board */}
          <div
            className="grid gap-4 p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,280px)]"
            style={{
              backgroundImage:
                "linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            {/* Pool: tampil di atas pada layar kecil */}
            <div className="md:order-2">
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">
                KARTU {cardNoun.toUpperCase()} ({pool.length})
              </div>
              <div className="flex flex-wrap gap-2 md:sticky md:top-4 md:flex-col">
                <AnimatePresence>
                  {pool.map((pair) => {
                    const isSelected = selected === pair.id;
                    return (
                      <motion.button
                        key={pair.id}
                        type="button"
                        layout
                        layoutId={`match-card-${pair.id}`}
                        drag
                        dragSnapToOrigin
                        dragElastic={0.6}
                        whileDrag={{ scale: 1.06, zIndex: 50, boxShadow: "0 10px 24px rgba(23,35,30,0.18)" }}
                        whileHover={{ y: -2 }}
                        onDrag={(_, info) => handleDrag(info)}
                        onDragEnd={(_, info) => handleDragEnd(pair.id, info)}
                        onClick={() => handleCardClick(pair.id)}
                        aria-pressed={isSelected}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className={`relative flex cursor-grab touch-none items-center gap-1.5 rounded-md border px-2.5 py-2 text-left font-mono text-[13px] font-semibold text-[#17231e] active:cursor-grabbing ${
                          isSelected
                            ? "border-[#F59E0B] bg-[#fffbeb] ring-2 ring-[#F59E0B]/40"
                            : "border-[#d7e1d4] bg-white"
                        }`}
                      >
                        <GripVertical size={13} className="shrink-0 text-[#b9c4bc]" />
                        {pair.formula}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Slots */}
            <ol className="m-0 list-none space-y-2 p-0 md:order-1">
              {pairs.map((pair) => {
                const isSolved = solved.includes(pair.id);
                const isHovered = hoveredSlot === pair.id && !isSolved;
                const isWrong = wrong?.slot === pair.id;
                return (
                  <li key={pair.id}>
                    <motion.button
                      type="button"
                      data-match-slot={pair.id}
                      key={isWrong ? `${pair.id}-${wrong?.n}` : pair.id}
                      onClick={() => handleSlotClick(pair.id)}
                      disabled={isSolved}
                      animate={isWrong ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
                      transition={{ duration: 0.35 }}
                      className={`grid w-full grid-cols-[minmax(0,130px)_minmax(0,1fr)] items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors sm:grid-cols-[150px_minmax(0,1fr)] ${
                        isSolved
                          ? "border-[#10B981] bg-[#ecfdf5]"
                          : isHovered
                            ? "border-[#F59E0B] bg-[#fffbeb]"
                            : selected
                              ? "border-[#d7e1d4] bg-white hover:border-[#F59E0B]"
                              : "border-[#d7e1d4] bg-white"
                      }`}
                    >
                      <span data-match-slot={pair.id} className="text-[13.5px] font-semibold text-[#234634]">
                        {pair.name}
                      </span>
                      <span
                        data-match-slot={pair.id}
                        className={`flex min-h-[36px] items-center rounded border px-2 ${
                          isSolved ? "border-transparent" : "border-dashed border-[#b9c4bc]"
                        }`}
                      >
                        {isSolved ? (
                          <motion.span
                            layoutId={`match-card-${pair.id}`}
                            className="inline-flex items-center gap-1.5 font-mono text-[13px] font-semibold text-[#065f46]"
                          >
                            <Check size={14} className="text-[#10B981]" />
                            {pair.formula}
                          </motion.span>
                        ) : (
                          <span data-match-slot={pair.id} className="text-[12px] text-[#8b9a90]">
                            {isHovered ? "Lepas di sini" : `Seret ${cardNoun} ke sini`}
                          </span>
                        )}
                      </span>
                    </motion.button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Layar selesai */}
          <AnimatePresence>
            {finished && !dismissed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[60] flex items-center justify-center bg-[#17231e]/40 p-4"
              >
                <motion.div
                  initial={{ scale: 0.85, y: 12 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="w-full max-w-sm rounded-lg bg-white p-6 text-center shadow-xl"
                >
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">SELESAI</div>
                  <div className="mt-1 text-xl font-semibold text-[#17231e]">Semua {itemNoun} terpasang!</div>
                  <div className="mt-3 flex justify-center gap-1.5">
                    {[0, 1, 2].map((index) => (
                      <motion.span
                        key={index}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.25 + index * 0.15, type: "spring", stiffness: 260, damping: 14 }}
                      >
                        <Star
                          size={30}
                          className={index < stars ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#d7e1d4]"}
                        />
                      </motion.span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#526357]">
                    {pairs.length} {itemNoun} · {mistakes} kesalahan · {formatTime(seconds)}
                  </p>
                  <div className="mt-4 flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={restart}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#255a43] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d4836]"
                    >
                      <RotateCcw size={14} /> Main lagi
                    </button>
                    <button
                      type="button"
                      onClick={() => setDismissed(true)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-4 py-2 text-sm font-semibold text-[#255a43] hover:bg-[#eef4e9]"
                    >
                      <X size={14} /> Tutup
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
