# Blueprint: Interactive Step-by-Step Diagram Walkthrough

> **Tujuan Dokumen:** Spesifikasi arsitektur dan template implementasi komponen **Interactive Walkthrough / Step-by-Step Diagram** (seperti pada modul pembelajaran interaktif ScaleDojo) menggunakan stack web modern (**React + TypeScript + Tailwind CSS + Framer Motion / SVG**).
>
> **Status Konten:** *Placeholder Ready* — Materi, node, dan skenario langkah-langkah dapat diisi sesuai topik yang akan diberikan pada prompt berikutnya.

---

## 1. Tech Stack & Arsitektur Komponen

Komponen ini bukan file video statis (`.mp4`), melainkan **state-driven interactive SVG/Canvas animation** yang dikendalikan oleh state langkah (`currentStep`).

| Layer | Teknologi | Peran Utama |
| :--- | :--- | :--- |
| **UI Framework** | React + TypeScript | Manajemen state (`currentStep`, `isPlaying`, `replayKey`) dan tipe data skenario yang ketat. |
| **Styling & Layout** | Tailwind CSS | Styling kartu, badge indikator step, metric cards, tombol navigasi, dan layout responsif. |
| **Visualisasi Diagram** | Custom SVG + Framer Motion | Rendering node, jalur koneksi (*dashed/solid paths*), animasi paket data bergerak, dan transisi antar-state. |
| **Iconography** | Lucide React | Ikon standar untuk kontrol (`ArrowLeft`, `ArrowRight`, `RotateCcw`, `ListOrdered`, dll.). |

---

## 2. Struktur Anatomi UI (Layout Breakdown)

Berdasarkan referensi visual komponen pembelajaran interaktif, struktur UI dibagi menjadi **5 zona vertikal**:

1. **Top Header Bar:**
   * Judul skenario di sisi kiri (contoh: *"A user in Mumbai, a server in Virginia"*).
   * Pill badge jumlah langkah (`7 steps`) dan tombol **Replay** di sisi kanan untuk mengulang animasi pada step aktif.
2. **KPI / Metric Strip (3 Kolom):**
   * Menampilkan 3 metrik utama yang berubah dinamis setiap kali step berpindah (contoh: *Metric 1*, *Metric 2*, *Metric 3* beserta nilai dan perubahannya).
3. **Interactive Diagram Canvas (SVG Stage):**
   * *Legend* di pojok kiri atas (indikator warna jalur, misal: `request` vs `response` atau `active` vs `idle`).
   * *Grid / Isometric Background Pattern* sebagai kanvas visual.
   * *Nodes & Edges:* Elemen entitas (Client, Edge, Origin, Queue, dll.) beserta label status dan animasi aliran data di sepanjang garis penghubung.
4. **Narrative & Diff Panel:**
   * Badge status fase (contoh: `PROBLEM`, `SOLUTION`, `TRADE-OFF`) + indikator `STEP X / N`.
   * Judul langkah (*Step Title*) & deskripsi penjelasan ringkas.
   * Daftar poin **What Changed** (perubahan spesifik yang terjadi pada langkah tersebut).
5. **Step Navigation Footer:**
   * *Step Stepper Dots/Numbers* (`1`, `2`, `3`, ..., `N`) yang bisa diklik langsung untuk melompat ke step tertentu.
   * Tombol **Back** dan tombol aksi utama **Next: [Judul Step Berikutnya] →**.

---

## 3. Struktur Data (TypeScript Schema)

Gunakan skema data deklaratif ini agar materi topik apa pun nantinya tinggal dipetakan ke dalam array `steps` tanpa mengubah kode UI komponen.

```typescript
export type StepPhase = 'PROBLEM' | 'CONCEPT' | 'SOLUTION' | 'OPTIMIZATION' | 'RECAP';

export interface DiagramMetric {
  id: string;
  label: string;
  value: string;
  highlight?: 'neutral' | 'warning' | 'success';
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // Koordinat SVG (0 - 800)
  y: number; // Koordinat SVG (0 - 360)
  iconType: 'user' | 'edge' | 'origin' | 'database' | 'queue' | 'service';
  status?: 'active' | 'idle' | 'warning' | 'cached';
}

export interface DiagramEdge {
  id: string;
  from: string; // Node ID asal
  to: string;   // Node ID tujuan
  label?: string;
  type: 'request' | 'response' | 'sync' | 'blocked';
  animated?: boolean;
  dashed?: boolean;
}

export interface WalkthroughStep {
  stepNumber: number;
  phase: StepPhase;
  shortTitle: string;       // Untuk label tombol "Next: [shortTitle]"
  title: string;            // Judul utama di panel narasi
  description: string;      // Penjelasan konsep pada step ini
  whatChanged: string[];    // Poin perubahan metrik/arsitektur
  metrics: [DiagramMetric, DiagramMetric, DiagramMetric];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface WalkthroughConfig {
  scenarioTitle: string;
  legends: { label: string; color: string }[];
  steps: WalkthroughStep[];
}
```

---

## 4. Template Implementasi Komponen React

Berikut adalahkerangka komponen utama (`InteractiveWalkthrough.tsx`) yang siap menerima objek `WalkthroughConfig`:

```tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ArrowLeft, ArrowRight, ListOrdered } from 'lucide-react';
import { WalkthroughConfig } from './types';

interface Props {
  config: WalkthroughConfig;
}

export const InteractiveWalkthrough: React.FC<Props> = ({ config }) => {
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
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
        <span className="font-semibold text-sm text-slate-800 truncate">
          {config.scenarioTitle}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white border border-slate-300 text-slate-700">
            <ListOrdered className="w-3.5 h-3.5" />
            {totalSteps} steps
          </span>
          <button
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
          <div
            key={metric.id}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {metric.label}
            </div>
            <div className="text-lg font-extrabold text-indigo-600 mt-0.5">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* 3. SVG Diagram Canvas */}
      <div className="relative bg-[#faf8f5] border-b border-slate-200 p-4">
        {/* Legend */}
        <div className="flex items-center gap-4 text-xs text-slate-600 mb-2">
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
        >
          {/* Background Grid Pattern */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="300" fill="url(#grid)" rx="12" />

          {/* Edges / Connections */}
          {activeStep.edges.map((edge) => {
            const fromNode = activeStep.nodes.find((n) => n.id === edge.from);
            const toNode = activeStep.nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;

            return (
              <g key={edge.id}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#1e293b"
                  strokeWidth="2.5"
                  strokeDasharray={edge.dashed ? '6 6' : undefined}
                />
                {edge.animated && (
                  <motion.circle
                    r="6"
                    fill={edge.type === 'response' ? '#10b981' : '#f59e0b'}
                    initial={{ cx: fromNode.x, cy: fromNode.y }}
                    animate={{ cx: toNode.x, cy: toNode.y }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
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
          {activeStep.nodes.map((node) => (
            <motion.g
              key={node.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              transform={`translate(${node.x}, ${node.y})`}
            >
              <rect
                x="-36"
                y="-36"
                width="72"
                height="72"
                rx="16"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
              <rect
                x="-36"
                y="26"
                width="72"
                height="22"
                rx="11"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <text
                y="37"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[11px] font-bold fill-slate-900"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  y="62"
                  textAnchor="middle"
                  className="text-[11px] fill-slate-500"
                >
                  {node.sublabel}
                </text>
              )}
            </motion.g>
          ))}
        </svg>
      </div>

      {/* 4. Narrative & Explanation Panel */}
      <div className="p-5 bg-white">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-rose-100 text-rose-700 border border-rose-300">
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
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              {activeStep.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {activeStep.description}
            </p>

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
                key={step.stepNumber}
                onClick={() => setCurrentIndex(idx)}
                className={`w-7 h-7 rounded-full text-xs font-bold border transition cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : isPast
                    ? 'bg-indigo-100 text-indigo-700 border-indigo-300'
                    : 'bg-white text-slate-500 border-slate-300 hover:border-slate-400'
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
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === totalSteps - 1}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition cursor-pointer"
          >
            <span>
              {nextStep ? `Next: ${nextStep.shortTitle}` : 'Completed'}
            </span>
            {nextStep && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
```

---

## 5. Placeholder Konfigurasi Materi (Siap Diisi Prompt Berikutnya)

Saat materi sudah ditentukan, cukup isi struktur objek di bawah ini:

```ts
export const topicWalkthroughData: WalkthroughConfig = {
  scenarioTitle: '[ISI JUDUL SKENARIO MATERI]',
  legends: [
    { label: '[Label Aliran 1]', color: '#f59e0b' },
    { label: '[Label Aliran 2]', color: '#10b981' },
  ],
  steps: [
    {
      stepNumber: 1,
      phase: 'PROBLEM',
      shortTitle: '[Judul Singkat Step 2]',
      title: '[Judul Lengkap Step 1]',
      description: '[Penjelasan konsep step 1...]',
      whatChanged: ['[Poin perubahan 1]', '[Poin perubahan 2]'],
      metrics: [
        { id: 'm1', label: '[METRIK 1]', value: '[NILAI]' },
        { id: 'm2', label: '[METRIK 2]', value: '[NILAI]' },
        { id: 'm3', label: '[METRIK 3]', value: '[NILAI]' },
      ],
      nodes: [
        { id: 'node-1', label: '[Node A]', sublabel: '[Detail]', x: 180, y: 150, iconType: 'user' },
        { id: 'node-2', label: '[Node B]', sublabel: '[Detail]', x: 620, y: 150, iconType: 'origin' },
      ],
      edges: [
        {
          id: 'edge-1',
          from: 'node-1',
          to: 'node-2',
          label: '[Label Koneksi]',
          type: 'request',
          animated: true,
          dashed: true,
        },
      ],
    },
    // Tambahkan Step 2..N di sini sesuai materi
  ],
};
```

---

## 6. Instruksi Prompt Berikutnya

Untuk mengisi blueprint ini dengan materi spesifik, kirimkan prompt dengan detail:
1. **Topik / Materi** yang ingin divisualisasikan.
2. **Jumlah Step** yang diinginkan (misal: 5–7 langkah).
3. **Aktor / Node utama** yang terlibat dan perubahan metrik di tiap tahap.
