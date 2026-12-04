import { useEffect, useEffectEvent, useState } from "react";
import { AnimatePresence, MotionConfig, Reorder, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  Flame,
  GripVertical,
  Heart,
  Play,
  RotateCcw,
  Shield,
  Star,
  Trophy,
  X,
  Zap,
} from "lucide-react";

import type { Question } from "./quest-types";

const MAX_HEARTS = 3;
const XP_PER_LEVEL = 50;
const BASE_XP = 10;

type Phase = "intro" | "playing" | "over";
type Answered = { correct: boolean; picked?: string; timeout?: boolean } | null;
type Particle = { id: number; x: number; y: number; rotate: number; color: string };
type Burst = { id: number; particles: Particle[]; xp: number; combo: boolean };

const CONFETTI_COLORS = ["#10B981", "#F59E0B", "#255a43", "#EF4444", "#619277"];

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Acak urutan item soal "order" sampai tidak sama dengan jawaban. */
function scrambled(items: string[]): string[] {
  let result = shuffle(items);
  for (let tries = 0; tries < 5 && result.join("|") === items.join("|"); tries++) result = shuffle(items);
  return result;
}

/* ------------------------------ Komponen kecil ------------------------------ */

function TimerRing({ total, remaining, running }: { total: number; remaining: number; running: boolean }) {
  const fraction = Math.max(0, remaining / total);
  const color = fraction > 0.5 ? "#10B981" : fraction > 0.25 ? "#F59E0B" : "#EF4444";
  return (
    <div className="relative h-12 w-12" aria-label={`Sisa waktu ${Math.ceil(remaining)} detik`} role="timer">
      <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90">
        <circle cx="24" cy="24" r="20" fill="none" stroke="#eef1ec" strokeWidth="5" />
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: fraction, stroke: color }}
          transition={{ duration: running ? 0.25 : 0, ease: "linear" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold text-[#17231e]">
        {Math.ceil(remaining)}
      </span>
    </div>
  );
}

function Hearts({ hearts }: { hearts: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Nyawa ${hearts} dari ${MAX_HEARTS}`}>
      {Array.from({ length: MAX_HEARTS }, (_, index) => {
        const alive = index < hearts;
        return (
          <motion.span
            key={`${index}-${alive}`}
            initial={alive ? false : { scale: 1.5, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 12 }}
          >
            <Heart size={20} className={alive ? "fill-[#EF4444] text-[#EF4444]" : "text-[#d7e1d4]"} />
          </motion.span>
        );
      })}
    </div>
  );
}

function ConfettiBurst({ burst }: { burst: Burst }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
      {burst.particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute h-2.5 w-1.5 rounded-sm"
          style={{ background: particle.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ x: particle.x, y: particle.y, opacity: 0, rotate: particle.rotate, scale: 0.6 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      ))}
      <motion.div
        className="absolute rounded-full bg-[#255a43] px-3 py-1 font-mono text-sm font-bold text-white shadow-lg"
        initial={{ y: 0, opacity: 0, scale: 0.6 }}
        animate={{ y: -70, opacity: [0, 1, 1, 0], scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      >
        +{burst.xp} XP{burst.combo ? " · COMBO" : ""}
      </motion.div>
    </div>
  );
}

/* ---------------------------------- Game ----------------------------------- */

interface QuestGameProps {
  /** Bank soal; setiap ronde mengambil roundSize soal acak dari sini. */
  bank: Question[];
  roundSize?: number;
}

export default function QuestGame({ bank, roundSize = 10 }: QuestGameProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [deck, setDeck] = useState<Question[]>(() => bank.slice(0, roundSize));
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState<Answered>(null);
  const [remaining, setRemaining] = useState(0);
  const [orderItems, setOrderItems] = useState<string[]>([]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [shakeKey, setShakeKey] = useState(0);
  const [levelUp, setLevelUp] = useState<number | null>(null);

  const question = deck[index];
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const levelProgress = (xp % XP_PER_LEVEL) / XP_PER_LEVEL;
  const comboActive = streak >= 3;
  const isLast = index >= deck.length - 1 || hearts === 0;

  const prepareQuestion = (q: Question) => {
    setAnswered(null);
    setRemaining(q.time);
    if (q.kind === "order") setOrderItems(scrambled(q.items));
  };

  const start = () => {
    // Acak soal dan juga urutan pilihan, supaya posisi jawaban tidak bisa dihafal.
    const newDeck = shuffle(bank)
      .slice(0, roundSize)
      .map((q) => (q.kind === "choice" ? { ...q, options: shuffle(q.options) } : q));
    setDeck(newDeck);
    setIndex(0);
    setHearts(MAX_HEARTS);
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setBursts([]);
    setLevelUp(null);
    prepareQuestion(newDeck[0]);
    setPhase("playing");
  };

  const submit = (result: { correct: boolean; picked?: string; timeout?: boolean }) => {
    if (answered || phase !== "playing") return;
    setAnswered(result);
    if (result.correct) {
      const newStreak = streak + 1;
      const combo = newStreak >= 3;
      const speedBonus = Math.round((remaining / question.time) * 5);
      const gained = (BASE_XP + speedBonus) * (combo ? 2 : 1);
      const beforeLevel = Math.floor(xp / XP_PER_LEVEL) + 1;
      const afterLevel = Math.floor((xp + gained) / XP_PER_LEVEL) + 1;
      setXp(xp + gained);
      setStreak(newStreak);
      setBestStreak(Math.max(bestStreak, newStreak));
      setCorrectCount(correctCount + 1);
      const id = Date.now();
      const particles: Particle[] = Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.4;
        const distance = 70 + Math.random() * 70;
        return {
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          rotate: Math.random() * 360,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        };
      });
      setBursts((prev) => [...prev, { id, particles, xp: gained, combo }]);
      setTimeout(() => setBursts((prev) => prev.filter((burst) => burst.id !== id)), 1200);
      if (afterLevel > beforeLevel) {
        setLevelUp(afterLevel);
        setTimeout(() => setLevelUp(null), 1600);
      }
    } else {
      setStreak(0);
      setHearts((value) => Math.max(0, value - 1));
      setShakeKey((value) => value + 1);
    }
  };

  const next = () => {
    if (isLast) {
      setPhase("over");
      return;
    }
    const nextIndex = index + 1;
    setIndex(nextIndex);
    prepareQuestion(deck[nextIndex]);
  };

  // Timer soal: berjalan selama soal belum dijawab.
  const onTimeout = useEffectEvent(() => submit({ correct: false, timeout: true }));
  useEffect(() => {
    if (phase !== "playing" || answered) return;
    const startedAt = Date.now();
    const total = deck[index].time;
    const timer = setInterval(() => {
      const left = Math.max(0, total - (Date.now() - startedAt) / 1000);
      setRemaining(left);
      if (left <= 0) {
        clearInterval(timer);
        onTimeout();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [phase, answered, index, deck]);

  const moveOrderItem = (from: number, to: number) => {
    if (to < 0 || to >= orderItems.length) return;
    const nextItems = [...orderItems];
    [nextItems[from], nextItems[to]] = [nextItems[to], nextItems[from]];
    setOrderItems(nextItems);
  };

  const accuracy = deck.length ? Math.round((correctCount / Math.max(1, index + 1)) * 100) : 0;
  const stars = accuracy >= 90 ? 3 : accuracy >= 60 ? 2 : 1;
  const badges = [
    { icon: Shield, label: "Tanpa cela", desc: "Tidak kehilangan nyawa", earned: hearts === MAX_HEARTS },
    { icon: Flame, label: "Combo master", desc: "Streak 5 jawaban benar", earned: bestStreak >= 5 },
    { icon: Trophy, label: "Bertahan", desc: "Menyelesaikan semua soal", earned: hearts > 0 },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden rounded-xl border border-[#d7e1d4] bg-white shadow-sm">
            {/* HUD */}
            {phase === "playing" && (
              <div className="flex flex-wrap items-center gap-4 border-b border-[#e0e6de] bg-[#fbfaf4] px-4 py-3">
                <Hearts hearts={hearts} />
                <div className="min-w-[160px] flex-1">
                  <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#536159]">
                    <span>LEVEL {level}</span>
                    <span>{xp} XP</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#eef1ec]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#255a43]"
                      initial={false}
                      animate={{ width: `${levelProgress * 100}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    />
                  </div>
                </div>
                <AnimatePresence>
                  {comboActive && (
                    <motion.div
                      key="combo"
                      initial={{ scale: 0, rotate: -15 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 14 }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#fff7ed] px-2.5 py-1 font-mono text-[11px] font-bold text-[#c2410c] ring-1 ring-[#fdba74]"
                    >
                      <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ repeat: Infinity, duration: 0.9 }}>
                        <Flame size={14} className="fill-[#F59E0B] text-[#ea580c]" />
                      </motion.span>
                      COMBO ×2 · {streak}
                    </motion.div>
                  )}
                </AnimatePresence>
                <span className="font-mono text-[11px] font-semibold text-[#8b9a90]">
                  SOAL {index + 1}/{deck.length}
                </span>
              </div>
            )}

            <div className="relative min-h-[420px] p-4 sm:p-6">
              <AnimatePresence>
                {bursts.map((burst) => (
                  <ConfettiBurst key={burst.id} burst={burst} />
                ))}
              </AnimatePresence>

              <AnimatePresence>
                {levelUp && (
                  <motion.div
                    key={`level-${levelUp}`}
                    initial={{ scale: 0.4, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                    className="pointer-events-none absolute left-1/2 top-6 z-40 -translate-x-1/2 rounded-full bg-[#F59E0B] px-5 py-2 font-mono text-base font-bold text-white shadow-lg"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Zap size={16} className="fill-white" /> LEVEL UP! · {levelUp}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tumpukan kartu: semua anak menempati sel grid yang sama agar masuk/keluar bersamaan. */}
              <div className="grid">
                <AnimatePresence initial={false}>
                  {phase === "intro" && (
                    <motion.div
                      key="intro"
                      style={{ gridArea: "1 / 1" }}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      className="flex flex-col items-center py-8 text-center"
                    >
                      <motion.div
                        animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
                        transition={{ repeat: Infinity, duration: 2.4, repeatDelay: 0.8 }}
                        className="rounded-2xl bg-[#eef4e9] p-4"
                      >
                        <Trophy size={40} className="text-[#255a43]" />
                      </motion.div>
                      <h2 className="mt-4 text-2xl font-semibold text-[#17231e]">Siap bertualang?</h2>
                      <ul className="mt-4 space-y-1.5 text-left text-sm text-[#526357]">
                        <li className="flex items-center gap-2"><Heart size={15} className="fill-[#EF4444] text-[#EF4444]" /> 3 nyawa: salah atau waktu habis mengurangi nyawa.</li>
                        <li className="flex items-center gap-2"><Zap size={15} className="text-[#F59E0B]" /> Jawab cepat untuk bonus XP, naik level tiap {XP_PER_LEVEL} XP.</li>
                        <li className="flex items-center gap-2"><Flame size={15} className="text-[#ea580c]" /> 3 jawaban benar beruntun mengaktifkan COMBO ×2.</li>
                        <li className="flex items-center gap-2"><Star size={15} className="text-[#619277]" /> Setiap ronde: {Math.min(roundSize, bank.length)} soal acak dari {bank.length} soal.</li>
                      </ul>
                      <motion.button
                        type="button"
                        onClick={start}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#255a43] px-6 py-3 text-base font-semibold text-white shadow-md"
                      >
                        <Play size={18} /> Mulai
                      </motion.button>
                    </motion.div>
                  )}

                  {phase === "playing" && (
                    <motion.div
                      key={`q-${question.id}`}
                      style={{ gridArea: "1 / 1" }}
                      initial={{ opacity: 0, x: 60, rotate: 1.5 }}
                      animate={{ opacity: 1, x: 0, rotate: 0 }}
                      exit={{ opacity: 0, x: -60, rotate: -1.5 }}
                      transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    >
                      <motion.div
                        key={`shake-${shakeKey}`}
                        animate={shakeKey ? { x: [0, -10, 10, -7, 7, 0] } : undefined}
                        transition={{ duration: 0.4 }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">
                              {question.topic.toUpperCase()}
                            </div>
                            <h2 className="mt-1.5 text-xl font-semibold leading-snug text-[#17231e]">{question.prompt}</h2>
                          </div>
                          <TimerRing total={question.time} remaining={remaining} running={!answered} />
                        </div>

                        {question.kind === "truth" && (
                          <div className="mt-4 rounded-lg border border-[#d7e1d4] bg-[#fbfaf4] p-4 text-center">
                            <div className="font-mono text-sm text-[#536159]">{question.given}</div>
                            <div className="mt-1 font-mono text-3xl font-bold text-[#17231e]">{question.formula}</div>
                          </div>
                        )}

                        {/* Pilihan ganda & truth */}
                        {(question.kind === "choice" || question.kind === "truth") && (
                          <div className={`mt-5 grid gap-2.5 ${question.kind === "truth" ? "grid-cols-2" : "sm:grid-cols-2"}`}>
                            {(question.kind === "choice" ? question.options : ["TRUE", "FALSE"]).map((option, optionIndex) => {
                              const isAnswer = option === question.answer;
                              const isPicked = answered?.picked === option;
                              const state = !answered ? "idle" : isAnswer ? "correct" : isPicked ? "wrong" : "dim";
                              return (
                                <motion.button
                                  key={option}
                                  type="button"
                                  disabled={!!answered}
                                  onClick={() => submit({ correct: isAnswer, picked: option })}
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{
                                    opacity: state === "dim" ? 0.45 : 1,
                                    y: 0,
                                    scale: state === "correct" ? [1, 1.05, 1] : 1,
                                  }}
                                  transition={{ delay: answered ? 0 : optionIndex * 0.05 }}
                                  whileHover={!answered ? { y: -3 } : undefined}
                                  whileTap={!answered ? { scale: 0.97 } : undefined}
                                  className={`flex items-center justify-between gap-2 rounded-lg border-2 px-4 py-3 text-left font-mono text-[15px] font-semibold transition-colors ${
                                    state === "correct"
                                      ? "border-[#10B981] bg-[#ecfdf5] text-[#065f46]"
                                      : state === "wrong"
                                        ? "border-[#EF4444] bg-[#fef2f2] text-[#991b1b]"
                                        : "border-[#d7e1d4] bg-white text-[#17231e] hover:border-[#619277]"
                                  }`}
                                >
                                  <span>{option}</span>
                                  {state === "correct" && <Check size={18} />}
                                  {state === "wrong" && <X size={18} />}
                                </motion.button>
                              );
                            })}
                          </div>
                        )}

                        {/* Soal urutan */}
                        {question.kind === "order" && (
                          <div className="mt-5">
                            <Reorder.Group axis="y" values={orderItems} onReorder={answered ? () => {} : setOrderItems} className="m-0 list-none space-y-2 p-0">
                              {orderItems.map((item, itemIndex) => {
                                const inPlace = answered && question.items[itemIndex] === item;
                                return (
                                  <Reorder.Item
                                    key={item}
                                    value={item}
                                    dragListener={!answered}
                                    whileDrag={{ scale: 1.03, boxShadow: "0 10px 24px rgba(23,35,30,0.16)" }}
                                    className={`flex cursor-grab items-center gap-2 rounded-lg border-2 bg-white px-3 py-2.5 active:cursor-grabbing ${
                                      !answered
                                        ? "border-[#d7e1d4]"
                                        : inPlace
                                          ? "border-[#10B981] bg-[#ecfdf5]"
                                          : "border-[#EF4444] bg-[#fef2f2]"
                                    }`}
                                  >
                                    <GripVertical size={16} className="shrink-0 text-[#b9c4bc]" />
                                    <span className="font-mono text-xs font-bold text-[#8b9a90]">{itemIndex + 1}</span>
                                    <span className="flex-1 text-[14.5px] font-medium text-[#17231e]">{item}</span>
                                    {!answered && (
                                      <span className="flex gap-1">
                                        <button type="button" aria-label={`Naikkan ${item}`} onClick={() => moveOrderItem(itemIndex, itemIndex - 1)} className="rounded border border-[#d7e1d4] p-1 text-[#536159] hover:bg-[#eef4e9]">
                                          <ArrowUp size={13} />
                                        </button>
                                        <button type="button" aria-label={`Turunkan ${item}`} onClick={() => moveOrderItem(itemIndex, itemIndex + 1)} className="rounded border border-[#d7e1d4] p-1 text-[#536159] hover:bg-[#eef4e9]">
                                          <ArrowDown size={13} />
                                        </button>
                                      </span>
                                    )}
                                  </Reorder.Item>
                                );
                              })}
                            </Reorder.Group>
                            {!answered && (
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.97 }}
                                onClick={() => submit({ correct: orderItems.join("|") === question.items.join("|") })}
                                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#255a43] px-4 py-2 text-sm font-semibold text-white"
                              >
                                <Check size={15} /> Periksa urutan
                              </motion.button>
                            )}
                          </div>
                        )}

                        {/* Umpan balik */}
                        <AnimatePresence>
                          {answered && (
                            <motion.div
                              key="feedback"
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-3 ${
                                answered.correct ? "bg-[#ecfdf5]" : "bg-[#fef2f2]"
                              }`}
                              aria-live="polite"
                            >
                              <div className="max-w-xl">
                                <div className={`text-sm font-bold ${answered.correct ? "text-[#047857]" : "text-[#b91c1c]"}`}>
                                  {answered.correct ? "Benar!" : answered.timeout ? "Waktu habis!" : "Belum tepat."}
                                  {!answered.correct && question.kind !== "order" && ` Jawaban: ${question.answer}`}
                                </div>
                                <p className="mt-0.5 text-[13.5px] text-[#526357]">{question.explanation}</p>
                              </div>
                              <motion.button
                                type="button"
                                onClick={next}
                                whileHover={{ x: 3 }}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#255a43] px-4 py-2 text-sm font-semibold text-white"
                              >
                                {isLast ? "Lihat hasil" : "Lanjut"} <ArrowRight size={15} />
                              </motion.button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </motion.div>
                  )}

                  {phase === "over" && (
                    <motion.div
                      key="over"
                      style={{ gridArea: "1 / 1" }}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="flex flex-col items-center py-6 text-center"
                    >
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-[#8b9a90]">
                        {hearts > 0 ? "QUEST SELESAI" : "GAME OVER"}
                      </div>
                      <h2 className="mt-1 text-2xl font-semibold text-[#17231e]">
                        {hearts > 0 ? "Kerja bagus!" : "Nyawa habis, coba lagi!"}
                      </h2>
                      <div className="mt-3 flex gap-1.5">
                        {[0, 1, 2].map((starIndex) => (
                          <motion.span
                            key={starIndex}
                            initial={{ scale: 0, rotate: -40 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.2 + starIndex * 0.18, type: "spring", stiffness: 260, damping: 12 }}
                          >
                            <Star size={34} className={starIndex < stars ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#d7e1d4]"} />
                          </motion.span>
                        ))}
                      </div>
                      <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-2 sm:grid-cols-4">
                        {[
                          ["XP", xp],
                          ["LEVEL", level],
                          ["AKURASI", `${accuracy}%`],
                          ["STREAK", bestStreak],
                        ].map(([label, value], statIndex) => (
                          <motion.div
                            key={label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 + statIndex * 0.08 }}
                            className="rounded-lg border border-[#d7e1d4] bg-[#fbfaf4] px-3 py-2"
                          >
                            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#68756e]">{label}</div>
                            <div className="font-mono text-lg font-bold text-[#17231e]">{value}</div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="mt-5 grid w-full max-w-md gap-2 sm:grid-cols-3">
                        {badges.map((badge, badgeIndex) => (
                          <motion.div
                            key={badge.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: badge.earned ? 1 : 0.4, scale: 1 }}
                            transition={{ delay: 0.9 + badgeIndex * 0.12, type: "spring", stiffness: 260, damping: 16 }}
                            className={`flex flex-col items-center rounded-lg border px-2 py-3 ${
                              badge.earned ? "border-[#F59E0B] bg-[#fffbeb]" : "border-dashed border-[#d7e1d4]"
                            }`}
                          >
                            <badge.icon size={22} className={badge.earned ? "text-[#b45309]" : "text-[#b9c4bc]"} />
                            <div className="mt-1 text-[13px] font-semibold text-[#17231e]">{badge.label}</div>
                            <div className="text-[11px] text-[#68756e]">{badge.desc}</div>
                          </motion.div>
                        ))}
                      </div>
                      <motion.button
                        type="button"
                        onClick={start}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#255a43] px-5 py-2.5 font-semibold text-white"
                      >
                        <RotateCcw size={16} /> Main lagi
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
    </MotionConfig>
  );
}
