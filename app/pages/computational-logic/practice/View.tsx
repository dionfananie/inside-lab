import { ArrowLeft, ArrowRight } from "lucide-react";

import QuestGame from "../components/QuestGame";
import { SESSION_1_7_QUESTIONS } from "./session-1-7-questions";

const ROUND_SIZE = 10;

const sessionTopics = [
  { session: 1, label: "Pengantar logika formal" },
  { session: 2, label: "Proposisi & connectives" },
  { session: 3, label: "Truth table & WFF" },
  { session: 4, label: "Ekuivalensi & validitas" },
  { session: 5, label: "Inference rules & chaining" },
  { session: 6, label: "Predicate logic" },
  { session: 7, label: "Natural Deduction" },
];

const countBySession = (session: number) =>
  SESSION_1_7_QUESTIONS.filter((q) => q.topic.startsWith(`Sesi ${session} `)).length;

export default function PracticeSessionOneToSevenPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf4] pb-16">
      <header className="mx-auto flex w-[min(880px,calc(100%-32px))] items-center justify-between border-b border-[#dfe5dc] py-5">
        <a
          href="/computational-logic"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#255a43] hover:underline"
        >
          <ArrowLeft size={15} /> Computational Logic
        </a>
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#8b9a90]">
          LATIHAN · SETELAH SESI 7
        </span>
      </header>

      <section className="mx-auto w-[min(880px,calc(100%-32px))] pt-10">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">
          PERSIAPAN UTS · SESI 1–7
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#17231e] sm:text-5xl">
          Logic Quest: Sesi 1–7
        </h1>
        <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5c6b62]">
          Uji pemahamanmu sebelum UTS. Setiap ronde berisi {ROUND_SIZE} soal acak dari bank{" "}
          {SESSION_1_7_QUESTIONS.length} soal yang mencakup pengantar logika formal, proposisi dan
          logical connectives, truth table dan WFF, ekuivalensi dan validitas argumen, inference
          rules serta forward dan backward chaining, predicate logic, hingga Natural Deduction.
          Main beberapa ronde agar semua topik tercakup.
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Cakupan soal per sesi">
          {sessionTopics.map(({ session, label }) => (
            <li key={session}>
              <a
                href={`/computational-logic/session/${session}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d7e1d4] bg-white px-3 py-1 text-[12.5px] text-[#3f5147] hover:border-[#255a43] hover:text-[#255a43]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#619277]">S{session}</span>
                {label}
                <span className="font-mono text-[11px] text-[#8b9a90]">{countBySession(session)}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-8 w-[min(880px,calc(100%-32px))]">
        <QuestGame bank={SESSION_1_7_QUESTIONS} roundSize={ROUND_SIZE} />

        <nav className="mt-6 flex flex-wrap justify-between gap-3 text-sm font-semibold" aria-label="Navigasi latihan">
          <a href="/computational-logic/session/7" className="inline-flex items-center gap-1.5 text-[#255a43] hover:underline">
            <ArrowLeft size={15} /> Sesi 7: Natural Deduction
          </a>
          <a href="/computational-logic/session/8" className="inline-flex items-center gap-1.5 text-[#255a43] hover:underline">
            Sesi 8: UTS <ArrowRight size={15} />
          </a>
        </nav>
      </section>
    </main>
  );
}
