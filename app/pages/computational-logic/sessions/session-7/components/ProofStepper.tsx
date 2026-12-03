import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

import type { ProofLine, ProofStep } from "../contrapositive-stepper-data";

const ROW_H = 44;
const GUTTER_W = 44;
const AUTO_PLAY_MS = 2800;

const COLORS = {
  ref: "#F59E0B",
  fresh: "#10B981",
  contradiction: "#EF4444",
  open: "#255a43",
  closed: "#c9d3cb",
};

type RowState = "hidden" | "idle" | "ref" | "new" | "new-contradiction";

function rowBackground(state: RowState) {
  switch (state) {
    case "ref":
      return "#fffbeb";
    case "new":
      return "#ecfdf5";
    case "new-contradiction":
      return "#fef2f2";
    default:
      return "rgba(255,255,255,0)";
  }
}

/** Panah lengkung di gutter kiri: dari baris rujukan ke baris baru. */
function RefArrow({ fromIndex, toIndex, color }: { fromIndex: number; toIndex: number; color: string }) {
  const x = GUTTER_W - 4;
  const y1 = fromIndex * ROW_H + ROW_H / 2;
  const y2 = toIndex * ROW_H + ROW_H / 2;
  const bend = Math.min(GUTTER_W - 8, 10 + Math.abs(toIndex - fromIndex) * 5);
  const path = `M ${x} ${y1} C ${x - bend} ${y1}, ${x - bend} ${y2}, ${x} ${y2}`;
  const head = `${x},${y2} ${x - 7},${y2 - 4} ${x - 7},${y2 + 4}`;

  return (
    <g>
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <circle cx={x} cy={y1} r={3} fill={color} />
      <motion.polygon
        points={head}
        fill={color}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.1 }}
      />
    </g>
  );
}

function StatusCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-md border border-[#d7e1d4] bg-white px-3 py-2">
      <div className="font-mono text-[10px] font-semibold tracking-wider text-[#68756e]">{label}</div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className={`mt-0.5 font-mono text-sm font-semibold ${highlight ? "text-[#b45309]" : "text-[#17231e]"}`}
        >
          {value}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
      {label}
    </span>
  );
}

interface ProofStepperProps {
  eyebrow: string;
  heading: string;
  ariaLabel: string;
  lines: ProofLine[];
  steps: ProofStep[];
}

export default function ProofStepper({ eyebrow, heading, ariaLabel, lines, steps }: ProofStepperProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex];
  const nextStep = steps[currentStepIndex + 1];
  const lineIndex = (id: string) => lines.findIndex((line) => line.id === id);
  const revealedCount = lineIndex(currentStep.newLine) + 1;
  const newIndex = revealedCount - 1;
  const isContradictionStep = lines[newIndex].kind === "contradiction";

  const goTo = useCallback(
    (index: number) => {
      setIsPlaying(false);
      setCurrentStepIndex(Math.min(Math.max(index, 0), totalSteps - 1));
    },
    [totalSteps],
  );

  const handleNext = () => goTo(currentStepIndex + 1);
  const handleBack = () => goTo(currentStepIndex - 1);
  const handleReplay = () => {
    setCurrentStepIndex(0);
    setIsPlaying(true);
  };
  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (currentStepIndex >= totalSteps - 1) setCurrentStepIndex(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [isPlaying, totalSteps]);

  // Panah kiri/kanan dipasang pada tombol kontrol (elemen yang bisa difokus),
  // bukan listener global, agar scroll halaman tidak terganggu.
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleBack();
    }
  };

  const getRowState = (index: number): RowState => {
    if (index >= revealedCount) return "hidden";
    if (index === newIndex) return isContradictionStep ? "new-contradiction" : "new";
    if (currentStep.refs.includes(lines[index].id)) return "ref";
    return "idle";
  };

  const arrowColor = isContradictionStep ? COLORS.contradiction : COLORS.ref;

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-label={ariaLabel}
        className="my-6 overflow-hidden rounded-lg border border-[#d7e1d4] bg-white"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e0e6de] px-4 py-3">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">{eyebrow}</div>
            <div className="text-[15px] font-semibold text-[#17231e]">{heading}</div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onKeyDown={handleKeyDown}
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#255a43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4836]"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? "Jeda" : "Putar"}
            </button>
            <button
              type="button"
              onKeyDown={handleKeyDown}
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-3 py-1.5 text-xs font-semibold text-[#255a43] hover:bg-[#eef4e9]"
            >
              <RotateCcw size={14} /> Ulang
            </button>
          </div>
        </div>

        {/* Status bar */}
        <div className="grid grid-cols-1 gap-2 bg-[#fbfaf4] px-4 py-3 sm:grid-cols-3">
          <StatusCard
            label="ASUMSI TERBUKA"
            value={currentStep.openAssumptions.length ? currentStep.openAssumptions.join(", ") : "—"}
          />
          <StatusCard label="ATURAN" value={currentStep.rule} highlight />
          <StatusCard label="RUJUKAN" value={currentStep.refs.length ? currentStep.refs.join(", ") : "—"} />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-y border-[#e0e6de] px-4 py-2 font-mono text-[11px] text-[#536159]">
          <LegendItem color={COLORS.ref} label="baris yang dirujuk" />
          <LegendItem color={COLORS.fresh} label="baris baru" />
          <LegendItem color={COLORS.contradiction} label="kontradiksi ⊥" />
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 border-l-2 border-[#255a43]" /> subproof terbuka
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 border-l-2 border-dashed border-[#c9d3cb]" /> subproof ditutup
          </span>
        </div>

        {/* Proof canvas */}
        <div
          className="px-2 py-4 sm:px-4"
          style={{
            backgroundImage:
              "linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="relative mx-auto max-w-[760px] rounded-md border border-[#d7e1d4] bg-white/95">
            <svg
              className="pointer-events-none absolute left-0 top-0"
              width={GUTTER_W}
              height={lines.length * ROW_H}
              aria-hidden="true"
            >
              {currentStep.refs.map((ref) => (
                <RefArrow
                  key={`${currentStepIndex}-${ref}`}
                  fromIndex={lineIndex(ref)}
                  toIndex={newIndex}
                  color={arrowColor}
                />
              ))}
            </svg>
            <ol className="m-0 list-none p-0" style={{ paddingLeft: GUTTER_W }}>
              {lines.map((line, index) => {
                const state = getRowState(index);
                const hidden = state === "hidden";
                const isClosed = line.scopes.some((scope) => currentStep.closedScopes.includes(scope));
                return (
                  <motion.li
                    key={line.id}
                    initial={false}
                    animate={{
                      backgroundColor: rowBackground(state),
                      opacity: hidden ? 0.45 : isClosed && state === "idle" ? 0.5 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="grid items-center gap-3 border-b border-[#eef1ec] pr-3 last:border-b-0 grid-cols-[52px_minmax(0,1fr)] sm:grid-cols-[60px_minmax(0,0.9fr)_minmax(0,1.1fr)]"
                    style={{ height: ROW_H }}
                  >
                    <span className="font-mono text-[11.5px] font-semibold text-[#68756e]">{line.id}</span>
                    <div className="flex h-full items-stretch">
                      {!hidden &&
                        line.scopes.map((scope) => {
                          const closed = currentStep.closedScopes.includes(scope);
                          return (
                            <motion.span
                              key={scope}
                              className="mr-3 w-0 border-l-2"
                              initial={index === newIndex ? { scaleY: 0 } : false}
                              animate={{
                                scaleY: 1,
                                borderColor: closed ? COLORS.closed : COLORS.open,
                              }}
                              style={{ originY: 0, borderStyle: closed ? "dashed" : "solid" }}
                              transition={{ duration: 0.3 }}
                            />
                          );
                        })}
                      <div className="flex items-center">
                        {hidden ? (
                          <span className="rounded border border-dashed border-[#b9c4bc] px-2 font-mono text-sm text-[#8b9a90]">
                            ?
                          </span>
                        ) : (
                          <motion.span
                            key={`${line.id}-${state === "new" || state === "new-contradiction" ? currentStepIndex : "x"}`}
                            initial={state === "new" || state === "new-contradiction" ? { opacity: 0, x: -8 } : false}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: currentStep.refs.length ? 0.35 : 0 }}
                            className={`font-mono text-[15px] font-semibold ${
                              line.kind === "contradiction" ? "text-[#dc2626]" : "text-[#17231e]"
                            } ${line.kind === "assumption" ? "border-b-2 border-[#255a43] pb-0.5" : ""}`}
                          >
                            {line.formula}
                          </motion.span>
                        )}
                      </div>
                    </div>
                    <span
                      className="hidden truncate text-[12.5px] text-[#526357] sm:block"
                      title={hidden ? undefined : line.reason}
                    >
                      {hidden ? "" : line.reason}
                    </span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Narrative + log */}
        <div className="grid grid-cols-1 border-t border-[#e0e6de] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="min-h-[160px] px-4 py-4 md:border-r md:border-[#e0e6de]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStepIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                aria-live="polite"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                      currentStep.phaseBadge === "CONTRADICTION"
                        ? "bg-[#fef2f2] text-[#b91c1c]"
                        : "bg-[#eef4e9] text-[#255a43]"
                    }`}
                  >
                    {currentStep.phaseBadge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#8b9a90]">
                    LANGKAH {currentStep.stepNumber} / {totalSteps}
                  </span>
                </div>
                <div className="mt-2 text-base font-semibold text-[#17231e]">{currentStep.title}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#526357]">{currentStep.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="bg-[#fbfaf4] px-4 py-4">
            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">YANG BERUBAH</div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={currentStepIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="mt-2 space-y-1.5"
              >
                {currentStep.whatChanged.map((item) => (
                  <li key={item} className="font-mono text-[12.5px] text-[#17231e]">
                    {item}
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e0e6de] px-4 py-3">
          <button
            type="button"
            onKeyDown={handleKeyDown}
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-3 py-1.5 text-xs font-semibold text-[#255a43] hover:bg-[#eef4e9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={14} /> Kembali
          </button>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih langkah">
            {steps.map((step, index) => {
              const isCurrent = index === currentStepIndex;
              const isDone = index < currentStepIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onKeyDown={handleKeyDown}
                  onClick={() => goTo(index)}
                  aria-label={`Langkah ${step.stepNumber}: ${step.title}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`h-7 w-7 rounded-full font-mono text-[11px] font-bold transition-colors ${
                    isCurrent
                      ? "bg-[#255a43] text-white"
                      : isDone
                        ? "bg-[#d7e9dc] text-[#255a43]"
                        : "border border-[#d7e1d4] bg-white text-[#8b9a90] hover:border-[#619277]"
                  }`}
                >
                  {step.stepNumber}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onKeyDown={handleKeyDown}
            onClick={handleNext}
            disabled={!nextStep}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#255a43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4836] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {nextStep ? `Lanjut: ${nextStep.shortLabel}` : "Selesai"} <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
