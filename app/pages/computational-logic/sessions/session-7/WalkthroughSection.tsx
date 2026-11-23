import { useState } from "react";
import { InteractiveWalkthrough } from "./InteractiveWalkthrough";
import { sessionSevenWalkthroughs } from "./walkthrough";

export function WalkthroughSection() {
  const [activeId, setActiveId] = useState(sessionSevenWalkthroughs[0].id);
  const active = sessionSevenWalkthroughs.find((w) => w.id === activeId) ?? sessionSevenWalkthroughs[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih aturan pembuktian">
        {sessionSevenWalkthroughs.map((w) => {
          const isActive = w.id === activeId;
          return (
            <button
              type="button"
              key={w.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(w.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                isActive
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-300 hover:border-slate-500"
              }`}
            >
              {w.ruleName}
            </button>
          );
        })}
      </div>

      <InteractiveWalkthrough config={active} />

      {active.source && (
        <p className="text-xs text-slate-400">
          Sumber materi: {active.source}
        </p>
      )}
    </div>
  );
}
