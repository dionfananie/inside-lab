import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb } from "lucide-react";

import CodeBlock from "../session-1/components/CodeBlock";
import SessionNavigation from "../session-1/components/SessionNavigation";
import KnowledgeCheck from "../../check/KnowledgeCheck";
import { sessionTenCheck } from "./check";
import "../session-1/session-1.css";
import {
  attributeForms,
  buildSteps,
  commonMistakes,
  dataInfoKnowledge,
  domainExamples,
  factVsRule,
  groupTasks,
  kbComponents,
  krCriteria,
  libraryDerivations,
  ontologyComponents,
  ontologyVsKb,
  qualityChecklist,
  quantifierExamples,
  relationForms,
  sessionTenObjectives,
  sessionTenSections,
  shopQueries,
  shopVocabulary,
  symbolicVsData,
} from "./data";

function SectionHeading({ number, title, id }: { number: string; title: string; id: string }) {
  return (
    <div className="session-one-heading">
      <span>{number}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function DataTable({ caption, headers, rows }: { caption: string; headers: string[]; rows: string[][] }) {
  return (
    <div className="session-one-table-wrap">
      <table className="session-one-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? <th scope="row" key={`${cell}-${cellIndex}`}>{cell}</th> : <td key={`${cell}-${cellIndex}`}>{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SessionTenView() {
  return (
    <main className="session-one-page">
      <header className="computational-header">
        <a className="computational-back-link" href="/computational-logic">
          <ArrowLeft size={15} /> Computational Logic
        </a>
        <span className="computational-session-progress">SESI 10 / 16</span>
      </header>

      <section className="session-one-hero" aria-labelledby="session-ten-title">
        <div className="computational-section-label">SESI 10 · KNOWLEDGE REPRESENTATION</div>
        <h1 id="session-ten-title">Representasi Pengetahuan Berbasis Logika</h1>
        <p>
          Mesin inferensi hanya sebaik pengetahuan yang diberikan kepadanya. Di
          sesi ini kita belajar mengubah pengetahuan sebuah domain nyata menjadi
          fakta, predikat, relasi, dan aturan, lalu menilai apakah representasi
          itu konsisten, lengkap, dan tidak ambigu.
        </p>
        <div className="session-one-hero-meta">
          <span><BookOpen size={14} /> 10 tujuan belajar</span>
          <span><Lightbulb size={14} /> 3 domain contoh</span>
          <span><CheckCircle2 size={14} /> 9 soal knowledge check</span>
        </div>
      </section>

      <div className="session-one-layout">
        <article className="session-one-main">
          <section className="session-one-section" aria-labelledby="tujuan">
            <SectionHeading number="01" title="Tujuan belajar" id="tujuan" />
            <ol className="session-one-objectives">
              {sessionTenObjectives.map((objective) => (
                <li key={objective}><ArrowRight size={16} />{objective}</li>
              ))}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="review">
            <SectionHeading number="02" title="Dari penalaran ke representasi" id="review" />
            <p>
              Di Sesi 9, komputer dapat membuktikan kesimpulan dengan resolution,
              asalkan fakta dan aturannya sudah tersedia. Pertanyaan yang belum
              dijawab: dari mana fakta dan aturan itu berasal, dan bagaimana cara
              menuliskannya dengan benar?
            </p>
            <div className="session-one-callout">
              <strong>Garbage in, garbage out</strong>
              <p>
                Mesin inferensi yang sempurna tetap menghasilkan kesimpulan salah
                jika pengetahuannya ditulis dengan salah. Kualitas representasi
                menentukan kualitas penalaran.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="knowledge-representation">
            <SectionHeading number="03" title="Pengantar knowledge representation" id="knowledge-representation" />
            <p>
              <strong>Knowledge representation (KR)</strong> adalah cara menuliskan
              pengetahuan tentang dunia dalam bentuk formal yang dapat disimpan,
              dibaca, dan diproses komputer untuk menarik kesimpulan.
            </p>
            <div className="session-one-card-grid session-one-card-grid-2">
              {krCriteria.map((item) => (
                <article key={item.title}>
                  <span>CIRI REPRESENTASI BAIK</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <h3>Mengapa AI membutuhkan representasi pengetahuan?</h3>
            <ul className="session-one-list">
              <li>Komputer tidak memahami kalimat seperti manusia; ia memproses simbol.</li>
              <li>Satu aturan umum (<code>∀x ...</code>) dapat berlaku untuk ribuan objek.</li>
              <li>Kesimpulan dapat dilacak kembali ke fakta dan aturan yang dipakai.</li>
              <li>Pengetahuan pakar dapat disimpan dan digunakan ulang.</li>
            </ul>
          </section>

          <section className="session-one-section" aria-labelledby="data-informasi">
            <SectionHeading number="04" title="Data, informasi, dan pengetahuan" id="data-informasi" />
            <DataTable
              caption="Perbedaan data, informasi, dan pengetahuan pada perpustakaan"
              headers={["Tingkat", "Contoh pada perpustakaan", "Ciri"]}
              rows={dataInfoKnowledge}
            />
            <div className="session-one-callout">
              <strong>Pegangan praktis</strong>
              <p>
                Dalam knowledge base, informasi biasanya menjadi fakta, sedangkan
                pengetahuan biasanya menjadi aturan.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="simbolik-vs-data">
            <SectionHeading number="05" title="Representasi simbolik vs berbasis data" id="simbolik-vs-data" />
            <DataTable
              caption="Perbandingan representasi simbolik dan berbasis data"
              headers={["Aspek", "Simbolik (berbasis logika)", "Berbasis data (machine learning)"]}
              rows={symbolicVsData}
            />
            <p>
              Kedua pendekatan tidak saling meniadakan. Perbandingan yang lebih
              mendalam, termasuk dengan LLM, dibahas di Sesi 13.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="knowledge-base">
            <SectionHeading number="06" title="Knowledge base" id="knowledge-base" />
            <p>
              <strong>Knowledge base (KB)</strong> adalah kumpulan pernyataan
              formal tentang sebuah domain. Mesin inferensi membaca KB untuk
              menjawab pertanyaan (query).
            </p>
            <CodeBlock>{`Knowledge Base  +  Mesin Inferensi  →  Jawaban / kesimpulan baru
(fakta, aturan)    (resolution,
                    forward/backward chaining)`}</CodeBlock>
            <div className="session-one-card-grid">
              {kbComponents.map((item) => (
                <article key={item.title}>
                  <span>KOMPONEN KB</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <h3>Fakta vs aturan</h3>
            <DataTable
              caption="Perbedaan fakta dan aturan"
              headers={["Aspek", "Fakta", "Aturan"]}
              rows={factVsRule}
            />
            <h3>Contoh knowledge base: perpustakaan</h3>
            <CodeBlock>{`Fakta:
Anggota(Sari)            Anggota(Dion)
BebasDenda(Sari)
Buku(B01)                Buku(B02)                Buku(B03)
Kategori(B01, Novel)     Kategori(B02, Referensi) Kategori(B03, Novel)
Tersedia(B01)            Tersedia(B02)
Meminjam(Dion, B03)

Aturan:
R1: ∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))
R2: ∀b (Kategori(b, Novel) → BisaDibawaPulang(b))
R3: ∀x ∀b (BolehMeminjam(x) ∧ Tersedia(b) ∧ BisaDibawaPulang(b)
           → DapatMeminjam(x, b))`}</CodeBlock>
            <DataTable
              caption="Kesimpulan yang dapat diturunkan dari KB perpustakaan"
              headers={["Kesimpulan", "Diturunkan dari"]}
              rows={libraryDerivations}
            />
            <p>
              <code>DapatMeminjam(Sari, B02)</code> tidak dapat diturunkan karena
              B02 buku referensi. <code>DapatMeminjam(Sari, B03)</code> juga tidak,
              karena B03 tidak tersedia. Dion tidak memiliki fakta{" "}
              <code>BebasDenda</code>, sehingga R1 tidak berlaku untuknya.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="fakta-relasi">
            <SectionHeading number="07" title="Representasi fakta dan relasi" id="fakta-relasi" />
            <h3>Objek sebagai konstanta</h3>
            <p>
              Setiap objek tertentu diberi satu nama unik: <code>Sari</code>,{" "}
              <code>B01</code>, <code>Logika</code>. Gunakan ID jika nama dapat
              kembar, misalnya dua eksemplar buku dengan judul sama.
            </p>
            <h3>Atribut dan kategori dengan predikat</h3>
            <DataTable
              caption="Bentuk predikat untuk atribut dan kategori"
              headers={["Jenis", "Bentuk", "Contoh"]}
              rows={attributeForms}
            />
            <h3>Relasi antarobjek</h3>
            <DataTable
              caption="Contoh relasi antarobjek"
              headers={["Jenis", "Contoh", "Arti"]}
              rows={relationForms}
            />
            <div className="session-one-callout">
              <strong>Konvensi penting</strong>
              <p>
                Urutan argumen harus konsisten. Jika ditetapkan{" "}
                <code>Meminjam(anggota, buku)</code>, jangan pernah menulis{" "}
                <code>Meminjam(B03, Dion)</code>. Unification di Sesi 9 akan
                mencocokkan argumen berdasarkan posisi.
              </p>
            </div>
            <h3>Variabel dan kuantor</h3>
            <DataTable
              caption="Contoh representasi dengan kuantor"
              headers={["Kalimat", "Representasi"]}
              rows={quantifierExamples}
            />
            <h3>Contoh representasi tiga domain</h3>
            <DataTable
              caption="Contoh representasi domain universitas, perpustakaan, dan e-commerce"
              headers={["Domain", "Fakta", "Relasi", "Contoh aturan"]}
              rows={domainExamples}
            />
            <p>
              Perbandingan angka seperti <code>≥</code> diperlakukan sebagai
              predikat bawaan yang disediakan sistem, seperti pada Prolog.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="aturan">
            <SectionHeading number="08" title="Representasi aturan" id="aturan" />
            <h3>Aturan IF–THEN sebagai implikasi</h3>
            <CodeBlock>{`IF kondisi THEN kesimpulan     ≡     kondisi → kesimpulan`}</CodeBlock>
            <p>
              Bagian kondisi disebut <strong>body/antecedent</strong>, bagian
              kesimpulan disebut <strong>head/consequent</strong>.
            </p>
            <h3>Aturan dengan beberapa kondisi</h3>
            <p>Semua kondisi harus terpenuhi: gunakan <code>∧</code>.</p>
            <CodeBlock>{`∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))`}</CodeBlock>
            <p>Salah satu kondisi cukup: pecah menjadi dua aturan.</p>
            <CodeBlock>{`∀x (Dosen(x)   → AksesRuangBaca(x))
∀x (Anggota(x) → AksesRuangBaca(x))`}</CodeBlock>
            <p>
              Ini setara dengan <code>∀x (Dosen(x) ∨ Anggota(x) → AksesRuangBaca(x))</code>,
              tetapi bentuk dua aturan lebih mudah diproses karena berupa Horn
              clause.
            </p>
            <h3>Aturan dengan kuantor dan beberapa objek</h3>
            <CodeBlock>{`∀x ∀b (Meminjam(x, b) ∧ Terlambat(x, b) → KenaDenda(x))`}</CodeBlock>
            <h3>Kombinasi fakta dan aturan</h3>
            <p>Hasil satu aturan dapat menjadi kondisi aturan lain.</p>
            <CodeBlock>{`Anggota(Sari), BebasDenda(Sari)      ──R1──▶  BolehMeminjam(Sari)
Kategori(B01, Novel)                 ──R2──▶  BisaDibawaPulang(B01)
BolehMeminjam(Sari), Tersedia(B01),
BisaDibawaPulang(B01)                ──R3──▶  DapatMeminjam(Sari, B01)`}</CodeBlock>
            <h3>Bentuk Prolog</h3>
            <CodeBlock>{`anggota(sari).
anggota(dion).
bebas_denda(sari).
kategori(b01, novel).
kategori(b02, referensi).
kategori(b03, novel).
tersedia(b01).
tersedia(b02).

boleh_meminjam(X) :- anggota(X), bebas_denda(X).
bisa_dibawa_pulang(B) :- kategori(B, novel).
dapat_meminjam(X, B) :- boleh_meminjam(X), tersedia(B), bisa_dibawa_pulang(B).

?- dapat_meminjam(sari, Buku).
Buku = b01.`}</CodeBlock>
            <p>Cara Prolog menjalankan program ini dibahas detail di Sesi 11.</p>
          </section>

          <section className="session-one-section" aria-labelledby="ontology">
            <SectionHeading number="09" title="Pengantar ontology" id="ontology" />
            <p>
              <strong>Ontology</strong> adalah spesifikasi formal tentang
              konsep-konsep dalam sebuah domain beserta hubungan di antaranya.
              Ontology menjawab: benda apa saja yang ada di domain ini, dan
              bagaimana mereka saling terkait?
            </p>
            <DataTable
              caption="Komponen ontology"
              headers={["Komponen", "Arti", "Contoh"]}
              rows={ontologyComponents}
            />
            <h3>Hierarki kelas</h3>
            <CodeBlock>{`KoleksiPerpustakaan
├── Buku
│   ├── Novel
│   └── BukuReferensi
└── Jurnal`}</CodeBlock>
            <p>Relasi subclass-of (is-a) ditulis sebagai implikasi universal:</p>
            <CodeBlock>{`∀x (Novel(x)         → Buku(x))
∀x (BukuReferensi(x) → Buku(x))
∀x (Buku(x)          → KoleksiPerpustakaan(x))
∀x (Jurnal(x)        → KoleksiPerpustakaan(x))`}</CodeBlock>
            <p>
              Dari fakta <code>Novel(B01)</code>, mesin inferensi menurunkan{" "}
              <code>Buku(B01)</code> lalu <code>KoleksiPerpustakaan(B01)</code>.
              Ini disebut <strong>inheritance</strong>: sifat kelas induk berlaku
              untuk kelas turunannya.
            </p>
            <div className="session-one-card-grid session-one-card-grid-2">
              <article>
                <span>INSTANCE-OF</span>
                <h4>Novel(B01)</h4>
                <p>B01 adalah satu objek yang termasuk kelas Novel.</p>
              </article>
              <article>
                <span>SUBCLASS-OF</span>
                <h4>∀x (Novel(x) → Buku(x))</h4>
                <p>Setiap anggota kelas Novel juga anggota kelas Buku.</p>
              </article>
            </div>
            <h3>Ontology vs knowledge base</h3>
            <DataTable
              caption="Perbedaan ontology dan knowledge base"
              headers={["Aspek", "Ontology", "Knowledge base"]}
              rows={ontologyVsKb}
            />
            <p>
              Dalam praktik, KB sering dibangun di atas ontology. Standar seperti
              RDF dan OWL dipakai untuk menuliskan ontology di web, misalnya pada
              schema.org dan Wikidata.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="kualitas">
            <SectionHeading number="10" title="Kualitas representasi pengetahuan" id="kualitas" />
            <h3>Konsistensi</h3>
            <p>
              KB disebut inkonsisten jika dapat menurunkan sebuah pernyataan
              sekaligus negasinya. Misalnya petugas lupa memperbarui status buku:
            </p>
            <CodeBlock>{`Fakta:  Tersedia(B03),  Meminjam(Dion, B03)
Aturan: ∀x ∀b (Meminjam(x, b) → ¬Tersedia(b))
→ ¬Tersedia(B03)  dan  Tersedia(B03)`}</CodeBlock>
            <div className="session-one-callout">
              <strong>Kenapa berbahaya?</strong>
              <p>
                Dari KB yang inkonsisten, apa pun dapat dibuktikan. Dengan
                resolution, klausa kosong dapat muncul bahkan tanpa negasi tujuan,
                sehingga setiap query tampak terbukti.
              </p>
            </div>
            <h3>Kelengkapan</h3>
            <p>
              Rina adalah anggota baru tanpa denda, tetapi fakta{" "}
              <code>BebasDenda(Rina)</code> belum dimasukkan. Sistem tidak dapat
              menyimpulkan <code>BolehMeminjam(Rina)</code>. Sistem logika hanya
              mengetahui apa yang ditulis. Cara sistem memperlakukan fakta yang
              tidak tertulis (closed-world vs open-world assumption) dibahas di
              Sesi 11.
            </p>
            <h3>Ambiguitas</h3>
            <p>
              Aturan <em>"Anggota aktif boleh meminjam buku baru"</em> memuat dua
              istilah kabur: apa arti aktif, dan apa arti baru? Definisikan setiap
              istilah dengan aturan eksplisit.
            </p>
            <CodeBlock>{`∀x (Anggota(x) ∧ BayarIuran(x, 2026) → AnggotaAktif(x))
∀b ∀t (TahunTerbit(b, t) ∧ t ≥ 2025 → BukuBaru(b))`}</CodeBlock>
            <h3>Konflik antaraturan</h3>
            <CodeBlock>{`Ra: ∀x (Anggota(x)    → BolehMeminjam(x))
Rb: ∀x (PunyaDenda(x) → ¬BolehMeminjam(x))
Fakta: Anggota(Dion), PunyaDenda(Dion)
→ BolehMeminjam(Dion)  dan  ¬BolehMeminjam(Dion)`}</CodeBlock>
            <p>
              Perbaikan: ubah kondisi aturan agar tidak tumpang tindih (misalnya Ra
              menambahkan syarat <code>BebasDenda(x)</code>), atau tetapkan
              prioritas aturan. Prioritas aturan dibahas di Sesi 12.
            </p>
            <h3>Checklist kualitas</h3>
            <DataTable
              caption="Checklist kualitas knowledge base"
              headers={["Aspek", "Pertanyaan pemeriksaan"]}
              rows={qualityChecklist}
            />
          </section>

          <section className="session-one-section" aria-labelledby="langkah">
            <SectionHeading number="11" title="Langkah membangun knowledge base" id="langkah" />
            <ol className="session-one-list session-one-list-numbered">
              {buildSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="aktivitas">
            <SectionHeading number="12" title="Aktivitas: Build Your Own Knowledge Base" id="aktivitas" />
            <p>
              Setiap kelompok memilih satu domain: perpustakaan, universitas, atau
              toko online, lalu mengubah deskripsi kasus menjadi fakta, predikat,
              dan aturan. Berikut contoh pengerjaan untuk toko online.
            </p>
            <h3>Deskripsi kasus</h3>
            <ol className="session-one-list session-one-list-numbered">
              <li>Andi dan Budi adalah pelanggan. Andi adalah member premium.</li>
              <li>Pesanan O01 milik Andi dengan total Rp250.000. Pesanan O02 milik Budi dengan total Rp120.000.</li>
              <li>Pesanan dengan total minimal Rp200.000 mendapat gratis ongkir.</li>
              <li>Pesanan milik member premium juga mendapat gratis ongkir.</li>
              <li>Pesanan yang mendapat gratis ongkir dikirim dengan prioritas.</li>
            </ol>
            <h3>Kosakata</h3>
            <DataTable
              caption="Kosakata knowledge base toko online"
              headers={["Predikat", "Arti"]}
              rows={shopVocabulary}
            />
            <h3>Fakta dan aturan</h3>
            <CodeBlock>{`Fakta:
Pelanggan(Andi)   Pelanggan(Budi)   Premium(Andi)
Milik(O01, Andi)  Total(O01, 250000)
Milik(O02, Budi)  Total(O02, 120000)

Aturan:
R1: ∀o ∀t (Total(o, t) ∧ t ≥ 200000 → GratisOngkir(o))
R2: ∀o ∀x (Milik(o, x) ∧ Premium(x) → GratisOngkir(o))
R3: ∀o (GratisOngkir(o) → KirimPrioritas(o))`}</CodeBlock>
            <p>
              Kalimat 3 dan 4 adalah dua kondisi alternatif, sehingga ditulis
              sebagai dua aturan terpisah (R1 dan R2). R3 adalah aturan berantai.
            </p>
            <h3>Hasil inferensi</h3>
            <DataTable
              caption="Hasil query knowledge base toko online"
              headers={["Query", "Jawaban", "Alasan"]}
              rows={shopQueries}
            />
            <h3>Tugas kelompok</h3>
            <ol className="session-one-list session-one-list-numbered">
              {groupTasks.map((task) => <li key={task}>{task}</li>)}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="kesalahan">
            <SectionHeading number="13" title="Kesalahan yang perlu dihindari" id="kesalahan" />
            <div className="session-one-card-grid session-one-card-grid-2">
              {commonMistakes.map((item, index) => (
                <article key={item.title}>
                  <span>CATATAN {index + 1}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="kesimpulan">
            <SectionHeading number="14" title="Kesimpulan sesi 10" id="kesimpulan" />
            <p>
              Knowledge representation menuliskan pengetahuan dalam bentuk formal.
              Knowledge base berisi fakta tentang objek tertentu dan aturan umum
              yang menurunkan fakta baru. Ontology menyediakan kosakata dan
              hierarki kelas, sedangkan pemeriksaan kualitas memastikan KB
              konsisten, lengkap, tidak ambigu, dan bebas konflik.
            </p>
            <div className="session-one-callout">
              <strong>Pesan utama</strong>
              <p>
                Mesin inferensi hanya sebaik pengetahuan yang diberikan kepadanya.
                Di sesi berikutnya, knowledge base ini kita jalankan sebagai
                program Prolog.
              </p>
            </div>
          </section>

          <section className="session-one-section session-one-knowledge" aria-labelledby="knowledge-check">
            <SectionHeading number="15" title="Knowledge check" id="knowledge-check" />
            <p>
              Uji pemahamanmu langsung di halaman ini. Kerjakan 8 soal pilihan
              ganda — setiap jawaban langsung dicek benar atau salah — lalu
              lengkapi 1 soal esai sebelum submit.
            </p>
            <KnowledgeCheck check={sessionTenCheck} sessionId={10} />
          </section>
        </article>

        <aside className="session-one-toc" aria-label="Daftar isi sesi">
          <SessionNavigation sections={sessionTenSections} storageKey="inside-lab:computational-logic:session-10:read-sections:v1" />
          <div className="session-one-toc-note">
            <strong>Setelah sesi ini</strong>
            <p>
              Lanjut ke automated reasoning dan logic programming: menjalankan
              knowledge base sebagai program Prolog.
            </p>
            <a href="/computational-logic">Kembali ke Computational Logic <ArrowRight size={14} /></a>
          </div>
        </aside>
      </div>

      <nav className="computational-session-navigation" aria-label="Navigasi sesi">
        <a href="/computational-logic/session/9"><ArrowLeft size={15} /> Sesi sebelumnya</a>
        <a href="/computational-logic">Selesai <ArrowRight size={15} /></a>
      </nav>
    </main>
  );
}
