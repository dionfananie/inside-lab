# Rencana Migrasi Materi ke Backend (Markdown + D1)

Status: **pilot Sesi 3 selesai di lokal (D1 lokal), belum ke produksi**
Lingkup awal: Computational Logic, Sesi 1–10

## 0. Hasil pilot Sesi 3

Yang sudah ada:

- Migrasi `migrations/0008_course_content.sql`: tabel `courses`, `course_sessions`, `course_session_revisions`.
  Nama `course_sessions` dipakai, bukan `sessions`, supaya tidak tertukar dengan sesi login.
- `app/content-engine/`: `parse.server.ts` (markdown → SessionDoc + validasi), `SessionRenderer.tsx`,
  `widgets.tsx` (registry), `widgets.schema.ts` (skema zod), `load.server.ts` (baca D1 + cache per revisi), `types.ts`.
- `content/computational-logic/sesi-03.md`: hasil konversi dari `session-3/View.tsx` + `data.ts`.
- `scripts/seed-content.ts` + `bun run seed:content [--remote] [filter]`. Revisi baru hanya dibuat jika isi berubah.
- Route `computational-logic/session/:id` membaca D1 dulu, lalu jatuh ke halaman lama jika tidak ada atau gagal.
  `?source=legacy` memaksa tampilan lama untuk perbandingan.

Keputusan yang berbeda dari rencana awal:

- Data widget kecil ditulis langsung di markdown sebagai blok ` ```widget NamaWidget ` berisi YAML.
  Tabel `widget_data` ditunda sampai ada data besar yang dipakai bersama (mis. langkah bukti Sesi 7).
- Cache hasil parse memakai memori isolate Worker per `revision_id`, belum Cache API.

Hasil verifikasi pilot:

- Teks halaman versi D1 sama persis dengan versi lama (15 section, id, tabel, blok kode, kotak, dan tombol sama).
- Edit `sesi-03.md` → `bun run seed:content` → halaman berubah tanpa restart atau deploy.
- Typecheck dan lint untuk file baru lolos, build lolos. Error tsc lama di `app/content/chapter-seven.ts` belum diperbaiki.

Belum dikerjakan: migrasi dan seed ke D1 produksi (`--remote`), sesi lain, halaman admin, tampilan HP.

## 1. Masalah sekarang

- Setiap sesi punya `View.tsx` sendiri (±4.000 baris JSX untuk 10 sesi) dan `data.ts` (±2.000 baris).
- Paragraf, callout, dan urutan section ditulis langsung di JSX. Menambah atau mengubah materi berarti mengubah kode dan deploy ulang.
- Draf materi di `plan/sesi_*.md` sudah berupa markdown, tetapi halaman yang tayang sering lebih lengkap dari draf, jadi keduanya tidak sinkron.

## 2. Tujuan

- Isi materi disimpan sebagai **markdown** di database D1 (`inside_lab_db`), bukan di kode.
- Satu renderer generik menggantikan 10 `View.tsx`.
- Komponen interaktif (stepper, game, quiz) tetap di kode dan dipanggil dari markdown.
- Sesi baru atau mata kuliah baru cukup berupa data, tanpa komponen halaman baru.
- Halaman tetap dirender di server (SSR) lewat loader React Router, supaya SEO tetap jalan dan tidak ada layar kosong.

## 3. Kenapa markdown, bukan JSON blok

| Aspek | Markdown | JSON blok |
|---|---|---|
| Mudah ditulis dosen | ✓ | — |
| Diff mudah dibaca di git | ✓ | — |
| Bisa memakai draf `plan/*.md` yang sudah ada | ✓ | — |
| Struktur kaku untuk editor form | — | ✓ |
| Validasi per blok | — (lewat AST) | ✓ |

Kesimpulan: pakai markdown. Hal-hal yang perlu struktur ditambahkan lewat frontmatter dan directive (bagian 4).

## 4. Format materi

### 4.1 Frontmatter (metadata sesi)

```markdown
---
course: computational-logic
session: 3
slug: truth-table
title: Truth Table & Evaluasi Logika
label: "SESI 03 · TRUTH TABLES, LOGICAL EVALUATION & WELL-FORMED FORMULA"
summary: Pelajari cara mengevaluasi formula secara sistematis ...
meta:
  - { icon: BookOpen, text: "10 tujuan belajar" }
  - { icon: Lightbulb, text: "2ⁿ kombinasi" }
status: published   # draft | published
---
```

### 4.2 Isi (markdown biasa, GFM)

- `## Judul` menjadi section bernomor otomatis (01, 02, …) dan masuk daftar isi samping. Id anchor dibuat dari judul, atau ditulis manual: `## Apa itu truth table? {#apa-itu-truth-table}`.
- Tabel GFM menggantikan `DataTable`. Teks miring di dalam tabel akan didukung renderer baru.
- Kode memakai fenced block yang di-highlight `sugar-high` (sudah ada di dependensi).

### 4.3 Directive untuk komponen khusus

Sintaks mengikuti `remark-directive`:

```markdown
:::callout{title="Pertanyaan"}
Jika P dan Q memiliki nilai kebenaran yang berbeda-beda, bagaimana kita menentukan hasil formula?
:::

:::objectives
1. Menjelaskan pengertian Truth Table.
2. Menentukan jumlah kombinasi nilai kebenaran.
:::

::widget{name="ProofStepper" data="transitivity"}
::widget{name="NaturalDeductionFrames" data="modus-tollens"}
::widget{name="TruthTableQuiz" data="sesi-3-quiz"}
```

- `callout`, `objectives`, `figure`, `note`, dan `warning` dirender oleh komponen tampilan.
- `widget` memanggil komponen dari **registry** di kode. `data` adalah id data widget (bagian 5).
- Nama widget yang tidak dikenal ditolak saat disimpan.

## 5. Skema D1 (migrasi `0008_course_content.sql`)

```sql
CREATE TABLE courses (
  id TEXT PRIMARY KEY,               -- 'computational-logic'
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id TEXT NOT NULL REFERENCES courses(id),
  number INTEGER NOT NULL,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_revision_id INTEGER,     -- revisi yang tayang
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (course_id, number)
);

CREATE TABLE session_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL REFERENCES sessions(id),
  markdown TEXT NOT NULL,            -- frontmatter + isi
  author_id TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Data untuk widget (langkah bukti, bank soal, dst.), dirujuk dari ::widget{data="..."}
CREATE TABLE widget_data (
  id TEXT PRIMARY KEY,               -- 'transitivity', 'modus-tollens'
  widget TEXT NOT NULL,              -- 'ProofStepper'
  json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

Riwayat revisi disimpan, jadi rollback cukup dengan mengganti `published_revision_id`.

## 6. Alur render

```mermaid
flowchart LR
  A[Request /computational-logic/:sessionId] --> B[Loader]
  B --> C{Cache edge?}
  C -- ya --> F
  C -- tidak --> D[D1: revisi published]
  D --> E[Parse markdown di server: remark-parse + gfm + directive → AST]
  E --> F[Loader kirim AST + widget_data]
  F --> G[SessionRenderer: AST → React, widget dari registry]
```

- Parsing dilakukan di server (Worker), dan hasilnya (mdast/hast JSON) dikirim ke klien. Klien tidak perlu memuat parser markdown.
- Hasil parse di-cache per `revision_id` lewat Cache API, sehingga tidak dihitung ulang di setiap request.
- `meta` (title, description) diambil dari frontmatter.

### Dependensi baru (dipasang lewat bun)

`unified`, `remark-parse`, `remark-gfm`, `remark-directive`, `remark-frontmatter`, `yaml`, `mdast-util-to-hast`, `hast-util-to-jsx-runtime`, dan `zod` untuk validasi frontmatter dan data widget.

## 7. Struktur kode baru

```
app/content-engine/
  parse.server.ts        # markdown → AST, validasi frontmatter dan directive
  SessionRenderer.tsx    # AST → React, nomor section, daftar isi
  directives.tsx         # callout, objectives, figure, ...
  widgets.ts             # registry: nama → komponen + skema data (zod)
app/routes/computational-logic-session.tsx   # loader membaca dari D1
scripts/seed-content.ts  # content/*.md → D1 (lokal atau remote)
content/computational-logic/sesi-03.md       # sumber awal hasil konversi
```

## 8. Cara mengedit materi

- **Tahap 1 (pilot):** markdown ditulis di `content/…/*.md` di repo, lalu dikirim ke D1 dengan `bun run seed:content` (memakai `wrangler d1 execute`). Masih lewat git, tetapi tanpa ubah kode halaman.
- **Tahap 2:** halaman admin `/dashboard/materi` (hanya untuk `isAdmin`) berisi editor markdown, preview langsung dengan renderer yang sama, simpan draf, dan terbitkan.
- **Tahap 3 (opsional):** ekspor dari D1 kembali ke `.md` sebagai cadangan di git.

## 9. Tahapan kerja

1. **Pilot Sesi 3**
   - [x] Migrasi `0008_course_content.sql`
   - [x] `parse.server.ts` + `SessionRenderer.tsx` + directive dasar (callout, objectives)
   - [x] Konversi `sessions/session-3/View.tsx` + `data.ts` ke `content/computational-logic/sesi-03.md`
   - [x] Script seed ke D1 lokal
   - [x] Loader membaca dari D1, dengan fallback ke halaman lama bila sesi belum ada di D1
   - [x] Bandingkan tampilan lama dan baru per section (screenshot)
2. **Widget**
   - [ ] Registry + `widget_data` untuk ProofStepper, NaturalDeductionFrames, TruthTableQuiz, MatchingGame
   - [ ] Pindahkan data stepper Sesi 7 ke `widget_data`
3. **Sesi lain**: konversi Sesi 1–10 satu per satu, lalu hapus `View.tsx` lama setelah lolos perbandingan.
4. **Editor admin** (tahap 2 di bagian 8).
5. **Knowledge check** (`check.ts`, `rubrics.ts`) dibahas terpisah, karena berkaitan dengan penilaian di migrasi `0002`/`0003`.

## 10. Risiko dan mitigasi

| Risiko | Mitigasi |
|---|---|
| Tampilan berubah setelah konversi | Perbandingan screenshot per section sebelum `View.tsx` lama dihapus |
| Markdown tidak valid atau widget salah nama | Validasi zod dan directive saat seed atau simpan; simpan ditolak jika gagal |
| Tidak ada lagi pengecekan TypeScript untuk isi | Skema zod untuk frontmatter dan data widget, plus tes parse untuk semua file `content/` |
| Latensi D1 | Cache hasil parse per revisi di edge |
| XSS dari markdown | HTML mentah dimatikan (tanpa `rehype-raw`); hanya directive yang terdaftar yang dirender |
| Admin salah terbit | Sistem revisi dan rollback |

## 11. Definisi selesai (pilot)

- `/computational-logic/3` dirender dari D1 dan tampilannya sama dengan versi lama.
- Typecheck, lint, dan build lolos; tes parse untuk `content/` lolos.
- Mengubah `sesi-03.md` lalu menjalankan seed langsung mengubah halaman tanpa deploy.
