# Sesi 10 — Representasi Pengetahuan Berbasis Logika

## 1. Informasi Sesi

**Topik:** Knowledge Representation, Knowledge Base, dan Pengantar Ontology

**Metode:** Ceramah interaktif, studi kasus, dan proyek kelompok *Build Your Own Knowledge Base*

**Materi prasyarat:**
- Sesi 5: Logical Consequence, Inference Rules, Forward & Backward Chaining
- Sesi 6: Predicate Logic & First-Order Logic
- Sesi 9: Resolution & Unification

**Fokus pembelajaran:**

Mahasiswa mampu mengubah pengetahuan dari sebuah domain nyata menjadi fakta, predikat, relasi, dan aturan logika yang dapat diproses oleh mesin inferensi, serta menilai kualitas representasi tersebut.

---

# 2. Learning Objectives

Setelah mengikuti sesi ini, mahasiswa diharapkan mampu:

1. Menjelaskan pengertian knowledge representation dan alasan AI membutuhkannya.
2. Membedakan data, informasi, dan pengetahuan.
3. Membedakan representasi pengetahuan simbolik dan representasi berbasis data.
4. Menjelaskan pengertian dan komponen knowledge base.
5. Membedakan fakta dan aturan.
6. Merepresentasikan objek, atribut, dan relasi dengan konstanta dan predikat.
7. Menulis aturan IF–THEN sebagai implikasi dengan satu atau beberapa kondisi dan kuantor.
8. Menjelaskan konsep, kategori, properti, relasi, dan hierarki kelas pada ontology.
9. Membedakan ontology dan knowledge base.
10. Menilai konsistensi, kelengkapan, ambiguitas, dan konflik dalam sebuah knowledge base.

---

# 3. Review: Dari Penalaran ke Representasi

Pada Sesi 9, komputer dapat membuktikan `DapatMeminjam(Sari, B01)` dengan resolution, asalkan fakta dan aturannya sudah tersedia.

Pertanyaan yang belum dijawab:

> Dari mana fakta dan aturan itu berasal, dan bagaimana cara menuliskannya dengan benar?

Mesin inferensi yang sempurna tetap menghasilkan kesimpulan salah jika pengetahuannya ditulis dengan salah. Prinsip ini sering disebut *garbage in, garbage out*.

---

# 4. Pengantar Knowledge Representation

## 4.1 Pengertian

**Knowledge representation (KR)** adalah cara menuliskan pengetahuan tentang dunia dalam bentuk formal yang dapat disimpan, dibaca, dan diproses oleh komputer untuk menarik kesimpulan.

Representasi yang baik harus:
- **Ekspresif:** mampu menyatakan hal-hal penting dari domain.
- **Presisi:** setiap simbol memiliki satu makna yang jelas.
- **Dapat diproses:** mesin inferensi dapat menarik kesimpulan darinya.
- **Mudah dipelihara:** fakta dan aturan dapat ditambah atau diubah.

## 4.2 Mengapa AI Membutuhkan Representasi Pengetahuan?

- Komputer tidak memahami kalimat seperti manusia; ia memproses simbol.
- Satu aturan umum (`∀x ...`) dapat berlaku untuk ribuan objek.
- Kesimpulan dapat dilacak kembali ke fakta dan aturan yang dipakai (explainability).
- Pengetahuan pakar dapat disimpan dan digunakan ulang.

## 4.3 Data, Informasi, dan Pengetahuan

| Tingkat | Contoh pada perpustakaan | Ciri |
|---|---|---|
| Data | `B03`, `Dion`, `2026-11-27` | Simbol atau angka mentah tanpa konteks |
| Informasi | Dion meminjam B03 dengan batas kembali 27 November 2026 | Data yang diberi konteks dan makna |
| Pengetahuan | Jika buku dikembalikan melewati batas, anggota dikenai denda | Aturan umum yang dapat dipakai untuk menarik kesimpulan baru |

Dalam knowledge base, **informasi** biasanya menjadi **fakta**, sedangkan **pengetahuan** biasanya menjadi **aturan**.

## 4.4 Representasi Simbolik vs Berbasis Data

| Aspek | Simbolik (berbasis logika) | Berbasis data (machine learning) |
|---|---|---|
| Bentuk pengetahuan | Eksplisit: fakta dan aturan | Implisit: bobot atau parameter model |
| Sumber | Ditulis manusia atau pakar | Dipelajari dari contoh data |
| Penjelasan keputusan | Dapat dilacak langkah demi langkah | Sulit dijelaskan |
| Kekuatan | Aturan tegas, audit, konsistensi | Pola rumit, persepsi (gambar, suara, teks) |
| Kelemahan | Sulit menangani ketidakpastian dan pengecualian | Butuh banyak data, bisa salah tanpa alasan jelas |

Kedua pendekatan tidak saling meniadakan. Perbandingan lebih mendalam dibahas di Sesi 13.

---

# 5. Knowledge Base

## 5.1 Pengertian

**Knowledge base (KB)** adalah kumpulan pernyataan formal (fakta dan aturan) tentang sebuah domain. Mesin inferensi membaca KB untuk menjawab pertanyaan (query).

```
Knowledge Base  +  Mesin Inferensi  →  Jawaban / kesimpulan baru
(fakta, aturan)    (resolution,
                    forward/backward chaining)
```

## 5.2 Komponen Knowledge Base

1. **Fakta:** pernyataan yang dianggap benar tentang objek tertentu.
2. **Aturan:** pernyataan umum yang menghubungkan kondisi dengan kesimpulan.
3. **Kosakata (vocabulary):** daftar konstanta dan predikat beserta artinya.

## 5.3 Fakta vs Aturan

| Aspek | Fakta | Aturan |
|---|---|---|
| Isi | Pernyataan tentang objek tertentu | Pernyataan umum dengan kondisi |
| Bentuk logika | Atom tanpa variabel: `Anggota(Sari)` | Implikasi dengan variabel: `∀x (P(x) → Q(x))` |
| Bentuk Prolog | `anggota(sari).` | `q(X) :- p(X).` |
| Fungsi | Menyimpan keadaan dunia | Menurunkan fakta baru |
| Contoh | Buku B01 tersedia | Jika buku tersedia dan anggota bebas denda, anggota dapat meminjam |

## 5.4 Contoh Knowledge Base Sederhana: Perpustakaan

**Fakta:**

```
Anggota(Sari)            Anggota(Dion)
BebasDenda(Sari)
Buku(B01)                Buku(B02)                Buku(B03)
Kategori(B01, Novel)     Kategori(B02, Referensi) Kategori(B03, Novel)
Tersedia(B01)            Tersedia(B02)
Meminjam(Dion, B03)
```

**Aturan:**

```
R1: ∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))
R2: ∀b (Kategori(b, Novel) → BisaDibawaPulang(b))
R3: ∀x ∀b (BolehMeminjam(x) ∧ Tersedia(b) ∧ BisaDibawaPulang(b) → DapatMeminjam(x, b))
```

**Kesimpulan yang dapat diturunkan:**

| Kesimpulan | Dari |
|---|---|
| `BolehMeminjam(Sari)` | R1 dengan `{x/Sari}` |
| `BisaDibawaPulang(B01)` | R2 dengan `{b/B01}` |
| `BisaDibawaPulang(B03)` | R2 dengan `{b/B03}` |
| `DapatMeminjam(Sari, B01)` | R3 dengan `{x/Sari, b/B01}` |

`DapatMeminjam(Sari, B02)` tidak dapat diturunkan karena B02 buku referensi. `DapatMeminjam(Sari, B03)` tidak dapat diturunkan karena B03 tidak tersedia. Dion tidak memiliki fakta `BebasDenda`, sehingga R1 tidak berlaku untuk Dion.

---

# 6. Representasi Fakta dan Relasi

## 6.1 Objek sebagai Konstanta

Setiap objek tertentu diberi satu nama unik: `Sari`, `B01`, `Logika`. Gunakan ID jika nama dapat kembar (dua buku berjudul sama tetapi berbeda eksemplar).

## 6.2 Atribut dan Kategori dengan Predikat

| Jenis | Bentuk | Contoh |
|---|---|---|
| Kategori / jenis objek | Predikat satu argumen | `Buku(B01)`, `Anggota(Sari)` |
| Sifat boolean | Predikat satu argumen | `Tersedia(B01)` |
| Atribut bernilai | Predikat dua argumen: objek dan nilai | `TahunTerbit(B01, 2019)`, `Kategori(B02, Referensi)` |

## 6.3 Relasi antarobjek

| Relasi | Contoh | Arti |
|---|---|---|
| Biner | `Meminjam(Dion, B03)` | Dion meminjam B03 |
| Biner | `Menulis(Rina, B01)` | Rina menulis B01 |
| N-ary | `Peminjaman(Dion, B03, 2026-11-20)` | Dion meminjam B03 pada tanggal tertentu |

**Konvensi penting:** urutan argumen harus konsisten. Jika `Meminjam(anggota, buku)`, jangan pernah menulis `Meminjam(B03, Dion)`.

## 6.4 Variabel dan Kuantor

| Kalimat | Representasi |
|---|---|
| Semua novel adalah buku | `∀x (Novel(x) → Buku(x))` |
| Ada buku yang sedang dipinjam Dion | `∃b (Buku(b) ∧ Meminjam(Dion, b))` |
| Setiap anggota memiliki kartu anggota | `∀x (Anggota(x) → ∃k KartuMilik(k, x))` |
| Tidak ada buku referensi yang boleh dibawa pulang | `∀b (Kategori(b, Referensi) → ¬BisaDibawaPulang(b))` |

## 6.5 Contoh Representasi Tiga Domain

| Domain | Objek | Fakta | Relasi | Contoh aturan |
|---|---|---|---|---|
| Universitas | Dion, Logika, AI | `Mahasiswa(Dion)` | `Lulus(Dion, Logika)`, `Prasyarat(AI, Logika)` | `∀x ∀m ∀p (Prasyarat(m, p) ∧ Lulus(x, p) → BolehAmbil(x, m))` |
| Perpustakaan | Sari, B01 | `Tersedia(B01)` | `Meminjam(Dion, B03)` | `∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))` |
| E-commerce | Andi, P01, O01 | `Produk(P01)` | `Memesan(Andi, O01)`, `Total(O01, 250000)` | `∀o ∀t (Total(o, t) ∧ t ≥ 200000 → GratisOngkir(o))` |

Catatan: perbandingan angka (`≥`) diperlakukan sebagai predikat bawaan yang disediakan sistem, seperti pada Prolog.

---

# 7. Representasi Aturan

## 7.1 Aturan IF–THEN sebagai Implikasi

```
IF kondisi THEN kesimpulan     ≡     kondisi → kesimpulan
```

Bagian kondisi disebut **body/antecedent**, bagian kesimpulan disebut **head/consequent**.

## 7.2 Aturan dengan Beberapa Kondisi

Semua kondisi harus terpenuhi → gunakan `∧`:

```
∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))
```

Salah satu kondisi cukup → pecah menjadi dua aturan:

```
∀x (Dosen(x) → AksesRuangBaca(x))
∀x (Anggota(x) → AksesRuangBaca(x))
```

Ini setara dengan `∀x (Dosen(x) ∨ Anggota(x) → AksesRuangBaca(x))`, tetapi bentuk dua aturan lebih mudah diproses (Horn clause).

## 7.3 Aturan dengan Kuantor

Variabel pada aturan biasanya dikuantifikasi universal. Aturan dengan dua objek memakai dua variabel:

```
∀x ∀b (Meminjam(x, b) ∧ Terlambat(x, b) → KenaDenda(x))
```

## 7.4 Kombinasi Fakta dan Aturan

Aturan dapat dirangkai: hasil satu aturan menjadi kondisi aturan lain.

```
Anggota(Sari), BebasDenda(Sari)      ──R1──▶  BolehMeminjam(Sari)
Kategori(B01, Novel)                 ──R2──▶  BisaDibawaPulang(B01)
BolehMeminjam(Sari), Tersedia(B01),
BisaDibawaPulang(B01)                ──R3──▶  DapatMeminjam(Sari, B01)
```

## 7.5 Bentuk Prolog

```prolog
anggota(sari).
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
Buku = b01.
```

Detail cara Prolog menjalankan program ini dibahas di Sesi 11.

---

# 8. Pengantar Ontology

## 8.1 Pengertian

**Ontology** adalah spesifikasi formal tentang konsep-konsep dalam sebuah domain beserta hubungan di antaranya. Ontology menjawab: *benda apa saja yang ada di domain ini, dan bagaimana mereka saling terkait?*

## 8.2 Komponen Ontology

| Komponen | Arti | Contoh |
|---|---|---|
| Konsep / kelas | Jenis benda | `Buku`, `Anggota`, `Novel` |
| Instance (individu) | Objek nyata dari sebuah kelas | `B01`, `Sari` |
| Properti / atribut | Ciri sebuah kelas | `TahunTerbit`, `Judul` |
| Relasi | Hubungan antarkelas | `Meminjam(Anggota, Buku)` |

## 8.3 Hierarki Kelas

```
KoleksiPerpustakaan
├── Buku
│   ├── Novel
│   └── BukuReferensi
└── Jurnal
```

Dalam logika, relasi *subclass-of* (is-a) ditulis sebagai implikasi universal:

```
∀x (Novel(x) → Buku(x))
∀x (BukuReferensi(x) → Buku(x))
∀x (Buku(x) → KoleksiPerpustakaan(x))
∀x (Jurnal(x) → KoleksiPerpustakaan(x))
```

Dari fakta `Novel(B01)`, mesin inferensi dapat menurunkan `Buku(B01)` lalu `KoleksiPerpustakaan(B01)`. Ini disebut **inheritance** (pewarisan): sifat kelas induk berlaku untuk kelas turunan.

**Bedakan:**
- *Instance-of:* `Novel(B01)` — B01 adalah satu novel.
- *Subclass-of:* `∀x (Novel(x) → Buku(x))` — setiap novel adalah buku.

## 8.4 Ontology vs Knowledge Base

| Aspek | Ontology | Knowledge Base |
|---|---|---|
| Isi utama | Konsep, kelas, hierarki, relasi yang diizinkan | Fakta tentang objek nyata + aturan |
| Analogi | Skema / kamus domain | Isi database + logika bisnis |
| Perubahan | Jarang berubah | Sering berubah (fakta bertambah) |
| Contoh | "Novel adalah jenis Buku" | "B01 adalah novel dan sedang tersedia" |

Dalam praktik, KB sering dibangun di atas ontology. Standar seperti RDF dan OWL dipakai untuk menuliskan ontology di web, misalnya pada schema.org dan Wikidata.

---

# 9. Kualitas Representasi Pengetahuan

## 9.1 Konsistensi

KB disebut **inkonsisten** jika dapat menurunkan sebuah pernyataan sekaligus negasinya.

```
Fakta:  Tersedia(B03),  Meminjam(Dion, B03)
Aturan: ∀x ∀b (Meminjam(x, b) → ¬Tersedia(b))
→ ¬Tersedia(B03)  dan  Tersedia(B03)
```

Bahaya: dari KB yang inkonsisten, **apa pun** dapat dibuktikan. Dengan resolution, klausa kosong dapat muncul bahkan tanpa negasi tujuan, sehingga setiap query tampak "terbukti".

## 9.2 Kelengkapan

KB disebut **tidak lengkap** jika fakta atau aturan yang dibutuhkan tidak ada.

Contoh: Rina adalah anggota baru dan tidak memiliki denda, tetapi fakta `BebasDenda(Rina)` belum dimasukkan. Sistem tidak dapat menyimpulkan `BolehMeminjam(Rina)`.

Sistem logika hanya mengetahui apa yang ditulis. Cara sistem memperlakukan fakta yang tidak tertulis (closed-world vs open-world assumption) dibahas di Sesi 11.

## 9.3 Ambiguitas

Aturan bahasa alami sering mengandung istilah kabur.

> "Anggota aktif boleh meminjam buku baru."

- Apa arti *aktif*? Sudah membayar iuran tahun ini?
- Apa arti *baru*? Terbit dua tahun terakhir? Baru masuk koleksi?

Perbaikan: definisikan setiap istilah dengan aturan eksplisit.

```
∀x (Anggota(x) ∧ BayarIuran(x, 2026) → AnggotaAktif(x))
∀b ∀t (TahunTerbit(b, t) ∧ t ≥ 2025 → BukuBaru(b))
```

## 9.4 Konflik antaraturan

Dua aturan menghasilkan kesimpulan yang bertentangan untuk input yang sama.

```
Ra: ∀x (Anggota(x) → BolehMeminjam(x))
Rb: ∀x (PunyaDenda(x) → ¬BolehMeminjam(x))
Fakta: Anggota(Dion), PunyaDenda(Dion)
→ BolehMeminjam(Dion) dan ¬BolehMeminjam(Dion)
```

Perbaikan:
- Perbaiki kondisi aturan agar tidak tumpang tindih (misalnya Ra menambahkan syarat `BebasDenda(x)`).
- Atau tetapkan prioritas aturan (dibahas di Sesi 12 pada rule-based system).

## 9.5 Checklist Kualitas

| Pertanyaan | Aspek |
|---|---|
| Apakah ada pernyataan yang dapat diturunkan sekaligus negasinya? | Konsistensi |
| Apakah semua query penting dapat dijawab? | Kelengkapan |
| Apakah setiap predikat memiliki satu arti yang jelas? | Ambiguitas |
| Apakah ada dua aturan yang memberi kesimpulan berlawanan? | Konflik |
| Apakah urutan argumen setiap predikat konsisten? | Konsistensi penulisan |

---

# 10. Langkah Membangun Knowledge Base

1. **Tentukan domain dan pertanyaan** yang harus dijawab sistem.
2. **Identifikasi objek** (konstanta) dan jenisnya (kelas).
3. **Rancang kosakata:** daftar predikat, arti, dan urutan argumen.
4. **Tulis fakta** untuk objek-objek contoh.
5. **Tulis aturan** dari kebijakan atau pengetahuan pakar.
6. **Uji dengan query:** apakah jawabannya sesuai harapan?
7. **Periksa kualitas:** konsistensi, kelengkapan, ambiguitas, konflik.

---

# 11. Aktivitas Pembelajaran: Build Your Own Knowledge Base

## Problem-Based Learning

Setiap kelompok memilih satu domain: **perpustakaan**, **universitas**, atau **toko online**. Kelompok mengubah deskripsi kasus menjadi fakta, predikat, dan aturan.

### Contoh Kasus: Toko Online

Deskripsi:
1. Andi dan Budi adalah pelanggan. Andi adalah member premium.
2. Pesanan O01 milik Andi dengan total Rp250.000. Pesanan O02 milik Budi dengan total Rp120.000.
3. Pesanan dengan total minimal Rp200.000 mendapat gratis ongkir.
4. Pesanan milik member premium juga mendapat gratis ongkir.
5. Pesanan yang mendapat gratis ongkir dikirim dengan prioritas.

### Kosakata

| Predikat | Arti |
|---|---|
| `Pelanggan(x)` | x adalah pelanggan |
| `Premium(x)` | x adalah member premium |
| `Milik(o, x)` | pesanan o milik pelanggan x |
| `Total(o, t)` | total pesanan o adalah t rupiah |
| `GratisOngkir(o)` | pesanan o mendapat gratis ongkir |
| `KirimPrioritas(o)` | pesanan o dikirim prioritas |

### Fakta

```
Pelanggan(Andi)   Pelanggan(Budi)   Premium(Andi)
Milik(O01, Andi)  Total(O01, 250000)
Milik(O02, Budi)  Total(O02, 120000)
```

### Aturan

```
R1: ∀o ∀t (Total(o, t) ∧ t ≥ 200000 → GratisOngkir(o))
R2: ∀o ∀x (Milik(o, x) ∧ Premium(x) → GratisOngkir(o))
R3: ∀o (GratisOngkir(o) → KirimPrioritas(o))
```

### Hasil Inferensi

| Query | Jawaban | Alasan |
|---|---|---|
| `GratisOngkir(O01)?` | Ya | R1 (total ≥ 200.000), juga R2 (Andi premium) |
| `GratisOngkir(O02)?` | Tidak dapat diturunkan | Total < 200.000 dan Budi bukan premium |
| `KirimPrioritas(O01)?` | Ya | R3 setelah R1 |

### Tugas Kelompok

1. Pilih domain dan tulis deskripsi kasus minimal 5 kalimat.
2. Buat tabel kosakata: predikat, arti, urutan argumen.
3. Tulis minimal 8 fakta dan 4 aturan (minimal 1 aturan berantai).
4. Gambarkan hierarki kelas sederhana (minimal 2 tingkat).
5. Tulis 3 query beserta jawaban yang diharapkan dan alasannya.
6. Lakukan pemeriksaan kualitas: tunjukkan satu potensi ambiguitas atau konflik dan perbaikannya.

---

# 12. Kesalahan yang Perlu Dihindari

1. **Satu predikat, dua arti.** `Pinjam(x, y)` dipakai untuk "x meminjam y" dan "x dipinjami y".
2. **Urutan argumen tidak konsisten.** `Meminjam(Dion, B03)` dan `Meminjam(B03, Sari)` dalam KB yang sama.
3. **Menulis aturan sebagai fakta.** "Semua novel bisa dibawa pulang" ditulis sebagai `BisaDibawaPulang(Novel)`, bukan aturan universal.
4. **Memakai ∧ untuk kondisi alternatif.** "Dosen atau anggota boleh masuk" ditulis `Dosen(x) ∧ Anggota(x) → ...`.
5. **Mencampur kelas dan instance.** `Buku(Novel)` padahal Novel adalah subkelas, bukan objek.
6. **Mengandalkan pengetahuan yang tidak ditulis.** Sistem tidak tahu bahwa buku yang dipinjam tidak tersedia kecuali ada aturannya.

---

# 13. Assessment

## A. Pemahaman Konsep

1. Apa yang dimaksud dengan knowledge representation?
2. Apa perbedaan data, informasi, dan pengetahuan? Berikan contoh.
3. Apa perbedaan representasi simbolik dan berbasis data?
4. Apa perbedaan fakta dan aturan?
5. Apa perbedaan instance-of dan subclass-of?
6. Apa perbedaan ontology dan knowledge base?
7. Mengapa KB yang inkonsisten berbahaya?

## B. Representasi

Ubah pernyataan berikut menjadi fakta atau aturan:
1. Sari adalah mahasiswa jurusan Informatika.
2. Setiap mahasiswa Informatika wajib mengambil Logika.
3. Mahasiswa yang lulus Logika boleh mengambil AI.
4. Ada mahasiswa yang lulus Logika.
5. Semua skripsi adalah karya ilmiah.

## C. Analisis Kualitas

Diketahui KB:

```
Ra: ∀x (Mahasiswa(x) → BolehParkir(x))
Rb: ∀x (TidakPunyaStiker(x) → ¬BolehParkir(x))
Fakta: Mahasiswa(Dion), TidakPunyaStiker(Dion)
```

1. Kesimpulan apa yang dapat diturunkan tentang Dion?
2. Masalah kualitas apa yang muncul?
3. Perbaiki aturan agar konflik hilang.

## D. Proyek

Kumpulkan hasil aktivitas *Build Your Own Knowledge Base* sesuai tugas kelompok di bagian 11.

---

# 14. Rubrik Penilaian

| Aspek | Bobot |
|---|---:|
| Ketepatan kosakata (predikat dan argumen) | 20% |
| Ketepatan fakta dan relasi | 20% |
| Ketepatan aturan dan kuantor | 25% |
| Hierarki kelas / ontology sederhana | 15% |
| Analisis kualitas (konsistensi, kelengkapan, ambiguitas, konflik) | 20% |
| **Total** | **100%** |

---

# 15. Indikator Keberhasilan Pembelajaran

Mahasiswa dianggap memahami materi apabila mampu:

- Membedakan data, informasi, dan pengetahuan.
- Merancang kosakata predikat yang jelas dan konsisten.
- Menulis fakta dan aturan dari deskripsi bahasa alami.
- Merangkai aturan sehingga menghasilkan kesimpulan berantai.
- Membuat hierarki kelas sederhana dan membedakan instance dan subclass.
- Mengidentifikasi dan memperbaiki inkonsistensi, ketidaklengkapan, ambiguitas, dan konflik.

---

# 16. Kesimpulan

Konsep utama:

1. **Knowledge representation:** menuliskan pengetahuan dalam bentuk formal yang dapat diproses komputer.
2. **Knowledge base:** kumpulan fakta dan aturan tentang sebuah domain.
3. **Fakta:** pernyataan tentang objek tertentu.
4. **Aturan:** pernyataan umum yang menurunkan fakta baru.
5. **Ontology:** spesifikasi konsep, kelas, hierarki, dan relasi dalam domain.
6. **Kualitas KB:** konsisten, lengkap, tidak ambigu, dan bebas konflik.

> Mesin inferensi hanya sebaik pengetahuan yang diberikan kepadanya. Representasi yang tepat adalah separuh dari kecerdasan sebuah sistem.

---

# 17. Transisi ke Sesi Berikutnya

Knowledge base sudah tersusun. Pertanyaan berikutnya:

**Bagaimana menjalankan knowledge base ini sebagai program sehingga komputer benar-benar bernalar?**

Topik berikutnya:

**Sesi 11 — Automated Reasoning dan Logic Programming (Prolog)**

Materi yang akan dipelajari:
- Struktur program Prolog: facts, rules, queries.
- Unification dalam Prolog.
- SLD-resolution, goal, subgoal, dan backtracking.
- Closed-world vs open-world assumption.
