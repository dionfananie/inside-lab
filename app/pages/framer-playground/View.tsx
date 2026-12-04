import { ArrowLeft, Award } from "lucide-react";

import QuestGame from "../computational-logic/components/QuestGame";
import FormulaDragBoard from "./FormulaDragBoard";
import NaturalDeductionFrames from "./NaturalDeductionFrames";
import { ALL_RULES_PROOF, MODUS_TOLLENS_PROOF } from "./nd-frames-data";
import { QUESTIONS } from "./questions";
import SpotTheBug from "./SpotTheBug";
import { BUG_ROUNDS } from "./spot-the-bug-data";
import StepTransform from "./StepTransform";
import { TRANSFORM_PUZZLES } from "./transform-data";

export default function FramerPlaygroundPage() {
  return (
    <main className="min-h-screen bg-[#fbfaf4] pb-16">
      <header className="mx-auto flex w-[min(880px,calc(100%-32px))] items-center justify-between border-b border-[#dfe5dc] py-5">
        <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#255a43] hover:underline">
          <ArrowLeft size={15} /> insideLab
        </a>
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#8b9a90]">FRAMER PLAYGROUND · EKSPERIMEN</span>
      </header>

      <section className="mx-auto w-[min(880px,calc(100%-32px))] pt-10">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">GAMIFICATION · LATIHAN SOAL</div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#17231e] sm:text-5xl">Logic Quest</h1>
        <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5c6b62]">
          Halaman percobaan untuk menguji mekanik game dengan Framer Motion: XP dan level, combo,
          nyawa, timer, konfeti, dan soal menyusun urutan. Soal diambil dari materi Computational
          Logic sesi 2–9.
        </p>
      </section>

      <section className="mx-auto mt-8 w-[min(880px,calc(100%-32px))]">
        <QuestGame bank={QUESTIONS} roundSize={QUESTIONS.length} />

        <details className="mt-6 rounded-lg border border-[#d7e1d4] bg-white px-4 py-3 text-sm text-[#526357]">
          <summary className="cursor-pointer font-semibold text-[#234634]">
            <Award size={14} className="mr-1.5 inline" /> Catatan eksperimen: teknik Framer Motion yang dipakai
          </summary>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li><code>AnimatePresence</code> + kartu di satu sel grid: transisi geser antar soal.</li>
            <li><code>pathLength</code> pada SVG circle: cincin timer yang berubah warna.</li>
            <li>Keyframes <code>x</code>: getaran kartu saat jawaban salah.</li>
            <li>Spring pada lebar bar: XP bar dan naik level.</li>
            <li>Partikel <code>motion.span</code> dengan arah acak: konfeti dan teks “+XP” yang melayang.</li>
            <li><code>Reorder.Group</code>/<code>Reorder.Item</code>: soal menyusun urutan bukti.</li>
            <li><code>repeat: Infinity</code>: ikon combo yang berdenyut.</li>
            <li><code>MotionConfig reducedMotion=&quot;user&quot;</code>: menghormati pengaturan kurangi animasi.</li>
          </ul>
        </details>
      </section>

      <section className="mx-auto mt-14 w-[min(880px,calc(100%-32px))]">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">EKSPERIMEN 2 · NATURAL DEDUCTION</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#17231e]">Kotak Asumsi Fitch</h2>
        <p className="mt-2 mb-6 max-w-2xl text-[15px] leading-relaxed text-[#5c6b62]">
          Satu soal yang penurunannya memakai kesembilan aturan natural deduction. Setiap asumsi sementara
          digambar sebagai kotak: hijau saat terbuka, abu-abu setelah ditutup.
        </p>
        <NaturalDeductionFrames proof={ALL_RULES_PROOF} />
      </section>

      <section className="mx-auto mt-14 w-[min(880px,calc(100%-32px))]">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">EKSPERIMEN 3 · NATURAL DEDUCTION</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#17231e]">Kotak Asumsi: Versi Singkat</h2>
        <p className="mt-2 mb-6 max-w-2xl text-[15px] leading-relaxed text-[#5c6b62]">
          Soal enam baris dengan satu kotak asumsi, cocok sebagai pemanasan sebelum soal panjang di atas.
          Hanya tiga aturan yang dipakai; aturan lain tampil redup.
        </p>
        <NaturalDeductionFrames proof={MODUS_TOLLENS_PROOF} />
      </section>

      <section className="mx-auto mt-14 w-[min(880px,calc(100%-32px))]">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">EKSPERIMEN 4 · DRAG BEBAS</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#17231e]">Papan Formula</h2>
        <p className="mt-2 mb-6 max-w-2xl text-[15px] leading-relaxed text-[#5c6b62]">
          Kotak-kotak formula computational logic yang bisa diseret ke mana saja di dalam papan.
          Lempar kotaknya untuk melihat momentum, dorong ke tepi untuk melihat pantulan, dan kotak
          yang dipegang selalu naik ke paling atas.
        </p>
        <FormulaDragBoard />
      </section>

      <section className="mx-auto mt-14 w-[min(880px,calc(100%-32px))]">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">EKSPERIMEN 5 · CARI KESALAHAN</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#17231e]">Spot the Bug</h2>
        <p className="mt-2 mb-6 max-w-2xl text-[15px] leading-relaxed text-[#5c6b62]">
          Setiap ronde menampilkan penurunan dengan tepat satu langkah salah, diambil dari kesalahan umum
          Sesi 3–9. Klik langkah salah pertama; perbaikannya muncul seperti diff pada code review.
        </p>
        <SpotTheBug rounds={BUG_ROUNDS} />
      </section>

      <section className="mx-auto mt-14 w-[min(880px,calc(100%-32px))]">
        <div className="font-mono text-[11px] font-semibold tracking-wider text-[#619277]">EKSPERIMEN 6 · TRANSFORMASI</div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#17231e]">Langkah demi Langkah ke CNF</h2>
        <p className="mt-2 mb-6 max-w-2xl text-[15px] leading-relaxed text-[#5c6b62]">
          Pilih hukum ekuivalensi yang tepat di setiap langkah. Simbol yang tetap bergeser ke posisi barunya,
          simbol baru muncul hijau, dan salah pilih menyorot bagian formula yang seharusnya berubah.
        </p>
        <StepTransform puzzles={TRANSFORM_PUZZLES} />
      </section>
    </main>
  );
}
