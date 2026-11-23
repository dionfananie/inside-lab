import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ListOrdered, RotateCcw } from "lucide-react";
import type { NodeKind, WalkthroughConfig } from "./walkthrough";

interface Props {
  config: WalkthroughConfig;
}

// Warna & label visual per jenis node (disesuaikan dari blueprint untuk domain pembuktian).
const KIND_COLORS: Record<NodeKind, string> = {
  premise: "#f59e0b",
  assumption: "#f59e0b",
  derived: "#10b981",
  conclusion: "#0f172a",
  contradiction: "#ef4444",
};

const KIND_FILLS: Record<NodeKind, string> = {
  premise: "#fffbeb",
  assumption: "#fffbeb",
  derived: "#ecfdf5",
  conclusion: "#ecfdf5",
  contradiction: "#fef2f2",
};

const PHASE_STYLES: Record<string, string> = {
  PROBLEM: "bg-rose-100 text-rose-700 border-rose-300",
  CONCEPT: "bg-amber-100 text-amber-700 border-amber-300",
  SOLUTION: "bg-emerald-100 text-emerald-700 border-emerald-300",
  RECAP: "bg-indigo-100 text-indigo-700 border-indigo-300",
};

export function InteractiveWalkthrough({ config }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [replayTrigger, setReplayTrigger] = useState(0);

  const totalSteps = config.steps.length;
  const activeStep = config.steps[currentIndex];
  const nextStep = config.steps[currentIndex + 1];

  const handleNext = () => {
    if (currentIndex < totalSteps - 1) setCurrentIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const handleReplay = () => {
    setReplayTrigger((prev) => prev + 1);
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl border-2 border-slate-900 bg-white shadow-sm overflow-hidden font-sans">
      {/* 1. Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50 gap-3">
        <div className="min-w-0">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {config.ruleName}
          </span>
          <span className="block font-semibold text-sm text-slate-800 truncate">
            {config.scenarioTitle}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-slate-300 text-slate-700">
            <ListOrdered className="w-3.5 h-3.5" />
            {totalSteps} steps
          </span>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-900 text-slate-900 hover:bg-slate-100 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay
          </button>
        </div>
      </div>

      {/* 2. Metric Strip */}
      <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50/60 border-b border-slate-200">
        {activeStep.metrics.map((metric) => (
          <div key={metric.id} className="rounded-xl border border-slate-300 bg-white px-3 py-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {metric.label}
            </div>
            <div
              className={`text-lg font-extrabold mt-0.5 ${
                metric.highlight === "success"
                  ? "text-emerald-600"
                  : metric.highlight === "warning"
                    ? "text-amber-600"
                    : "text-indigo-600"
              }`}
            >
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* 3. SVG Diagram Canvas */}
      <div className="relative bg-[#faf8f5] border-b border-slate-200 p-4">
        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mb-2">
          {config.legends.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <svg
          key={`${currentIndex}-${replayTrigger}`}
          viewBox="0 0 800 300"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`Diagram langkah ${activeStep.stepNumber}: ${activeStep.title}`}
        >
          {/* Background Grid Pattern */}
          <defs>
            <pattern id="walkthrough-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="300" fill="url(#walkthrough-grid)" rx="12" />

          {/* Edges / Connections */}
          {activeStep.edges.map((edge) => {
            const fromNode = activeStep.nodes.find((n) => n.id === edge.from);
            const toNode = activeStep.nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;
            const dotColor = edge.type === "infer" ? "#10b981" : "#f59e0b";

            return (
              <g key={edge.id}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={edge.type === "infer" ? "#0f766e" : "#b45309"}
                  strokeWidth="2.5"
                  strokeDasharray={edge.dashed ? "6 6" : undefined}
                  strokeOpacity="0.75"
                />
                {edge.animated && (
                  <motion.circle
                    r="6"
                    fill={dotColor}
                    initial={{ cx: fromNode.x, cy: fromNode.y }}
                    animate={{ cx: toNode.x, cy: toNode.y }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                {edge.label && (
                  <g transform={`translate(${midX}, ${midY - 22})`}>
                    <rect
                      x="-65"
                      y="-12"
                      width="130"
                      height="24"
                      rx="12"
                      fill="#fff7ed"
                      stroke="#1e293b"
                      strokeWidth="1.5"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[11px] font-semibold fill-slate-800"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {activeStep.nodes.map((node) => {
            const isConclusion = node.iconType === "conclusion";
            const isContradiction = node.iconType === "contradiction";
            const w = Math.max(76, node.label.length * 7.5 + 22);
            return (
              <motion.g
                key={node.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                transform={`translate(${node.x}, ${node.y})`}
              >
                <rect
                  x={-w / 2}
                  y="-36"
                  width={w}
                  height="72"
                  rx="16"
                  fill={KIND_FILLS[node.iconType]}
                  stroke={KIND_COLORS[node.iconType]}
                  strokeWidth={isConclusion ? 3 : 2.5}
                />
                <rect
                  x={-w / 2}
                  y="26"
                  width={w}
                  height="22"
                  rx="11"
                  fill="#ffffff"
                  stroke={KIND_COLORS[node.iconType]}
                  strokeWidth="2"
                />
                <text
                  y="37"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={`text-[11px] font-bold ${
                    isContradiction ? "fill-red-700" : "fill-slate-900"
                  }`}
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text y="62" textAnchor="middle" className="text-[11px] fill-slate-500">
                    {node.sublabel}
                  </text>
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* 4. Narrative & Explanation Panel */}
      <div className="p-5 bg-white">
        <div className="flex items-center gap-2.5 mb-2">
          <span
            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${
              PHASE_STYLES[activeStep.phase] ?? PHASE_STYLES.CONCEPT
            }`}
          >
            {activeStep.phase}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            STEP {activeStep.stepNumber} / {totalSteps}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.stepNumber}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-lg font-bold text-slate-900 mb-2">{activeStep.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{activeStep.description}</p>

            {activeStep.whatChanged.length > 0 && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  What Changed
                </div>
                <ul className="space-y-1 text-xs font-medium text-slate-700">
                  {activeStep.whatChanged.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-indigo-600 font-bold">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 5. Footer Navigation */}
      <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 space-y-3">
        {/* Stepper Dots */}
        <div className="flex items-center justify-between gap-1">
          {config.steps.map((step, idx) => {
            const isActive = idx === currentIndex;
            const isPast = idx < currentIndex;
            return (
              <button
                type="button"
                key={step.stepNumber}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Langkah ${step.stepNumber}: ${step.title}`}
                className={`w-7 h-7 rounded-full text-xs font-bold border transition cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : isPast
                      ? "bg-indigo-100 text-indigo-700 border-indigo-300"
                      : "bg-white text-slate-500 border-slate-300 hover:border-slate-400"
                }`}
              >
                {step.stepNumber}
              </button>
            );
          })}
        </div>

        {/* Back / Next Buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={currentIndex === totalSteps - 1}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition cursor-pointer"
          >
            <span>{nextStep ? `Next: ${nextStep.shortTitle}` : "Completed"}</span>
            {nextStep && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
