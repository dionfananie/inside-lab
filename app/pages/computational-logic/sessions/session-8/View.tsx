import { ArrowLeft, ArrowRight, HandHeart, Sparkles } from "lucide-react";

import "../session-1/session-1.css";
import { motivationQuotes } from "./data";

function SectionHeading({ number, title, id }: { number: string; title: string; id: string }) {
  return (
    <div className="session-one-heading">
      <span>{number}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

export default function SessionEightView() {
  return (
    <main className="session-one-page">
      <header className="computational-header">
        <a className="computational-back-link" href="/computational-logic">
          <ArrowLeft size={15} /> Computational Logic
        </a>
        <span className="computational-session-progress">SESI 08 / 16</span>
      </header>

      <section className="session-one-hero" aria-labelledby="session-eight-title">
        <div className="computational-section-label">SESI 08 · UJIAN TENGAH SEMESTER</div>
        <h1 id="session-eight-title">UTS Time!</h1>
        <p>
          Hari ini saatnya menunjukkan apa yang sudah kamu pelajari dari Sesi 1
          sampai Sesi 7. Tarik napas, tenangkan pikiran, dan kerjakan dengan
          sebaik-baiknya.
        </p>
        <div className="session-one-hero-meta">
          <span><HandHeart size={14} /> Berdoa sebelum mulai</span>
          <span><Sparkles size={14} /> Kerjakan dengan jujur</span>
        </div>
      </section>

      <div className="session-one-layout" style={{ gridTemplateColumns: "minmax(0, 1fr)", maxWidth: 860 }}>
        <article className="session-one-main">
          <section className="session-one-section" aria-labelledby="berdoa">
            <SectionHeading number="01" title="Berdoa sebelum mengerjakan" id="berdoa" />
            <div className="session-one-callout">
              <strong>Sejenak sebelum membuka soal</strong>
              <p>
                Mari berdoa sesuai agama dan kepercayaan masing-masing. Semoga
                diberi ketenangan, kemudahan dalam berpikir, dan kejujuran dalam
                mengerjakan.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="kutipan">
            <SectionHeading number="02" title="Kutipan semangat" id="kutipan" />
            <div className="session-one-card-grid session-one-card-grid-2">
              {motivationQuotes.map((quote) => (
                <article key={quote.label}>
                  <span>{quote.label}</span>
                  <p>{quote.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="semoga-sukses">
            <SectionHeading number="03" title="Semoga sukses!" id="semoga-sukses" />
            <div className="session-one-callout">
              <strong>Premis: kamu sudah berusaha.</strong>
              <p>Kesimpulan: kamu siap. Selamat mengerjakan UTS!</p>
            </div>
          </section>
        </article>
      </div>

      <nav className="computational-session-navigation" aria-label="Navigasi sesi">
        <a href="/computational-logic/session/7"><ArrowLeft size={15} /> Sesi sebelumnya</a>
        <a href="/computational-logic/session/9">Sesi berikutnya <ArrowRight size={15} /></a>
      </nav>
    </main>
  );
}
