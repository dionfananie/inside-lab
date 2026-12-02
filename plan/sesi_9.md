# Sesi 9 — Resolution & Unification

## 1. Informasi Sesi

**Topik:** Resolution dan Unification sebagai mekanisme penalaran otomatis

**Metode:** Ceramah interaktif, latihan terbimbing, dan logic puzzle berkelompok

**Materi prasyarat:**
- Sesi 3: Truth Table, CNF, dan DNF
- Sesi 4–5: Logical Consequence, Validity, dan Inference Rules
- Sesi 6: Predicate Logic & First-Order Logic
- Sesi 7: Formal Proof & Natural Deduction

**Fokus pembelajaran:**

Mahasiswa memahami bagaimana komputer membuktikan kesimpulan secara otomatis: mengubah pengetahuan menjadi klausa, mencocokkan pola dengan unification, lalu mencari kontradiksi dengan satu aturan tunggal bernama resolution.

---

# 2. Learning Objectives

Setelah mengikuti sesi ini, mahasiswa diharapkan mampu:

1. Menjelaskan pengertian automated theorem proving dan perannya dalam AI.
2. Membedakan pembuktian manual (Natural Deduction) dan pembuktian otomatis (resolution).
3. Mengidentifikasi literal positif, literal negatif, klausa, dan klausa kosong.
4. Mengubah formula logika proposisional ke bentuk CNF dan himpunan klausa.
5. Menentukan complementary literals dan menghitung resolvent dari dua klausa.
6. Membuktikan kesimpulan dengan resolution refutation.
7. Menjelaskan term, konstanta, variabel, fungsi, dan substitusi.
8. Menentukan Most General Unifier (MGU) dan mengenali pasangan yang tidak dapat di-unify.
9. Menggabungkan unification dan resolution untuk menarik kesimpulan dari knowledge base.
10. Menghubungkan resolution dan unification dengan cara kerja Prolog.

---

# 3. Pengantar Automated Theorem Proving

**Automated theorem proving** adalah bidang yang membuat komputer membuktikan bahwa sebuah kesimpulan mengikuti dari premis secara otomatis.

Pada Sesi 7, manusia memilih aturan Natural Deduction pada setiap langkah. Komputer membutuhkan prosedur yang lebih seragam: satu bentuk input dan satu aturan yang dapat diulang terus-menerus.

| Aspek | Manual (Natural Deduction) | Otomatis (Resolution) |
|---|---|---|
| Pelaku | Manusia memilih aturan yang cocok | Mesin menjalankan prosedur yang sama berulang-ulang |
| Jumlah aturan | Banyak (∧I, ∧E, ∨E, →I, ¬I, ∀E, ...) | Satu aturan inti: resolution (ditambah unification) |
| Bentuk input | Formula bebas | Harus diubah dulu ke bentuk klausa (CNF) |
| Strategi | Langsung menuju kesimpulan | Refutation: negasikan tujuan, cari kontradiksi |
| Keunggulan | Mudah dibaca dan dijelaskan | Mekanis, seragam, mudah diprogram |

## 3.1 Peran Logika

- Resolution bersifat **sound**: setiap kontradiksi yang ditemukan memang menunjukkan konsekuensi logis.
- Resolution bersifat **refutation-complete**: jika kesimpulan benar-benar mengikuti premis, kontradiksinya pasti dapat ditemukan.

---

# 4. Literal, Klausa, dan CNF

| Contoh | Istilah | Penjelasan |
|---|---|---|
| `P` | Literal positif | Atom tanpa negasi |
| `¬Q` | Literal negatif | Atom dengan negasi |
| `P ∨ ¬Q ∨ R` | Klausa | Disjungsi dari beberapa literal |
| `P` | Klausa satuan (unit clause) | Klausa yang hanya berisi satu literal |
| `□` | Klausa kosong | Klausa tanpa literal; selalu false, menandai kontradiksi |
| `(P ∨ Q) ∧ (¬P ∨ R)` | CNF | Konjungsi dari klausa-klausa |

Klausa sering ditulis sebagai himpunan literal: `P ∨ ¬Q ∨ R` ditulis `{P, ¬Q, R}`. Karena berbentuk himpunan, literal ganda otomatis menyatu: `P ∨ P ∨ Q` sama dengan `{P, Q}`.

**Mengapa klausa kosong selalu false?** Klausa bernilai true jika minimal satu literalnya true. Klausa kosong tidak memiliki literal, jadi tidak pernah bisa true.

---

# 5. Transformasi Formula ke Bentuk Klausa

## 5.1 Langkah Konversi CNF

| Langkah | Aksi | Hukum yang dipakai |
|---|---|---|
| 1 | Hilangkan ↔ | `A ↔ B ≡ (A → B) ∧ (B → A)` |
| 2 | Hilangkan → | `A → B ≡ ¬A ∨ B` |
| 3 | Dorong ¬ ke dalam | De Morgan dan negasi ganda |
| 4 | Distribusikan ∨ atas ∧ | `A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C)` |
| 5 | Pecah menjadi klausa | Setiap konjungsi menjadi satu klausa |

## 5.2 Contoh 1: `P → (Q ∧ R)`

| Langkah | Formula | Alasan |
|---|---|---|
| 1 | `P → (Q ∧ R)` | Formula awal |
| 2 | `¬P ∨ (Q ∧ R)` | Hilangkan → |
| 3 | `(¬P ∨ Q) ∧ (¬P ∨ R)` | Distribusi ∨ atas ∧ |
| 4 | `{¬P, Q}, {¬P, R}` | Pecah menjadi dua klausa |

## 5.3 Contoh 2: `¬(P ∧ Q) → R`

| Langkah | Formula | Alasan |
|---|---|---|
| 1 | `¬(P ∧ Q) → R` | Formula awal |
| 2 | `¬¬(P ∧ Q) ∨ R` | Hilangkan → |
| 3 | `(P ∧ Q) ∨ R` | Negasi ganda |
| 4 | `(P ∨ R) ∧ (Q ∨ R)` | Distribusi ∨ atas ∧ |
| 5 | `{P, R}, {Q, R}` | Pecah menjadi dua klausa |

## 5.4 Catatan untuk Predicate Logic

Ada dua langkah tambahan:
- **Skolemisasi:** kuantor eksistensial dihapus dan diganti konstanta atau fungsi baru.
- **Hapus kuantor universal:** semua variabel pada klausa dianggap berlaku untuk semua objek.

| Langkah | Formula | Alasan |
|---|---|---|
| 1 | `∀x (Mahasiswa(x) → ∃y Wali(y, x))` | Setiap mahasiswa punya dosen wali |
| 2 | `∀x (¬Mahasiswa(x) ∨ ∃y Wali(y, x))` | Hilangkan → |
| 3 | `∀x (¬Mahasiswa(x) ∨ Wali(DosenWali(x), x))` | Skolemisasi: y bergantung pada x |
| 4 | `¬Mahasiswa(x) ∨ Wali(DosenWali(x), x)` | Hapus ∀ |

---

# 6. Prinsip Resolution

Dua literal disebut **complementary** jika satu adalah negasi dari yang lain (misalnya `Q` dan `¬Q`). Resolution menghapus pasangan tersebut dan menggabungkan sisanya menjadi **resolvent**.

```
A ∨ P        ¬P ∨ B
-------------------  Resolution
       A ∨ B
```

**Intuisi:** jika P true, klausa kedua memaksa B true. Jika P false, klausa pertama memaksa A true. Dalam dua kemungkinan itu, `A ∨ B` pasti true.

| Klausa 1 | Klausa 2 | Complementary | Resolvent |
|---|---|---|---|
| `P ∨ Q` | `¬Q ∨ R` | Q dan ¬Q | `P ∨ R` |
| `P ∨ ¬Q ∨ R` | `Q ∨ S` | ¬Q dan Q | `P ∨ R ∨ S` |
| `¬P ∨ Q` | `P` | ¬P dan P | `Q` (Modus Ponens) |
| `¬P ∨ Q` | `¬Q` | Q dan ¬Q | `¬P` (Modus Tollens) |
| `P` | `¬P` | P dan ¬P | `□` (kontradiksi) |

Modus Ponens dan Modus Tollens adalah kasus khusus resolution. Karena itu komputer cukup memprogram satu aturan.

---

# 7. Pembuktian dengan Refutation

```
KB ⊨ α   jika dan hanya jika   KB ∧ ¬α tidak dapat dipenuhi (unsatisfiable)
```

Langkah refutation:
1. Ubah semua premis (knowledge base) ke bentuk klausa.
2. Negasikan kesimpulan yang ingin dibuktikan, lalu ubah ke bentuk klausa.
3. Gabungkan semua klausa menjadi satu himpunan.
4. Resolve pasangan klausa yang memiliki complementary literals dan tambahkan resolvent ke himpunan.
5. Jika muncul `□`, kesimpulan terbukti. Jika tidak ada resolvent baru lagi, kesimpulan tidak mengikuti premis.

---

# 8. Contoh Resolution: Sistem Peminjaman Buku

Kasus dari Sesi 7, kini dibuktikan dengan resolution.

```
P = Pengguna terdaftar        S = Buku tersedia
Q = Tidak memiliki denda      T = Peminjaman dapat dilakukan
R = Memenuhi syarat meminjam

Premis: (P ∧ Q) → R,  (R ∧ S) → T
Fakta:  P, Q, S
Tujuan: T
```

## 8.1 Himpunan Klausa

| Klausa | Isi | Asal |
|---|---|---|
| C1 | `¬P ∨ ¬Q ∨ R` | Dari `(P ∧ Q) → R` |
| C2 | `¬R ∨ ¬S ∨ T` | Dari `(R ∧ S) → T` |
| C3 | `P` | Fakta |
| C4 | `Q` | Fakta |
| C5 | `S` | Fakta |
| C6 | `¬T` | Negasi tujuan |

## 8.2 Langkah Resolution

| Klausa | Resolvent | Cara memperoleh |
|---|---|---|
| C7 | `¬R ∨ ¬S` | Resolve C6 dan C2 pada T |
| C8 | `¬R` | Resolve C7 dan C5 pada S |
| C9 | `¬P ∨ ¬Q` | Resolve C8 dan C1 pada R |
| C10 | `¬Q` | Resolve C9 dan C3 pada P |
| C11 | `□` | Resolve C10 dan C4 pada Q |

Klausa kosong muncul, jadi `T` terbukti. Prosesnya bergerak mundur dari tujuan, mirip backward chaining.

---

# 9. Term, Konstanta, Variabel, dan Substitusi

Pada predicate logic, `¬Mahasiswa(x)` dan `Mahasiswa(Dion)` baru complementary setelah x diganti Dion.

| Jenis | Contoh | Fungsi |
|---|---|---|
| Konstanta | `Dion`, `Sari`, `Logika` | Menunjuk objek tertentu |
| Variabel | `x`, `y`, `z` | Menunjuk objek sembarang |
| Fungsi | `Ibu(x)`, `Wali(Dion)` | Memetakan objek ke objek lain |
| Atom / predikat | `Mengambil(Dion, Logika)` | Pernyataan bernilai true/false |

**Substitusi** ditulis `{variabel/term}`. Menerapkan `{x/Dion}` pada `Mahasiswa(x) → WajibUjian(x)` menghasilkan `Mahasiswa(Dion) → WajibUjian(Dion)` (sama dengan ∀E di Sesi 7).

---

# 10. Unification dan Most General Unifier

**Unification** adalah proses mencari substitusi yang membuat dua ekspresi identik.

| Ekspresi 1 | Ekspresi 2 | MGU | Hasil |
|---|---|---|---|
| `Lulus(x)` | `Lulus(Dion)` | `{x/Dion}` | `Lulus(Dion)` |
| `Mengambil(Dion, x)` | `Mengambil(y, Logika)` | `{y/Dion, x/Logika}` | `Mengambil(Dion, Logika)` |
| `Kenal(Dion, x)` | `Kenal(y, Ibu(y))` | `{y/Dion, x/Ibu(Dion)}` | `Kenal(Dion, Ibu(Dion))` |
| `Mengambil(x, y)` | `Mengambil(Sari, z)` | `{x/Sari, y/z}` | `Mengambil(Sari, z)` |

## 10.1 Most General Unifier (MGU)

Untuk `Mengambil(x, y)` dan `Mengambil(Sari, z)`:
- `{x/Sari, y/z}` adalah **MGU**: hanya mengikat yang perlu.
- `{x/Sari, y/Logika, z/Logika}` juga unifier, tetapi terlalu spesifik.

MGU adalah unifier paling umum: setiap unifier lain dapat diperoleh dari MGU dengan substitusi tambahan.

## 10.2 Algoritma Unification Sederhana

1. Periksa simbol predikat dan jumlah argumen. Jika berbeda, gagal.
2. Bandingkan argumen dari kiri ke kanan.
3. Konstanta sama: lanjut. Konstanta berbeda: gagal.
4. Jika salah satu variabel, ikat ke term pasangannya, lalu terapkan ke sisa ekspresi.
5. Jika keduanya fungsi, fungsi harus sama, lalu unify argumennya secara rekursif.
6. Variabel tidak boleh diikat ke term yang memuat dirinya sendiri (occurs check).

## 10.3 Ketika Unification Gagal

| Ekspresi 1 | Ekspresi 2 | Alasan |
|---|---|---|
| `Hadir(Dion)` | `Hadir(Sari)` | Konstanta berbeda |
| `Lulus(x)` | `Hadir(x)` | Simbol predikat berbeda |
| `Mengambil(x, y)` | `Mengambil(Dion)` | Jumlah argumen berbeda |
| `Kenal(Dion, x)` | `Kenal(x, Sari)` | x harus Dion sekaligus Sari |
| `P(x)` | `P(Ibu(x))` | Occurs check |

**Standardizing apart:** variabel hanya berlaku di dalam klausanya. Sebelum dua klausa di-resolve, ganti nama variabel salah satunya agar tidak bentrok.

---

# 11. Resolution pada Predicate Logic

```
A ∨ P(t₁)        ¬P(t₂) ∨ B        θ = MGU(P(t₁), P(t₂))
---------------------------------------------------------
                    (A ∨ B)θ
```

## 11.1 Contoh: Relasi Keluarga

| Klausa | Isi | Asal |
|---|---|---|
| C1 | `¬Orangtua(x, y) ∨ ¬Orangtua(y, z) ∨ Eyang(x, z)` | Aturan eyang |
| C2 | `Orangtua(Budi, Andi)` | Fakta |
| C3 | `Orangtua(Andi, Citra)` | Fakta |
| C4 | `¬Eyang(Budi, Citra)` | Negasi tujuan |

| Klausa | Resolvent | Cara memperoleh |
|---|---|---|
| C5 | `¬Orangtua(Budi, y) ∨ ¬Orangtua(y, Citra)` | C4 + C1, MGU `{x/Budi, z/Citra}` |
| C6 | `¬Orangtua(Andi, Citra)` | C5 + C2, MGU `{y/Andi}` |
| C7 | `□` | C6 + C3 |

---

# 12. Penerapan dalam AI

## 12.1 Prolog

```prolog
orangtua(budi, andi).
orangtua(andi, citra).
eyang(X, Z) :- orangtua(X, Y), orangtua(Y, Z).

?- eyang(budi, citra).
true.

?- eyang(budi, Siapa).
Siapa = citra.
```

Prolog memakai **SLD-resolution** pada **Horn clause** (klausa dengan paling banyak satu literal positif).

| Klausa | Horn clause? | Bentuk Prolog |
|---|---|---|
| `¬P ∨ ¬Q ∨ R` | Ya | `r :- p, q.` |
| `Orangtua(Budi, Andi)` | Ya (fakta) | `orangtua(budi, andi).` |
| `¬Eyang(Budi, Citra)` | Ya (goal) | `?- eyang(budi, citra).` |
| `A ∨ B ∨ C` | Tidak | Tidak dapat ditulis langsung |

## 12.2 Penerapan Lain

- **SAT solver:** menerima CNF (format DIMACS); clause learning pada solver CDCL membentuk resolvent baru.
- **Automated theorem prover:** Vampire, E, dan Prover9 memakai resolution/superposition.
- **Knowledge base dan sistem pakar:** unification membuat satu aturan umum berlaku untuk banyak objek.

## 12.3 Batasan

- Logika proposisional: resolution selalu berhenti, tetapi jumlah klausa bisa meledak secara eksponensial.
- Logika predikat: jika kesimpulan mengikuti, `□` pasti ditemukan; jika tidak, pencarian bisa tidak berhenti (semi-decidable).

---

# 13. Aktivitas Pembelajaran: Logic Puzzle

## Problem-Based Learning

### Studi Kasus: Siapa Lupa Mematikan Proyektor?

Proyektor di lab menyala semalaman. Pelakunya salah satu dari Ani, Budi, atau Citra.

1. Jika Ani pelakunya, kunci ruangan ada pada Ani.
2. Kunci ruangan tidak ada pada Ani.
3. Jika Budi pelakunya, CCTV merekam Budi.
4. CCTV tidak merekam Budi.
5. Pelakunya Ani, Budi, atau Citra.

```
A = Ani pelakunya       K = Kunci ada pada Ani
B = Budi pelakunya      V = CCTV merekam Budi
C = Citra pelakunya
Tujuan: buktikan C
```

### Tugas Kelompok

1. Tulis setiap pernyataan sebagai formula proposisional.
2. Ubah ke bentuk klausa dan tambahkan negasi tujuan.
3. Lakukan resolution sampai memperoleh klausa kosong.
4. Tukar jawaban dengan kelompok lain dan periksa setiap resolvent.

### Contoh Penyelesaian

| Klausa | Isi | Asal |
|---|---|---|
| C1 | `¬A ∨ K` | Pernyataan 1 |
| C2 | `¬K` | Pernyataan 2 |
| C3 | `¬B ∨ V` | Pernyataan 3 |
| C4 | `¬V` | Pernyataan 4 |
| C5 | `A ∨ B ∨ C` | Pernyataan 5 |
| C6 | `¬C` | Negasi tujuan |
| C7 | `¬A` | C1 + C2 |
| C8 | `¬B` | C3 + C4 |
| C9 | `A ∨ B` | C5 + C6 |
| C10 | `B` | C9 + C7 |
| C11 | `□` | C10 + C8 |

### Tantangan MGU

| No | Ekspresi 1 | Ekspresi 2 | Jawaban |
|---|---|---|---|
| 1 | `Mengajar(x, Logika)` | `Mengajar(Rina, y)` | `{x/Rina, y/Logika}` |
| 2 | `Lulus(Dion, x)` | `Lulus(y, Nilai(y))` | `{y/Dion, x/Nilai(Dion)}` |
| 3 | `Teman(x, x)` | `Teman(Dion, Sari)` | Gagal |
| 4 | `Pinjam(x, Buku(x))` | `Pinjam(Sari, y)` | `{x/Sari, y/Buku(Sari)}` |
| 5 | `Q(x)` | `Q(Ayah(x))` | Gagal (occurs check) |

---

# 14. Kesalahan yang Perlu Dihindari

1. **Resolve dua pasang literal sekaligus.** `P ∨ Q` dan `¬P ∨ ¬Q` tidak menghasilkan `□`; resolvent yang benar adalah tautologi `Q ∨ ¬Q`.
2. **Lupa menegasikan tujuan.**
3. **Salah menerapkan De Morgan.** `¬(P ∧ Q)` adalah `¬P ∨ ¬Q`.
4. **Substitusi tidak diterapkan ke seluruh resolvent.**
5. **Variabel bernama sama di klausa berbeda** tanpa standardizing apart.
6. **Mengikat konstanta ke konstanta lain.**

---

# 15. Assessment

## A. Pemahaman Konsep

1. Apa yang dimaksud dengan automated theorem proving?
2. Apa perbedaan literal, klausa, dan klausa kosong?
3. Mengapa resolution membutuhkan formula dalam bentuk CNF?
4. Apa yang dimaksud dengan complementary literals dan resolvent?
5. Mengapa refutation menambahkan negasi tujuan?
6. Apa yang dimaksud dengan MGU?
7. Sebutkan tiga kondisi yang membuat unification gagal.
8. Bagaimana hubungan resolution dan unification dengan Prolog?

## B. Konversi CNF

Ubah formula berikut ke bentuk klausa:
1. `P → (Q ∨ R)`
2. `(P ∧ Q) → R`
3. `¬(P ∨ Q) → R`
4. `P ↔ Q`

## C. Resolution Refutation

Diketahui `P → Q`, `Q → R`, dan `P`. Buktikan `R` dengan resolution refutation.

## D. Unification dan Resolution Predikat

Diketahui:

```
∀x ((Mahasiswa(x) ∧ LunasUKT(x)) → BolehUjian(x))
Mahasiswa(Sari)
LunasUKT(Sari)
```

Buktikan `BolehUjian(Sari)` dengan resolution refutation. Tuliskan klausa, MGU, dan resolvent setiap langkah.

## E. Analisis Kesalahan

```
1. P ∨ Q      Premise
2. ¬P ∨ ¬Q    Premise
3. □          Resolve 1 dan 2
```

1. Apakah langkah tersebut valid?
2. Di mana kesalahannya?
3. Berikan interpretasi yang membuat kedua premis benar.

---

# 16. Rubrik Penilaian

| Aspek | Bobot |
|---|---:|
| Konversi formula ke CNF dan klausa | 20% |
| Ketepatan menentukan resolvent | 25% |
| Ketepatan menentukan MGU | 25% |
| Kelengkapan langkah refutation | 15% |
| Penjelasan hubungan dengan AI/Prolog | 15% |
| **Total** | **100%** |

---

# 17. Indikator Keberhasilan Pembelajaran

Mahasiswa dianggap memahami materi apabila mampu:

- Mengubah formula ke bentuk klausa tanpa mengubah maknanya.
- Menentukan resolvent dari dua klausa dengan benar.
- Menyusun resolution refutation sampai klausa kosong.
- Menentukan MGU dan mengenali unification yang gagal.
- Menerapkan MGU ke seluruh resolvent.
- Menjelaskan bagaimana Prolog memakai resolution dan unification.

---

# 18. Kesimpulan

Konsep utama:

1. **Automated theorem proving:** pembuktian kesimpulan oleh komputer.
2. **Klausa dan CNF:** bentuk input standar untuk resolution.
3. **Resolution:** satu aturan inferensi yang menghapus complementary literals.
4. **Refutation:** membuktikan α dengan menunjukkan `KB ∧ ¬α` kontradiktif.
5. **Unification:** mencari substitusi yang membuat dua ekspresi identik.
6. **MGU:** unifier paling umum yang tidak membuang informasi.

> Resolution mengubah pembuktian menjadi prosedur mekanis, dan unification memperluasnya ke logika predikat. Inilah jembatan dari logika di atas kertas ke penalaran komputer.

---

# 19. Transisi ke Sesi Berikutnya

Setelah memahami bagaimana komputer menarik kesimpulan, pertanyaan berikutnya adalah:

**Bagaimana pengetahuan dari dunia nyata disusun menjadi fakta dan aturan yang dapat diproses oleh mesin inferensi?**

Topik berikutnya:

**Sesi 10 — Representasi Pengetahuan Berbasis Logika**

Materi yang akan dipelajari:
- Knowledge representation.
- Knowledge base: fakta dan aturan.
- Representasi objek, atribut, dan relasi.
- Pengantar ontology.
- Kualitas representasi pengetahuan.
