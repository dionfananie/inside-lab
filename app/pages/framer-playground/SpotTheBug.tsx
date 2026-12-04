import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Bug, Check, ChevronRight, RotateCcw, Trophy, X } from "lucide-react";
import { useState } from "react";

import { cn } from "~/lib/utils";
import type { BugRound } from "./spot-the-bug-data";

const MAX_MISSES = 3;
const pointsFor = (misses: number) => Math.max(100 - misses * 40, 20);

type Result = { id: string; topic: string; points: number; solved: boolean };

export default function SpotTheBug({ rounds }: { rounds: BugRound[] }) {
  const [index, setIndex] = useState(0);
  const [misses, setMisses] = useState<number[]>([]);
  const [shake, setShake] = useState({ line: -1, n: 0 });
  const [results, setResults] = useState<Result[]>([]);
  const [finished, setFinished] = useState(false);

  const round = rounds[index];
  const current = results.find((r) => r.id === round.id);
  const over = current != null;
  const score = results.reduce((sum, r) => sum + r.points, 0);
  const maxScore = rounds.length * 100;

  const pick = (line: number) => {
    if (over) return;
    if (line === round.bugIndex) {
      setResults((rs) => [...rs, { id: round.id, topic: round.topic, points: pointsFor(misses.length), solved: true }]);
      return;
    }
    if (misses.includes(line)) return;
    const next = [...misses, line];
    setMisses(next);
    setShake((s) => ({ line, n: s.n + 1 }));
    if (next.length >= MAX_MISSES) {
      setResults((rs) => [...rs, { id: round.id, topic: round.topic, points: 0, solved: false }]);
    }
  };

  const nextRound = () => {
    setMisses([]);
    if (index + 1 >= rounds.length) setFinished(true);
    else setIndex(index + 1);
  };

  const restart = () => {
    setIndex(0);
    setMisses([]);
    setResults([]);
    setFinished(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden rounded-xl border border-[#2b3a33] bg-[#141c18] text-[#dbe5de] shadow-lg">
        {/* Bar atas: judul, pip ronde, skor */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2b3a33] px-4 py-3">
          <div className="flex items-center gap-2">
            <Bug size={16} className="text-[#f0a35e]" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#9fb5a8]">SPOT THE BUG · CODE REVIEW</span>
          </div>
          <div className="flex items-center gap-1.5" aria-label={`Ronde ${index + 1} dari ${rounds.length}`}>
            {rounds.map((r, i) => {
              const res = results.find((x) => x.id === r.id);
              return (
                <motion.span
                  key={r.id}
                  layout
                  className={cn(
                    "h-2 rounded-full",
                    i === index && !finished ? "w-6" : "w-2",
                    res ? (res.solved ? "bg-[#4fbf7f]" : "bg-[#e0645c]") : i === index && !finished ? "bg-[#dbe5de]" : "bg-[#34443c]",
                  )}
                />
              );
            })}
          </div>
          <div className="font-mono text-sm">
            <motion.span
              key={score}
              initial={{ scale: 1.5, color: "#4fbf7f" }}
              animate={{ scale: 1, color: "#dbe5de" }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="inline-block font-bold"
            >
              {score}
            </motion.span>
            <span className="text-[#7d9387]"> / {maxScore} XP</span>
          </div>
        </div>

        <div className="relative min-h-[420px] p-4 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            {finished ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-md py-6 text-center"
              >
                <motion.div
                  initial={{ rotate: -20, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.1 }}
                  className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2a3b32]"
                >
                  <Trophy size={26} className="text-[#f0c35e]" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-white">Review selesai</h3>
                <p className="mt-1 text-[#9fb5a8]">
                  {results.filter((r) => r.solved).length} dari {rounds.length} bug ditemukan · {score} XP
                </p>
                <ul className="mt-5 space-y-1.5 text-left font-mono text-[13px]">
                  {results.map((r, i) => (
                    <motion.li
                      key={r.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                      className="flex items-center justify-between rounded-md bg-[#1b2520] px-3 py-2"
                    >
                      <span className="flex items-center gap-2">
                        {r.solved ? <Check size={14} className="text-[#4fbf7f]" /> : <X size={14} className="text-[#e0645c]" />}
                        {r.topic}
                      </span>
                      <span className={r.solved ? "text-[#4fbf7f]" : "text-[#7d9387]"}>+{r.points}</span>
                    </motion.li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={restart}
                  className="mt-6 inline-flex items-center gap-1.5 rounded-md bg-[#4fbf7f] px-4 py-2 text-sm font-semibold text-[#0f1612] hover:bg-[#62cf90]"
                >
                  <RotateCcw size={14} /> Main lagi
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={round.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#24332b] px-2.5 py-0.5 font-mono text-[11px] text-[#9fd3b4]">{round.topic}</span>
                  <span className="font-mono text-[11px] text-[#7d9387]">
                    Ronde {index + 1}/{rounds.length}
                  </span>
                </div>
                <p className="mt-2 text-[15.5px] text-white">{round.prompt}</p>

                {/* "File" penurunan bergaya diff */}
                <div className="mt-4 overflow-hidden rounded-lg border border-[#2b3a33] bg-[#0f1612]">
                  <div className="flex items-center justify-between border-b border-[#2b3a33] bg-[#18211c] px-3 py-1.5 font-mono text-[11px] text-[#7d9387]">
                    <span>penurunan.txt</span>
                    <span className="flex items-center gap-1.5">
                      kesempatan
                      {Array.from({ length: MAX_MISSES }, (_, i) => (
                        <motion.span
                          key={i}
                          animate={{ scale: i < MAX_MISSES - misses.length ? 1 : 0.6, opacity: i < MAX_MISSES - misses.length ? 1 : 0.25 }}
                          className="inline-block h-2 w-2 rounded-full bg-[#f0a35e]"
                        />
                      ))}
                    </span>
                  </div>

                  <div className="py-1 font-mono text-[14px]">
                    {round.lines.map((line, i) => {
                      const isBug = i === round.bugIndex;
                      const missed = misses.includes(i);
                      const after = over && i > round.bugIndex;
                      const shaking = shake.line === i;
                      return (
                        <div key={i}>
                          <motion.div
                            key={shaking ? `s${shake.n}` : "still"}
                            animate={shaking ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
                            transition={{ duration: 0.35 }}
                          >
                            <button
                              type="button"
                              onClick={() => pick(i)}
                              disabled={over}
                              aria-label={`Baris ${i + 1}: ${line.text}, ${line.rule}`}
                              className={cn(
                                "group grid w-full grid-cols-[2.25rem_1.25rem_1fr_auto] items-center gap-1 px-2 py-1.5 text-left transition-colors duration-150",
                                !over && "cursor-pointer hover:bg-[#1f2b24]",
                                over && isBug && "bg-[#3a1d1b]",
                                missed && !over && "bg-[#16261d]",
                                after && "opacity-40",
                              )}
                            >
                              <span className="pr-2 text-right text-[12px] text-[#56695e]">{i + 1}</span>
                              <span className={cn("text-center font-bold", over && isBug ? "text-[#e0645c]" : "text-transparent")}>
                                −
                              </span>
                              <span
                                className={cn(
                                  "relative",
                                  over && isBug ? "text-[#f1a39d]" : "text-[#e6efe9]",
                                )}
                                style={{ paddingLeft: `${(line.depth ?? 0) * 1.25}rem` }}
                              >
                                {(line.depth ?? 0) > 0 && (
                                  <span
                                    aria-hidden
                                    className="absolute top-[-6px] bottom-[-6px] left-1 w-[2px] rounded bg-[#4fbf7f]/60"
                                  />
                                )}
                                <span className="relative inline-block">
                                  {line.text}
                                  {over && isBug && (
                                    <motion.span
                                      aria-hidden
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: 1 }}
                                      transition={{ duration: 0.35, delay: 0.1 }}
                                      style={{ originX: 0 }}
                                      className="absolute inset-x-0 top-1/2 h-[2px] bg-[#e0645c]"
                                    />
                                  )}
                                </span>
                              </span>
                              <span className="flex items-center gap-2 text-[12px] text-[#7d9387]">
                                {missed && (
                                  <motion.span
                                    initial={{ opacity: 0, scale: 0.6 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="inline-flex items-center gap-1 rounded bg-[#1f3a2a] px-1.5 py-0.5 text-[10.5px] text-[#7fd6a3]"
                                  >
                                    <Check size={11} /> benar
                                  </motion.span>
                                )}
                                {after && i === round.bugIndex + 1 && <span className="text-[10.5px] text-[#a98b6a]">terbawa salah</span>}
                                <span className="hidden sm:inline">{line.rule}</span>
                              </span>
                            </button>
                          </motion.div>

                          {/* Baris perbaikan ala diff (+) */}
                          <AnimatePresence>
                            {over && isBug && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                transition={{ duration: 0.3, delay: 0.35 }}
                                className="overflow-hidden"
                              >
                                <div className="grid grid-cols-[2.25rem_1.25rem_1fr_auto] items-center gap-1 bg-[#15301f] px-2 py-1.5">
                                  <span />
                                  <span className="text-center font-bold text-[#4fbf7f]">+</span>
                                  <span
                                    className={round.fix.text ? "text-[#a6f0c2]" : "font-sans text-[13px] text-[#a6f0c2]"}
                                    style={{ paddingLeft: `${(line.depth ?? 0) * 1.25}rem` }}
                                  >
                                    {round.fix.text ?? round.fix.note}
                                  </span>
                                  <span className="hidden text-[12px] text-[#7fd6a3] sm:inline">{round.fix.rule}</span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Umpan balik */}
                <div className="mt-4 min-h-[96px]">
                  <AnimatePresence mode="wait" initial={false}>
                    {over ? (
                      <motion.div
                        key="feedback"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className={cn(
                          "rounded-lg border px-4 py-3",
                          current.solved ? "border-[#2f6b47] bg-[#16261d]" : "border-[#6b2f2b] bg-[#261614]",
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <strong className={current.solved ? "text-[#7fd6a3]" : "text-[#f1a39d]"}>
                            {current.solved
                              ? `Bug ditemukan di baris ${round.bugIndex + 1}! +${current.points} XP`
                              : `Kesempatan habis. Bug ada di baris ${round.bugIndex + 1}.`}
                          </strong>
                          <button
                            type="button"
                            onClick={nextRound}
                            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#dbe5de] px-3 py-1.5 text-sm font-semibold text-[#0f1612] hover:bg-white"
                          >
                            {index + 1 >= rounds.length ? "Lihat hasil" : "Ronde berikutnya"} <ChevronRight size={15} />
                          </button>
                        </div>
                        <p className="mt-2 text-[14px] leading-relaxed text-[#c4d3ca]">{round.explanation}</p>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[13.5px] text-[#9fb5a8]"
                      >
                        Ada tepat satu langkah yang salah, dan langkah setelahnya ikut terbawa salah. Klik{" "}
                        <b className="text-white">langkah salah pertama</b>. Tebakan meleset mengurangi XP ronde ini.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
