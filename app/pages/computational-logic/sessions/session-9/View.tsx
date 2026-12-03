import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb } from "lucide-react";

import CodeBlock from "../session-1/components/CodeBlock";
import SessionNavigation from "../session-1/components/SessionNavigation";
import KnowledgeCheck from "../../check/KnowledgeCheck";
import ResolutionStepper from "./components/ResolutionStepper";
import { sessionNineCheck } from "./check";
import "../session-1/session-1.css";
import {
  applicationCards,
  borrowingClauses,
  borrowingRefutation,
  cnfExampleOne,
  cnfExampleTwo,
  cnfSteps,
  commonMistakes,
  hornComparison,
  literalExamples,
  manualVsAutomatic,
  mguChallenges,
  predicateClauseSteps,
  predicateKb,
  predicateRefutation,
  puzzleClauses,
  puzzleRefutation,
  refutationSteps,
  resolutionExamples,
  sessionNineObjectives,
  sessionNineSections,
  termTypes,
  unificationAlgorithm,
  unificationExamples,
  unificationFailures,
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

export default function SessionNineView() {
  return (
    <main className="session-one-page">
      <header className="computational-header">
        <a className="computational-back-link" href="/computational-logic">
          <ArrowLeft size={15} /> Computational Logic
        </a>
        <span className="computational-session-progress">SESI 09 / 16</span>
      </header>

      <section className="session-one-hero" aria-labelledby="session-nine-title">
        <div className="computational-section-label">SESI 09 · RESOLUTION & UNIFICATION</div>
        <h1 id="session-nine-title">Resolution & Unification</h1>
        <p>
          Setelah menyusun bukti secara manual dengan Natural Deduction, kini kita
          melihat bagaimana komputer membuktikan kesimpulan sendiri: ubah
          pengetahuan menjadi klausa, cocokkan pola dengan unification, lalu cari
          kontradiksi dengan satu aturan tunggal bernama resolution.
        </p>
        <div className="session-one-hero-meta">
          <span><BookOpen size={14} /> 10 tujuan belajar</span>
          <span><Lightbulb size={14} /> 1 aturan inferensi + unification</span>
          <span><CheckCircle2 size={14} /> 9 soal knowledge check</span>
        </div>
      </section>

      <div className="session-one-layout">
        <article className="session-one-main">
          <section className="session-one-section" aria-labelledby="tujuan">
            <SectionHeading number="01" title="Tujuan belajar" id="tujuan" />
            <ol className="session-one-objectives">
              {sessionNineObjectives.map((objective) => (
                <li key={objective}><ArrowRight size={16} />{objective}</li>
              ))}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="theorem-proving">
            <SectionHeading number="02" title="Pengantar automated theorem proving" id="theorem-proving" />
            <p>
              <strong>Automated theorem proving</strong> adalah bidang yang membuat
              komputer membuktikan bahwa sebuah kesimpulan mengikuti dari premis
              secara otomatis. Di Sesi 7, kita yang memilih aturan Natural
              Deduction pada setiap langkah. Komputer membutuhkan prosedur yang
              lebih seragam: satu bentuk input dan satu aturan yang dapat diulang
              terus-menerus.
            </p>
            <DataTable
              caption="Perbandingan pembuktian manual dan otomatis"
              headers={["Aspek", "Manual (Natural Deduction)", "Otomatis (Resolution)"]}
              rows={manualVsAutomatic}
            />
            <div className="session-one-callout">
              <strong>Peran logika</strong>
              <p>
                Logika memberi jaminan bahwa hasil mesin dapat dipercaya. Resolution
                bersifat <em>sound</em>: setiap kontradiksi yang ditemukan memang
                menunjukkan konsekuensi logis. Resolution juga
                <em> refutation-complete</em>: jika kesimpulan benar-benar mengikuti
                premis, kontradiksinya pasti dapat ditemukan.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="literal-klausa">
            <SectionHeading number="03" title="Literal, klausa, dan CNF" id="literal-klausa" />
            <p>
              Resolution hanya bekerja pada formula dalam bentuk klausa. Karena itu
              kita perlu istilah yang sama dulu.
            </p>
            <DataTable
              caption="Contoh literal, klausa, dan CNF"
              headers={["Contoh", "Istilah", "Penjelasan"]}
              rows={literalExamples}
            />
            <p>
              Sebuah klausa sering ditulis sebagai himpunan literal. Klausa{" "}
              <code>P ∨ ¬Q ∨ R</code> dapat ditulis <code>{"{P, ¬Q, R}"}</code>.
              Karena berbentuk himpunan, literal ganda otomatis menyatu:{" "}
              <code>P ∨ P ∨ Q</code> sama dengan <code>{"{P, Q}"}</code>.
            </p>
            <div className="session-one-callout">
              <strong>Kenapa klausa kosong selalu false?</strong>
              <p>
                Sebuah klausa bernilai true jika minimal satu literalnya true.
                Klausa kosong tidak punya literal sama sekali, jadi tidak pernah
                bisa true. Munculnya □ berarti himpunan klausa tidak mungkin
                dipenuhi bersama-sama.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="transformasi-cnf">
            <SectionHeading number="04" title="Transformasi formula ke bentuk klausa" id="transformasi-cnf" />
            <p>
              Gunakan hukum ekuivalensi dari Sesi 3–5 secara berurutan. Setiap
              langkah tidak mengubah makna formula.
            </p>
            <DataTable
              caption="Langkah konversi ke CNF"
              headers={["Langkah", "Aksi", "Hukum yang dipakai"]}
              rows={cnfSteps}
            />
            <h3>Contoh 1: P → (Q ∧ R)</h3>
            <DataTable
              caption="Konversi P implies Q and R ke CNF"
              headers={["Langkah", "Formula", "Alasan"]}
              rows={cnfExampleOne}
            />
            <h3>Contoh 2: ¬(P ∧ Q) → R</h3>
            <DataTable
              caption="Konversi not P and Q implies R ke CNF"
              headers={["Langkah", "Formula", "Alasan"]}
              rows={cnfExampleTwo}
            />
            <h3>Catatan untuk predicate logic</h3>
            <p>
              Pada logika predikat ada dua langkah tambahan. Kuantor eksistensial
              dihapus dengan <strong>skolemisasi</strong> (diganti konstanta atau
              fungsi baru), lalu kuantor universal dihapus karena semua variabel
              pada klausa dianggap berlaku untuk semua objek.
            </p>
            <DataTable
              caption="Konversi formula predikat ke bentuk klausa"
              headers={["Langkah", "Formula", "Alasan"]}
              rows={predicateClauseSteps}
            />
          </section>

          <section className="session-one-section" aria-labelledby="prinsip-resolution">
            <SectionHeading number="05" title="Prinsip resolution" id="prinsip-resolution" />
            <p>
              Dua literal disebut <strong>complementary</strong> jika satu adalah
              negasi dari yang lain, misalnya <code>Q</code> dan <code>¬Q</code>.
              Resolution mengambil dua klausa yang memiliki pasangan seperti itu,
              menghapus pasangan tersebut, lalu menggabungkan sisanya menjadi{" "}
              <strong>resolvent</strong>.
            </p>
            <CodeBlock>{`A ∨ P        ¬P ∨ B
-------------------  Resolution
       A ∨ B`}</CodeBlock>
            <p>
              Intuisinya: P bisa true atau false. Jika P true, klausa kedua memaksa
              B true. Jika P false, klausa pertama memaksa A true. Dalam dua
              kemungkinan itu, <code>A ∨ B</code> pasti true.
            </p>
            <DataTable
              caption="Contoh resolvent"
              headers={["Klausa 1", "Klausa 2", "Complementary", "Resolvent"]}
              rows={resolutionExamples}
            />
            <div className="session-one-callout">
              <strong>Satu aturan, banyak wajah</strong>
              <p>
                Modus Ponens dan Modus Tollens dari Sesi 4–5 ternyata kasus khusus
                resolution. Karena itu komputer cukup memprogram satu aturan untuk
                menggantikan banyak aturan inferensi.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="refutation">
            <SectionHeading number="06" title="Pembuktian dengan refutation" id="refutation" />
            <p>
              Resolution biasanya dipakai dengan strategi <strong>refutation</strong>
              (pembuktian melalui kontradiksi). Dasarnya adalah hubungan berikut:
            </p>
            <CodeBlock>{`KB ⊨ α   jika dan hanya jika   KB ∧ ¬α tidak dapat dipenuhi (unsatisfiable)`}</CodeBlock>
            <p>
              Artinya, jika kita berpura-pura tujuan α salah lalu ternyata muncul
              kontradiksi, maka α pasti benar setiap kali KB benar.
            </p>
            <ol className="session-one-list session-one-list-numbered">
              {refutationSteps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="contoh-resolution">
            <SectionHeading number="07" title="Contoh: sistem peminjaman buku" id="contoh-resolution" />
            <p>
              Kita pakai ulang kasus Sesi 7. Di sana T dibuktikan dengan Natural
              Deduction; sekarang kita buktikan dengan resolution.
            </p>
            <CodeBlock>{`P = Pengguna terdaftar        S = Buku tersedia
Q = Tidak memiliki denda      T = Peminjaman dapat dilakukan
R = Memenuhi syarat meminjam

Premis: (P ∧ Q) → R,  (R ∧ S) → T
Fakta:  P, Q, S
Tujuan: T`}</CodeBlock>
            <h3>Langkah 1–3: ubah ke klausa dan tambahkan negasi tujuan</h3>
            <p>
              <code>(P ∧ Q) → R</code> menjadi <code>¬(P ∧ Q) ∨ R</code>, lalu
              dengan De Morgan menjadi <code>¬P ∨ ¬Q ∨ R</code>.
            </p>
            <DataTable
              caption="Himpunan klausa awal kasus peminjaman buku"
              headers={["Klausa", "Isi", "Asal"]}
              rows={borrowingClauses}
            />
            <h3>Langkah 4–5: resolve sampai klausa kosong</h3>
            <DataTable
              caption="Resolution refutation kasus peminjaman buku"
              headers={["Klausa", "Resolvent", "Cara memperoleh"]}
              rows={borrowingRefutation}
            />
            <h3>Animasi langkah demi langkah</h3>
            <p>
              Tekan <strong>Putar</strong> atau pakai tombol Lanjut untuk melihat
              setiap pasangan complementary dihapus sampai klausa kosong muncul.
              Saat salah satu tombol animasi difokus, panah kiri/kanan juga
              bisa dipakai untuk berpindah langkah.
            </p>
            <ResolutionStepper />
            <p>
              Klausa kosong muncul, jadi asumsi ¬T bertentangan dengan knowledge
              base. Kesimpulan: <code>T</code> terbukti. Perhatikan bahwa prosesnya
              bergerak mundur dari tujuan (T → R dan S → P dan Q), mirip backward
              chaining.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="term-substitusi">
            <SectionHeading number="08" title="Term, konstanta, variabel, dan substitusi" id="term-substitusi" />
            <p>
              Pada logika proposisional, literal complementary mudah dikenali
              karena bentuknya sama persis. Pada logika predikat tidak semudah itu.
              Bandingkan <code>¬Mahasiswa(x)</code> dan <code>Mahasiswa(Dion)</code>:
              keduanya baru complementary setelah x diganti Dion.
            </p>
            <DataTable
              caption="Jenis term pada logika predikat"
              headers={["Jenis", "Contoh", "Fungsi"]}
              rows={termTypes}
            />
            <p>
              <strong>Substitusi</strong> adalah daftar penggantian variabel dengan
              term, ditulis <code>{"{variabel/term}"}</code>. Menerapkan substitusi{" "}
              <code>{"{x/Dion}"}</code> pada <code>Mahasiswa(x) → WajibUjian(x)</code>{" "}
              menghasilkan <code>Mahasiswa(Dion) → WajibUjian(Dion)</code>. Ini sama
              dengan ∀E yang kamu pakai di Sesi 7.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="unification">
            <SectionHeading number="09" title="Unification dan Most General Unifier" id="unification" />
            <p>
              <strong>Unification</strong> adalah proses mencari substitusi yang
              membuat dua ekspresi menjadi identik. Substitusi itu disebut{" "}
              <strong>unifier</strong>.
            </p>
            <DataTable
              caption="Contoh unification"
              headers={["Ekspresi 1", "Ekspresi 2", "Unifier (MGU)", "Hasil"]}
              rows={unificationExamples}
            />
            <h3>Most General Unifier (MGU)</h3>
            <p>
              Dua ekspresi bisa punya lebih dari satu unifier. Untuk{" "}
              <code>Mengambil(x, y)</code> dan <code>Mengambil(Sari, z)</code>:
            </p>
            <div className="session-one-card-grid session-one-card-grid-2">
              <article>
                <span>MGU</span>
                <h4>{"{x/Sari, y/z}"}</h4>
                <p>
                  Hanya mengikat yang benar-benar perlu. Hasilnya{" "}
                  <code>Mengambil(Sari, z)</code> masih berlaku untuk mata kuliah
                  apa pun.
                </p>
              </article>
              <article>
                <span>UNIFIER LAIN</span>
                <h4>{"{x/Sari, y/Logika, z/Logika}"}</h4>
                <p>
                  Juga membuat keduanya sama, tetapi terlalu spesifik: informasi
                  tentang mata kuliah lain hilang tanpa alasan.
                </p>
              </article>
            </div>
            <p>
              MGU adalah unifier paling umum: setiap unifier lain dapat diperoleh
              dari MGU dengan substitusi tambahan. Mesin inferensi selalu memakai
              MGU agar tidak kehilangan kesimpulan.
            </p>
            <h3>Algoritma unification sederhana</h3>
            <ol className="session-one-list session-one-list-numbered">
              {unificationAlgorithm.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </section>

          <section className="session-one-section" aria-labelledby="gagal-unify">
            <SectionHeading number="10" title="Ketika dua ekspresi tidak dapat di-unify" id="gagal-unify" />
            <p>
              Pasangan di bawah ini dibandingkan apa adanya, tanpa mengganti nama
              variabel.
            </p>
            <DataTable
              caption="Contoh unification yang gagal"
              headers={["Ekspresi 1", "Ekspresi 2", "Alasan gagal"]}
              rows={unificationFailures}
            />
            <div className="session-one-callout">
              <strong>Standardizing apart</strong>
              <p>
                Variabel hanya berlaku di dalam klausanya sendiri. Sebelum dua
                klausa di-resolve, ganti nama variabel salah satunya (misalnya x
                menjadi x₂) agar tidak bentrok. Langkah ini sering menyelamatkan
                unification yang tampaknya gagal.
              </p>
            </div>
          </section>

          <section className="session-one-section" aria-labelledby="resolution-predikat">
            <SectionHeading number="11" title="Resolution pada logika predikat" id="resolution-predikat" />
            <p>
              Resolution pada logika predikat sama dengan versi proposisional,
              ditambah satu langkah: dua literal complementary cukup dapat di-unify,
              dan MGU-nya diterapkan ke seluruh resolvent.
            </p>
            <CodeBlock>{`A ∨ P(t₁)        ¬P(t₂) ∨ B        θ = MGU(P(t₁), P(t₂))
---------------------------------------------------------
                    (A ∨ B)θ`}</CodeBlock>
            <h3>Contoh: relasi keluarga</h3>
            <p>
              Aturan: jika x orang tua y dan y orang tua z, maka x adalah eyang z.
              Fakta: Budi orang tua Andi, Andi orang tua Citra. Buktikan{" "}
              <code>Eyang(Budi, Citra)</code>.
            </p>
            <DataTable
              caption="Knowledge base relasi keluarga dalam bentuk klausa"
              headers={["Klausa", "Isi", "Asal"]}
              rows={predicateKb}
            />
            <DataTable
              caption="Resolution refutation relasi keluarga"
              headers={["Klausa", "Resolvent", "Cara memperoleh"]}
              rows={predicateRefutation}
            />
            <p>
              Perhatikan langkah C5: MGU <code>{"{x/Budi, z/Citra}"}</code> diterapkan
              ke sisa literal C1, sehingga y tetap menjadi variabel yang kemudian
              diisi Andi oleh fakta C2.
            </p>
          </section>

          <section className="session-one-section" aria-labelledby="penerapan">
            <SectionHeading number="12" title="Penerapan resolution dan unification dalam AI" id="penerapan" />
            <p>
              Contoh relasi keluarga tadi dapat ditulis langsung sebagai program
              Prolog. Ketika query dijalankan, Prolog melakukan langkah yang sama
              dengan tabel di atas.
            </p>
            <CodeBlock>{`orangtua(budi, andi).
orangtua(andi, citra).
eyang(X, Z) :- orangtua(X, Y), orangtua(Y, Z).

?- eyang(budi, citra).
true.

?- eyang(budi, Siapa).
Siapa = citra.`}</CodeBlock>
            <p>
              Prolog hanya menerima <strong>Horn clause</strong>, yaitu klausa
              dengan paling banyak satu literal positif. Batasan ini membuat
              pencarian jauh lebih efisien.
            </p>
            <DataTable
              caption="Hubungan klausa, Horn clause, dan Prolog"
              headers={["Klausa", "Horn clause?", "Bentuk Prolog"]}
              rows={hornComparison}
            />
            <div className="session-one-card-grid session-one-card-grid-2">
              {applicationCards.map((item) => (
                <article key={item.title}>
                  <span>PENERAPAN</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <div className="session-one-callout">
              <strong>Batasan yang perlu diketahui</strong>
              <p>
                Untuk logika proposisional, resolution selalu berhenti, tetapi
                jumlah klausa bisa meledak secara eksponensial. Untuk logika
                predikat, jika kesimpulan memang mengikuti, □ pasti ditemukan; jika
                tidak, pencarian bisa berjalan tanpa akhir (semi-decidable).
                Karena itu prover nyata memakai strategi untuk memilih klausa mana
                yang di-resolve lebih dulu.
              </p>
            </div>
            <p>
              Ingin melihat CNF diproses mesin? Masukkan klausa kasus peminjaman
              buku ke <a href="/computational-logic/sat-solver">SAT Solver</a>{" "}
              dalam format DIMACS (P=1, Q=2, R=3, S=4, T=5). Karena himpunan ini
              memuat ¬T, solver akan melaporkan UNSAT, artinya T terbukti.
            </p>
            <CodeBlock>{`p cnf 5 6
-1 -2 3 0
-3 -4 5 0
1 0
2 0
4 0
-5 0`}</CodeBlock>
          </section>

          <section className="session-one-section" aria-labelledby="aktivitas">
            <SectionHeading number="13" title="Aktivitas: logic puzzle — siapa lupa mematikan proyektor?" id="aktivitas" />
            <p>
              Proyektor di ruang lab menyala semalaman. Petugas lab yakin
              pelakunya salah satu dari Ani, Budi, atau Citra. Diketahui:
            </p>
            <ol className="session-one-list session-one-list-numbered">
              <li>Jika Ani pelakunya, kunci ruangan ada pada Ani.</li>
              <li>Kunci ruangan tidak ada pada Ani.</li>
              <li>Jika Budi pelakunya, CCTV merekam Budi.</li>
              <li>CCTV tidak merekam Budi.</li>
              <li>Pelakunya Ani, Budi, atau Citra.</li>
            </ol>
            <CodeBlock>{`A = Ani pelakunya       K = Kunci ada pada Ani
B = Budi pelakunya      V = CCTV merekam Budi
C = Citra pelakunya

Tujuan: buktikan C`}</CodeBlock>
            <h3>Tugas kelompok</h3>
            <ol className="session-one-list session-one-list-numbered">
              <li>Tulis setiap pernyataan sebagai formula proposisional.</li>
              <li>Ubah setiap formula ke bentuk klausa dan tambahkan negasi tujuan.</li>
              <li>Lakukan resolution sampai memperoleh klausa kosong.</li>
              <li>Tukar jawaban dengan kelompok lain dan periksa setiap resolvent.</li>
            </ol>
            <h3>Contoh penyelesaian</h3>
            <DataTable
              caption="Himpunan klausa logic puzzle"
              headers={["Klausa", "Isi", "Asal"]}
              rows={puzzleClauses}
            />
            <DataTable
              caption="Resolution refutation logic puzzle"
              headers={["Klausa", "Resolvent", "Cara memperoleh"]}
              rows={puzzleRefutation}
            />
            <p>
              Klausa C5 memiliki tiga literal positif sehingga bukan Horn clause.
              Prolog tidak dapat menuliskannya langsung, tetapi resolution umum
              tetap dapat menyelesaikannya.
            </p>
            <h3>Tantangan MGU</h3>
            <p>
              Tentukan MGU setiap pasangan, atau jelaskan mengapa gagal. Kerjakan
              dulu sebelum melihat kolom jawaban.
            </p>
            <DataTable
              caption="Tantangan MGU beserta jawabannya"
              headers={["No", "Ekspresi 1", "Ekspresi 2", "Jawaban"]}
              rows={mguChallenges}
            />
          </section>

          <section className="session-one-section" aria-labelledby="kesalahan">
            <SectionHeading number="14" title="Kesalahan yang perlu dihindari" id="kesalahan" />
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
            <SectionHeading number="15" title="Kesimpulan sesi 9" id="kesimpulan" />
            <p>
              Resolution mengubah pembuktian menjadi prosedur mekanis: ubah
              pengetahuan ke klausa, negasikan tujuan, lalu resolve sampai muncul
              klausa kosong. Unification memperluas prosedur ini ke logika
              predikat dengan mencari substitusi paling umum yang membuat dua
              literal cocok.
            </p>
            <div className="session-one-callout">
              <strong>Pesan utama</strong>
              <p>
                Inilah jembatan dari logika di atas kertas ke penalaran komputer.
                Di sesi berikutnya, kita memakai fondasi ini untuk menyusun
                knowledge base dan menjalankannya dengan Prolog.
              </p>
            </div>
          </section>

          <section className="session-one-section session-one-knowledge" aria-labelledby="knowledge-check">
            <SectionHeading number="16" title="Knowledge check" id="knowledge-check" />
            <p>
              Uji pemahamanmu langsung di halaman ini. Kerjakan 8 soal pilihan
              ganda — setiap jawaban langsung dicek benar atau salah — lalu
              lengkapi 1 soal esai sebelum submit.
            </p>
            <KnowledgeCheck check={sessionNineCheck} sessionId={9} />
          </section>
        </article>

        <aside className="session-one-toc" aria-label="Daftar isi sesi">
          <SessionNavigation sections={sessionNineSections} storageKey="inside-lab:computational-logic:session-9:read-sections:v1" />
          <div className="session-one-toc-note">
            <strong>Setelah sesi ini</strong>
            <p>
              Lanjut ke knowledge representation: mengubah pengetahuan sebuah
              domain menjadi fakta, predikat, relasi, dan aturan.
            </p>
            <a href="/computational-logic">Kembali ke Computational Logic <ArrowRight size={14} /></a>
          </div>
        </aside>
      </div>

      <nav className="computational-session-navigation" aria-label="Navigasi sesi">
        <a href="/computational-logic/session/8"><ArrowLeft size={15} /> Sesi sebelumnya</a>
        <a href="/computational-logic/session/10">Sesi berikutnya <ArrowRight size={15} /></a>
      </nav>
    </main>
  );
}
