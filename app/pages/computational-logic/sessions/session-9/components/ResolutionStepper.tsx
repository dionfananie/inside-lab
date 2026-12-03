import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";

import {
  CLAUSE_NODES,
  CLAUSE_ORDER,
  RESOLUTION_STEPS,
  type ClauseId,
  type ClauseNode,
  type DerivationEdge,
  type EdgeType,
  type ResolutionStep,
} from "../resolution-stepper-data";

const NODE_W = 112;
const NODE_H = 50;
const VIEW_W = 800;
const VIEW_H = 560;
const AUTO_PLAY_MS = 2500;

const EDGE_COLORS: Record<EdgeType, string> = {
  parent: "#F59E0B",
  resolvent: "#10B981",
  contradiction: "#EF4444",
};

const PAST_EDGE_COLOR = "#C9D3CB";
const PROOF_EDGE_COLOR = "#10B981";

type NodeTone = "placeholder" | "idle" | "active" | "parent" | "new" | "danger";

const NODE_STYLES: Record<NodeTone, { fill: string; stroke: string; opacity: number; dash?: string }> = {
  placeholder: { fill: "#fbfaf4", stroke: "#b9c4bc", opacity: 0.5, dash: "4 4" },
  idle: { fill: "#ffffff", stroke: "#d7e1d4", opacity: 0.6 },
  active: { fill: "#eef4e9", stroke: "#255a43", opacity: 1 },
  parent: { fill: "#fffbeb", stroke: "#F59E0B", opacity: 1 },
  new: { fill: "#ecfdf5", stroke: "#10B981", opacity: 1 },
  danger: { fill: "#fef2f2", stroke: "#EF4444", opacity: 1 },
};

function getNodeTone(node: ClauseNode, step: ResolutionStep): NodeTone {
  if (!step.visibleNodes.includes(node.id)) return "placeholder";
  if (!step.activeNodes.includes(node.id)) return "idle";
  if (step.cancelled?.[node.id]) return "parent";
  if (node.id === step.newNode) return node.kind === "goal" || node.kind === "empty" ? "danger" : "new";
  if (node.kind === "goal" || node.kind === "empty") return "danger";
  return "active";
}

function edgeGeometry(edge: DerivationEdge) {
  const from = CLAUSE_NODES[edge.from];
  const to = CLAUSE_NODES[edge.to];
  const x1 = from.x;
  const y1 = from.y + NODE_H / 2;
  const x2 = to.x;
  const y2 = to.y - NODE_H / 2 - 3;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 8;
  const head = [
    [x2, y2],
    [x2 - size * Math.cos(angle - Math.PI / 7), y2 - size * Math.sin(angle - Math.PI / 7)],
    [x2 - size * Math.cos(angle + Math.PI / 7), y2 - size * Math.sin(angle + Math.PI / 7)],
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  return { path: `M ${x1} ${y1} L ${x2} ${y2}`, head, midX: (x1 + x2) / 2, midY: (y1 + y2) / 2 };
}

function ClauseText({ node, cancelled, visible }: { node: ClauseNode; cancelled?: string; visible: boolean }) {
  if (!visible) {
    return <tspan fill="#8b9a90">?</tspan>;
  }
  if (node.literals.length === 0) {
    return (
      <tspan fill="#EF4444" fontWeight={700} fontSize={18}>
        □
      </tspan>
    );
  }
  return (
    <>
      {node.literals.map((literal, index) => {
        const isCancelled = literal === cancelled;
        return (
          <tspan key={literal}>
            {index > 0 && <tspan fill="#8b9a90"> ∨ </tspan>}
            <tspan
              fill={isCancelled ? "#EF4444" : "#17231e"}
              fontWeight={isCancelled ? 700 : 500}
              textDecoration={isCancelled ? "line-through" : undefined}
            >
              {literal}
            </tspan>
          </tspan>
        );
      })}
    </>
  );
}

function DiagramNode({ node, step }: { node: ClauseNode; step: ResolutionStep }) {
  const tone = getNodeTone(node, step);
  const style = NODE_STYLES[tone];
  const visible = tone !== "placeholder";
  const isNew = node.id === step.newNode;
  const label = visible ? `${node.id} · ${node.origin}` : node.id;

  return (
    <motion.g
      initial={false}
      animate={{ opacity: style.opacity, scale: isNew ? [0.85, 1.06, 1] : 1 }}
      transition={{ duration: isNew ? 0.45 : 0.3, ease: "easeOut", delay: isNew ? 0.35 : 0 }}
      style={{ transformOrigin: `${node.x}px ${node.y}px`, transformBox: "view-box" }}
    >
      <title>{visible ? `${node.id}: ${node.literals.join(" ∨ ") || "□"} (${node.origin})` : `${node.id} belum diturunkan`}</title>
      <motion.rect
        x={node.x - NODE_W / 2}
        y={node.y - NODE_H / 2}
        width={NODE_W}
        height={NODE_H}
        rx={7}
        initial={false}
        animate={{ fill: style.fill, stroke: style.stroke }}
        transition={{ duration: 0.3 }}
        strokeWidth={tone === "idle" || tone === "placeholder" ? 1 : 1.75}
        strokeDasharray={style.dash}
      />
      <text
        x={node.x - NODE_W / 2 + 9}
        y={node.y - 9}
        fontSize={9.5}
        fill="#68756e"
        fontFamily="var(--font-geist-mono), monospace"
        fontWeight={600}
      >
        {label}
      </text>
      <text
        x={node.x}
        y={node.y + 14}
        textAnchor="middle"
        fontSize={13.5}
        fontFamily="var(--font-geist-mono), monospace"
      >
        <ClauseText node={node} cancelled={step.cancelled?.[node.id]} visible={visible} />
      </text>
    </motion.g>
  );
}

function AnimatedEdge({ edge }: { edge: DerivationEdge }) {
  const { path, head, midX, midY } = edgeGeometry(edge);
  const color = EDGE_COLORS[edge.type];
  const labelWidth = (edge.label?.length ?? 0) * 7 + 18;

  return (
    <g>
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={2.25}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
      <motion.polygon
        points={head}
        fill={color}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.1 }}
      />
      {edge.label && (
        <motion.g
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.225, duration: 0.2 }}
        >
          <rect
            x={midX - labelWidth / 2}
            y={midY - 11}
            width={labelWidth}
            height={22}
            rx={11}
            fill="#ffffff"
            stroke={color}
            strokeWidth={1.25}
          />
          <text
            x={midX}
            y={midY + 4}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="#17231e"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {edge.label}
          </text>
        </motion.g>
      )}
    </g>
  );
}

function StaticEdge({ edge, color }: { edge: DerivationEdge; color: string }) {
  const { path, head } = edgeGeometry(edge);
  return (
    <motion.g initial={false} animate={{ opacity: 1 }}>
      <motion.path d={path} fill="none" strokeWidth={1.5} initial={false} animate={{ stroke: color }} />
      <motion.polygon points={head} initial={false} animate={{ fill: color }} />
    </motion.g>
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
      <span className="inline-block h-0.5 w-5 rounded" style={{ background: color }} />
      {label}
    </span>
  );
}

export default function ResolutionStepper() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalSteps = RESOLUTION_STEPS.length;
  const currentStep = RESOLUTION_STEPS[currentStepIndex];
  const nextStep = RESOLUTION_STEPS[currentStepIndex + 1];
  const isSummary = currentStep.phaseBadge === "SUMMARY";

  const pastEdges = useMemo(
    () => RESOLUTION_STEPS.slice(0, currentStepIndex).flatMap((step) => step.edges),
    [currentStepIndex],
  );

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

  // Pintasan keyboard hanya aktif saat fokus berada di dalam stepper,
  // agar panah dan spasi tetap bisa dipakai untuk scroll halaman.
  const containerRef = useRef<HTMLDivElement>(null);
  const keyActions = useRef({ next: handleNext, back: handleBack, toggle: togglePlay });
  useEffect(() => {
    keyActions.current = { next: handleNext, back: handleBack, toggle: togglePlay };
  });

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target as Node | null;
      if (!target || !containerRef.current?.contains(target)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        keyActions.current.next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        keyActions.current.back();
      } else if (event.key === " " && !(target instanceof HTMLButtonElement)) {
        event.preventDefault();
        keyActions.current.toggle();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="region"
        aria-label="Animasi resolution refutation kasus peminjaman buku"
        ref={containerRef}
        className="my-6 overflow-hidden rounded-lg border border-[#d7e1d4] bg-white"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e0e6de] px-4 py-3">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-wider text-[#8b9a90]">
              ANIMASI · RESOLUTION REFUTATION
            </div>
            <div className="text-[15px] font-semibold text-[#17231e]">Dari ¬T sampai klausa kosong</div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#255a43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4836]"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? "Jeda" : "Putar"}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-3 py-1.5 text-xs font-semibold text-[#255a43] hover:bg-[#eef4e9]"
            >
              <RotateCcw size={14} /> Ulang
            </button>
          </div>
        </div>

        {/* Status bar */}
        <div className="grid grid-cols-1 gap-2 bg-[#fbfaf4] px-4 py-3 sm:grid-cols-3">
          <StatusCard label="KLAUSA YANG DI-RESOLVE" value={currentStep.status.activeClauses} />
          <StatusCard
            label="LITERAL KOMPLEMENTER"
            value={currentStep.status.complementary}
            highlight={currentStep.status.complementary !== "—"}
          />
          <StatusCard label="HIMPUNAN KLAUSA" value={currentStep.status.clauseCount} />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-y border-[#e0e6de] px-4 py-2 font-mono text-[11px] text-[#536159]">
          <LegendItem color={EDGE_COLORS.parent} label="klausa induk → resolvent" />
          <LegendItem color={EDGE_COLORS.contradiction} label="menuju kontradiksi □" />
          <LegendItem color={PAST_EDGE_COLOR} label="langkah sebelumnya" />
          <span className="inline-flex items-center gap-1.5">
            <span className="font-bold text-[#EF4444] line-through">T</span> literal yang dihapus
          </span>
        </div>

        {/* Diagram */}
        <div
          className="px-2 py-3"
          style={{
            backgroundImage:
              "linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="mx-auto block h-auto w-full max-w-[800px]"
            role="img"
            aria-label={`Pohon derivasi resolution, langkah ${currentStep.stepNumber}: ${currentStep.title}`}
          >
            <g>
              {pastEdges.map((edge) => (
                <StaticEdge key={edge.id} edge={edge} color={isSummary ? PROOF_EDGE_COLOR : PAST_EDGE_COLOR} />
              ))}
            </g>
            <g>
              {currentStep.edges.map((edge) => (
                <AnimatedEdge key={`${currentStepIndex}-${edge.id}`} edge={edge} />
              ))}
            </g>
            <g>
              {CLAUSE_ORDER.map((id: ClauseId) => (
                <DiagramNode key={id} node={CLAUSE_NODES[id]} step={currentStep} />
              ))}
            </g>
          </svg>
        </div>

        {/* Narrative + log */}
        <div className="grid grid-cols-1 border-t border-[#e0e6de] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="min-h-[170px] px-4 py-4 md:border-r md:border-[#e0e6de]">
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
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#d7e1d4] px-3 py-1.5 text-xs font-semibold text-[#255a43] hover:bg-[#eef4e9] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={14} /> Kembali
          </button>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih langkah">
            {RESOLUTION_STEPS.map((step, index) => {
              const isCurrent = index === currentStepIndex;
              const isDone = index < currentStepIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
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
