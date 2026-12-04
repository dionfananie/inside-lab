import { MotionConfig, motion } from "framer-motion";
import { Hand, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

import { cn } from "~/lib/utils";
import { CATEGORY_STYLE, FORMULA_TILES, type FormulaCategory } from "./formula-board-data";

const TILE_WIDTH = "12.5rem";
const TILE_HEIGHT = "5.5rem";

/**
 * Papan drag bebas: setiap kotak formula dapat diseret ke mana pun di dalam papan.
 * Kotak memantul di tepi papan, tetap meluncur setelah dilepas (momentum),
 * dan kotak yang sedang dipegang naik ke lapisan paling atas.
 */
export default function FormulaDragBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const topLayer = useRef(1);
  const [layer, setLayer] = useState<Record<string, number>>({});
  const [lastTouched, setLastTouched] = useState<string | null>(null);
  const [round, setRound] = useState(0);

  function bringToFront(id: string) {
    topLayer.current += 1;
    const next = topLayer.current;
    setLayer((current) => ({ ...current, [id]: next }));
    setLastTouched(id);
  }

  function reset() {
    topLayer.current = 1;
    setLayer({});
    setLastTouched(null);
    setRound((value) => value + 1);
  }

  const touched = FORMULA_TILES.find((tile) => tile.id === lastTouched);
  const categories = Object.keys(CATEGORY_STYLE) as FormulaCategory[];

  return (
    <MotionConfig reducedMotion="user">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className={cn("rounded-full px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wide", CATEGORY_STYLE[category].chip)}
            >
              {CATEGORY_STYLE[category].label}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#cfdccf] bg-white px-3 py-1.5 text-sm font-semibold text-[#255a43] hover:bg-[#eef7f1]"
        >
          <RotateCcw size={14} /> Kembalikan posisi
        </button>
      </div>

      <div
        ref={boardRef}
        className="relative h-[620px] overflow-hidden rounded-xl border-2 border-dashed border-[#c9d6c9] bg-[radial-gradient(#dfe7de_1px,transparent_1px)] [background-size:18px_18px] sm:h-[520px]"
        aria-label="Papan formula computational logic yang dapat diseret"
      >
        {FORMULA_TILES.map((tile, index) => {
          const style = CATEGORY_STYLE[tile.category];
          return (
            <motion.div
              key={`${round}-${tile.id}`}
              drag
              dragConstraints={boardRef}
              dragElastic={0.18}
              dragTransition={{ bounceStiffness: 420, bounceDamping: 18, power: 0.35 }}
              onPointerDown={() => bringToFront(tile.id)}
              initial={{ scale: 0.6, y: -12 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: index * 0.035, type: "spring", stiffness: 320, damping: 22 }}
              whileHover={{ scale: 1.03 }}
              whileDrag={{ scale: 1.08, rotate: -2, boxShadow: "0 18px 36px rgba(23, 35, 30, 0.18)" }}
              style={{
                width: TILE_WIDTH,
                left: `calc((100% - ${TILE_WIDTH}) * ${tile.x / 100})`,
                top: `calc((100% - ${TILE_HEIGHT}) * ${tile.y / 100})`,
                zIndex: layer[tile.id] ?? 0,
              }}
              className={cn(
                "absolute cursor-grab touch-none select-none rounded-lg border px-3.5 py-2.5 shadow-sm active:cursor-grabbing",
                style.tile,
              )}
            >
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6b7a70]">{tile.name}</div>
              <div className="mt-1 font-mono text-[13.5px] font-semibold leading-snug text-[#17231e]">{tile.formula}</div>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-sm text-[#5c6b62]" aria-live="polite">
        <Hand size={14} />
        {touched ? (
          <span>
            Terakhir dipegang: <strong className="text-[#17231e]">{touched.name}</strong>{" "}
            <code className="font-mono">{touched.formula}</code>
          </span>
        ) : (
          <span>Seret, lempar, dan tumpuk kotak formula sesukamu di dalam papan.</span>
        )}
      </p>
    </MotionConfig>
  );
}
