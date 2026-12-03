import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check, Eye, RotateCcw, Trophy } from "lucide-react";

import { combinationNote, isVariableHeader } from "./TruthTable";

type Value = "T" | "F";
type CellState = { picked: Value | null; solved: boolean; wrongCount: number; revealed: boolean };

interface TruthTableQuizProps {
  caption: string;
  headers: string[];
  /** Kunci jawaban berisi "T"/"F". Kolom variabel (P, Q, R) ditampilkan, kolom formula ditebak. */
  rows: string[][];
  description?: string;
}

const cellKey = (row: number, col: number) => `${row}-${col}`;

export default function TruthTableQuiz({ caption, headers, rows, description }: TruthTableQuizProps) {
  const quizColumns = headers.map((header, index) => (isVariableHeader(header) ? -1 : index)).filter((index) => index >= 0);
  const totalCells = rows.length * quizColumns.length;
  const note = combinationNote(headers);

  const [cells, setCells] = useState<Record<string, CellState>>({});
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<{ key: string; n: number } | null>(null);

  const getCell = (key: string): CellState =>
    cells[key] ?? { picked: null, solved: false, wrongCount: 0, revealed: false };

  const doneCells = Object.values(cells).filter((cell) => cell.solved || cell.revealed).length;
  const finished = doneCells === totalCells;
  const anyRevealed = Object.values(cells).some((cell) => cell.revealed);
  const firstTry = Object.values(cells).filter((cell) => cell.solved && cell.wrongCount === 0).length;

  const choose = (row: number, col: number, value: Value) => {
    const key = cellKey(row, col);
    const current = getCell(key);
    if (current.solved || current.revealed) return;
    // Mengklik ulang pilihan salah yang sama tidak dihitung sebagai kesalahan baru.
    if (current.picked === value) return;
    const correct = rows[row][col] === value;
    if (!correct) {
      setMistakes((count) => count + 1);
      setShake((prev) => ({ key, n: (prev?.n ?? 0) + 1 }));
    }
    setCells((prev) => ({
      ...prev,
      [key]: {
        picked: value,
        solved: correct,
        wrongCount: current.wrongCount + (correct ? 0 : 1),
        revealed: false,
      },
    }));
  };

  const revealAll = () => {
    setCells((prev) => {
      const next = { ...prev };
      rows.forEach((_, row) =>
        quizColumns.forEach((col) => {
          const key = cellKey(row, col);
          const current = next[key];
          if (!current?.solved) {
            next[key] = { picked: rows[row][col] as Value, solved: false, wrongCount: current?.wrongCount ?? 0, revealed: true };
          }
        }),
      );
      return next;
    });
  };

  const reset = () => {
    setCells({});
    setMistakes(0);
    setShake(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      {description && <p className="session-one-truth-description">{description}</p>}
      <div className="my-3 overflow-hidden rounded-lg border border-[#d7e1d4] bg-white">
        {/* Bar status */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e0e6de] bg-[#fbfaf4] px-3 py-2">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold text-[#536159]">
            <span>
              TERJAWAB <span className="text-[#17231e]">{doneCells}/{totalCells}</span>
            </span>
            <span>
              SALAH{" "}
              <motion.span
                key={mistakes}
                initial={{ scale: mistakes ? 1.4 : 1 }}
                animate={{ scale: 1 }}
                className={`inline-block ${mistakes ? "text-[#b91c1c]" : "text-[#17231e]"}`}
              >
                {mistakes}
              </motion.span>
            </span>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={revealAll}
              disabled={finished}
              className="inline-flex items-center gap-1 rounded-md border border-[#d7e1d4] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#255a43] hover:bg-[#eef4e9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Eye size={13} /> Tampilkan jawaban
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-md border border-[#d7e1d4] bg-white px-2.5 py-1 text-[11.5px] font-semibold text-[#255a43] hover:bg-[#eef4e9]"
            >
              <RotateCcw size={13} /> Ulangi
            </button>
          </div>
        </div>
        <div className="h-1 bg-[#eef1ec]">
          <motion.div
            className="h-full bg-[#10B981]"
            initial={false}
            animate={{ width: `${(doneCells / totalCells) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>

        {/* Tabel */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr>
                {headers.map((header, col) => (
                  <th
                    scope="col"
                    key={`${header}-${col}`}
                    className={`border-b border-[#e0e6de] px-3 py-2 text-left font-mono text-[12px] font-bold ${
                      quizColumns.includes(col) ? "bg-[#fffbeb] text-[#92400e]" : "text-[#536159]"
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-[#eef1ec] last:border-b-0">
                  {row.map((value, col) => {
                    if (!quizColumns.includes(col)) {
                      return (
                        <td key={col} className="px-3 py-2 font-mono text-[13px] font-semibold text-[#17231e]">
                          {value === "T" ? "TRUE" : "FALSE"}
                        </td>
                      );
                    }
                    const key = cellKey(rowIndex, col);
                    const cell = getCell(key);
                    const locked = cell.solved || cell.revealed;
                    return (
                      <td key={col} className="px-3 py-1.5">
                        <motion.div
                          key={shake?.key === key ? `${key}-${shake.n}` : key}
                          animate={shake?.key === key ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-center gap-1.5"
                        >
                          {locked ? (
                            <motion.span
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", stiffness: 320, damping: 16 }}
                              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[12.5px] font-bold ${
                                cell.solved
                                  ? "bg-[#ecfdf5] text-[#047857] ring-1 ring-[#10B981]"
                                  : "bg-[#f0f2ed] text-[#68756e] ring-1 ring-[#c9d3cb]"
                              }`}
                            >
                              {cell.solved && <Check size={13} />}
                              {value === "T" ? "TRUE" : "FALSE"}
                            </motion.span>
                          ) : (
                            (["T", "F"] as Value[]).map((option) => {
                              const wrongPick = cell.picked === option && !cell.solved;
                              return (
                                <motion.button
                                  key={option}
                                  type="button"
                                  whileTap={{ scale: 0.92 }}
                                  onClick={() => choose(rowIndex, col, option)}
                                  aria-label={`Baris ${rowIndex + 1}, ${headers[col]} = ${option === "T" ? "TRUE" : "FALSE"}`}
                                  className={`rounded-md border px-2.5 py-1 font-mono text-[12px] font-bold transition-colors ${
                                    wrongPick
                                      ? "border-[#EF4444] bg-[#fef2f2] text-[#b91c1c] line-through"
                                      : "border-[#d7e1d4] bg-white text-[#255a43] hover:border-[#F59E0B] hover:bg-[#fffbeb]"
                                  }`}
                                >
                                  {option === "T" ? "TRUE" : "FALSE"}
                                </motion.button>
                              );
                            })
                          )}
                        </motion.div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Hasil */}
        <AnimatePresence>
          {finished && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[#e0e6de]"
            >
              <div
                className={`flex items-center gap-2 px-3 py-2.5 text-[13px] font-medium ${
                  anyRevealed ? "bg-[#f0f2ed] text-[#526357]" : "bg-[#ecfdf5] text-[#047857]"
                }`}
              >
                {!anyRevealed && (
                  <motion.span initial={{ rotate: -30, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 12 }}>
                    <Trophy size={16} className="text-[#F59E0B]" />
                  </motion.span>
                )}
                {anyRevealed
                  ? "Jawaban ditampilkan. Tekan Ulangi untuk mencoba sendiri."
                  : mistakes === 0
                    ? `Sempurna! Semua ${totalCells} baris benar pada percobaan pertama.`
                    : `Selesai! ${firstTry} dari ${totalCells} baris benar pada percobaan pertama, ${mistakes} kesalahan.`}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {note && <p className="session-one-combination-note">{note}</p>}
    </MotionConfig>
  );
}
