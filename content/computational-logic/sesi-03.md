---
course: computational-logic
session: 3
title: Truth Table & Evaluasi Logika
label: "SESI 03 · TRUTH TABLES, LOGICAL EVALUATION & WELL-FORMED FORMULA"
summary: >-
  Pelajari cara mengevaluasi formula secara sistematis melalui seluruh
  kombinasi nilai kebenaran, mengenali formula yang valid secara
  sintaksis, dan mengklasifikasikan formula berdasarkan hasilnya.
progress: "SESI 03 / 07"
meta:
  - { icon: BookOpen, text: "10 tujuan belajar" }
  - { icon: Lightbulb, text: "2ⁿ kombinasi" }
  - { icon: CheckCircle2, text: "10 soal knowledge check" }
prev: /computational-logic/session/2
next:
  href: /computational-logic/session/4
  note: Lanjut ke Logical Equivalence, Logical Consequence & Validity.
status: published
---

## Tujuan belajar {#tujuan}

:::objectives
1. Menjelaskan pengertian Truth Table dan fungsinya dalam logika formal.
2. Menentukan jumlah kombinasi nilai kebenaran dari sejumlah proposisi.
3. Membuat Truth Table untuk formula dengan satu, dua, dan tiga proposisi.
4. Mengevaluasi formula kompleks menggunakan Logical Connectives.
5. Memahami operator precedence dan penggunaan parentheses.
6. Menjelaskan pengertian Well-Formed Formula (WFF).
7. Membedakan formula yang valid dan tidak valid secara sintaksis.
8. Mengidentifikasi Tautology, Contradiction, dan Contingency.
9. Menjelaskan bagaimana komputer mengevaluasi formula logika.
10. Mengimplementasikan evaluasi logika sederhana menggunakan program.
:::

## Review sesi sebelumnya {#review toc="Review sesi 2"}

Pada Sesi 2 kita mempelajari lima operator logika utama:

:::table{caption="Lima operator logika utama"}
| Simbol | Nama | Makna |
|---|---|---|
| ¬ | Negation | NOT |
| ∧ | Conjunction | AND |
| ∨ | Disjunction | OR |
| → | Implication | IF...THEN |
| ↔ | Biconditional | IF AND ONLY IF |
:::

:::callout{title="Pertanyaan"}
Jika P dan Q memiliki nilai kebenaran yang berbeda-beda, bagaimana
kita menentukan hasil formula? Bagaimana jika terdapat tiga
proposisi? Jawabannya adalah Truth Table.
:::

## Apa itu truth table? {#apa-itu-truth-table}

**Truth Table** adalah metode untuk menunjukkan seluruh
kemungkinan kombinasi nilai kebenaran proposisi dan hasil evaluasi
formula. Dengan truth table kita dapat memeriksa setiap kemungkinan
secara terstruktur, tanpa menebak.

### Mengapa penting?

Dengan formula `(P ∧ Q) → R`, truth table membantu menjawab:

- Kapan formula bernilai TRUE?
- Kapan formula bernilai FALSE?
- Apakah formula selalu TRUE atau selalu FALSE?
- Apakah ada kombinasi yang membuat formula TRUE?

## Cara menentukan jumlah kombinasi {#kombinasi toc="Jumlah kombinasi"}

Jika terdapat n proposisi atomik, jumlah kombinasi nilai kebenaran
adalah `2ⁿ`.

:::table{caption="Jumlah kombinasi berdasarkan jumlah proposisi"}
| Jumlah proposisi | Perhitungan | Kombinasi |
|---|---|---|
| 1 | 2¹ | 2 |
| 2 | 2² | 4 |
| 3 | 2³ | 8 |
| 4 | 2⁴ | 16 |
| 5 | 2⁵ | 32 |
| 6 | 2⁶ | 64 |
:::

Setiap proposisi memiliki dua nilai (TRUE/FALSE), sehingga kombinasi
dikali dua untuk setiap proposisi tambahan.

:::example
Tiga proposisi P, Q, R menghasilkan 8 kombinasi. Pola kolom: P berubah tiap 4 baris, Q tiap 2 baris, R tiap 1 baris.
:::

## Truth table untuk logical connectives {#truth-table-connectives toc="Truth table operator"}

Lengkapi setiap truth table: nilai P dan Q sudah diberikan, pilih
TRUE atau FALSE pada kolom formula di setiap baris. Jawaban langsung
dicek. Jika ragu, tekan Tampilkan jawaban.

:::box
### Negation (NOT)

`¬P`

```widget TruthTableQuiz
caption: Truth table Negation (NOT)
description: Negation membalik nilai kebenaran proposisi.
headers: ["P", "¬P"]
rows:
  - [T, F]
  - [F, T]
```
:::

:::box
### Conjunction (AND)

`P ∧ Q`

```widget TruthTableQuiz
caption: Truth table Conjunction (AND)
description: AND bernilai TRUE hanya jika kedua proposisi bernilai TRUE.
headers: ["P", "Q", "P ∧ Q"]
rows:
  - [T, T, T]
  - [T, F, F]
  - [F, T, F]
  - [F, F, F]
```
:::

:::box
### Disjunction (OR)

`P ∨ Q`

```widget TruthTableQuiz
caption: Truth table Disjunction (OR)
description: OR bernilai TRUE jika minimal satu proposisi bernilai TRUE.
headers: ["P", "Q", "P ∨ Q"]
rows:
  - [T, T, T]
  - [T, F, T]
  - [F, T, T]
  - [F, F, F]
```
:::

:::box
### Implication

`P → Q`

```widget TruthTableQuiz
caption: Truth table Implication
description: Implikasi bernilai FALSE hanya ketika P TRUE dan Q FALSE.
headers: ["P", "Q", "P → Q"]
rows:
  - [T, T, T]
  - [T, F, F]
  - [F, T, T]
  - [F, F, T]
```
:::

:::box
### Biconditional

`P ↔ Q`

```widget TruthTableQuiz
caption: Truth table Biconditional
description: Biconditional bernilai TRUE ketika P dan Q memiliki nilai kebenaran yang sama.
headers: ["P", "Q", "P ↔ Q"]
rows:
  - [T, T, T]
  - [T, F, F]
  - [F, T, F]
  - [F, F, T]
```
:::

## Mengevaluasi formula kompleks {#formula-kompleks toc="Evaluasi kompleks"}

Formula kompleks seperti `(P ∧ Q) → R` dievaluasi dengan
memecahnya menjadi bagian dalam kurung terlebih dahulu, lalu hasil
implikasi.

```widget TruthTable
caption: Truth table (P ∧ Q) → R
description: Formula hanya bernilai FALSE pada baris ketika P TRUE, Q TRUE, dan R FALSE.
headers: ["P", "Q", "R", "P ∧ Q", "(P ∧ Q) → R"]
rows:
  - [T, T, T, T, T]
  - [T, T, F, T, F]
  - [T, F, T, F, T]
  - [T, F, F, F, T]
  - [F, T, T, F, T]
  - [F, T, F, F, T]
  - [F, F, T, F, T]
  - [F, F, F, F, T]
```

:::example
Baris kedua (P=T, Q=T, R=F): P ∧ Q = TRUE, lalu TRUE → FALSE = FALSE.
:::

## Operator precedence & parentheses {#precedence toc="Precedence & parentheses"}

Operator precedence menentukan operator mana yang dievaluasi lebih
dahulu ketika tidak ada tanda kurung yang cukup.

:::table{caption="Urutan operator precedence"}
| Prioritas | Operator | Simbol |
|---|---|---|
| 1 | Negation | ¬ |
| 2 | Conjunction | ∧ |
| 3 | Disjunction | ∨ |
| 4 | Implication | → |
| 5 | Biconditional | ↔ |
:::

Dengan precedence di atas, `P ∨ Q ∧ R` diinterpretasikan
sebagai `P ∨ (Q ∧ R)`, bukan `(P ∨ Q) ∧ R`.

```js
const resultA = p || (q && r);
const resultB = (p || q) && r;
```

Parentheses membantu memastikan maksud programmer direpresentasikan
dengan benar.

## Well-formed formula (WFF) {#wff toc="Well-formed formula"}

**WFF** adalah formula yang dibentuk sesuai aturan
syntax. Aturan pembentukannya bersifat rekursif.

1. Setiap proposisi atomik (P, Q, R) adalah WFF.
2. Jika P adalah WFF, maka ¬P adalah WFF.
3. Jika P dan Q adalah WFF, maka (P ∧ Q), (P ∨ Q), (P → Q), dan (P ↔ Q) adalah WFF.

### Contoh WFF

```text
P
¬P
(P ∧ Q)
(P ∨ Q)
(P → Q)
(P ∧ Q) → R
¬(P ∨ Q)
(P → Q) ∧ (Q → R)
```

### Contoh bukan WFF

```text
∧ P Q
P →
→ P Q
P ∧
(P ∧ Q
¬ ∧ P
```

:::callout{title="WFF tidak menentukan kebenaran"}
Formula yang syntax-nya valid belum tentu bernilai TRUE. WFF
menjawab struktur, sedangkan truth table menjawab nilai kebenaran.
:::

## Tautology, contradiction, dan contingency {#klasifikasi toc="Tautology, contradiction, contingency"}

Truth table dapat mengklasifikasikan formula menjadi tiga kategori.

### Tautology

Formula yang selalu bernilai TRUE, contoh `P ∨ ¬P`.

### Contradiction

Formula yang selalu bernilai FALSE, contoh `P ∧ ¬P`.

### Contingency

Formula yang kadang TRUE dan kadang FALSE, contoh `P ∧ Q`.

:::table{caption="Perbandingan klasifikasi formula"}
| Kategori | Karakteristik | Contoh |
|---|---|---|
| Tautology | Selalu TRUE | P ∨ ¬P |
| Contradiction | Selalu FALSE | P ∧ ¬P |
| Contingency | Bisa TRUE dan FALSE | P ∧ Q |
:::

Klasifikasi ini berguna untuk memeriksa konsistensi aturan,
menemukan kondisi mustahil, dan menganalisis constraint SAT Solver.

## Satisfiable & unsatisfiable {#satisfiable}

Formula **satisfiable** jika ada minimal satu
interpretasi yang membuatnya TRUE. Formula
**unsatisfiable** jika tidak ada assignment yang
membuatnya TRUE.

:::table{caption="Hubungan satisfiable dengan klasifikasi"}
| Kategori | Satisfiable? |
|---|---|
| Tautology | Ya |
| Contradiction | Tidak |
| Contingency | Ya |
:::

Satisfiable tidak berarti selalu benar; konsep ini menjadi fondasi
untuk mempelajari SAT Solver.

## Dari truth table ke komputer {#komputer toc="Truth table ke komputer"}

Komputer membuat truth table secara otomatis lewat tiga langkah.
Berikut ini versi pseudocode yang mudah dibaca tanpa perlu paham
bahasa pemrograman.

### Langkah 1 — Menghasilkan semua kombinasi

```text
Untuk setiap proposisi (misalnya P, Q, R):

  1. Hitung jumlah kombinasi:
     jumlah = 2 pangkat (banyaknya proposisi)

  2. Untuk angka 0 sampai (jumlah - 1):
     - Ubah angka tersebut menjadi deretan bit (0/1).
     - 0 berarti FALSE, 1 berarti TRUE.
     - Petakan setiap proposisi ke bit yang sesuai.
     - Simpan sebagai satu baris kombinasi.

Contoh:
  P, Q → 4 kombinasi (00, 01, 10, 11)
```

### Langkah 2 — Mengevaluasi formula

```text
Untuk setiap baris kombinasi, evaluasi formula
(P ∧ Q) → R dengan urutan:

  1. Hitung bagian dalam kurung dahulu:
     P ∧ Q = TRUE hanya jika P DAN Q sama-sama TRUE.

  2. Hitung implikasi:
     (P ∧ Q) → R bernilai FALSE HANYA JIKA
     (P ∧ Q) = TRUE dan R = FALSE.
     Selain itu hasilnya TRUE.

  3. Simpan hasil evaluasi pada baris tersebut.
```

### Langkah 3 — Mengklasifikasikan formula

```text
Setelah semua baris selesai dievaluasi:

  Jika SEMUA hasil = TRUE  → TAUTOLOGY
  Jika SEMUA hasil = FALSE → CONTRADICTION
  Jika hasilnya campuran   → CONTINGENCY
     (ada yang TRUE dan ada yang FALSE)
```

Jumlah baris truth table bertambah secara eksponensial (2ⁿ).
Untuk formula kecil ini efisien, tetapi formula besar lebih baik
memakai SAT Solver.

## Mini case study: validasi sistem registrasi {#case-study toc="Mini case study"}

Aturan: “Pengguna dapat registrasi jika memiliki email atau nomor
telepon, dan belum terdaftar.” Formula: `(P ∨ Q) ∧ ¬R`.

```widget TruthTable
caption: Truth table sistem registrasi
description: Registrasi diizinkan (kolom terakhir TRUE) hanya ketika minimal satu kontak tersedia dan pengguna belum terdaftar.
headers: ["P", "Q", "R", "P ∨ Q", "¬R", "(P ∨ Q) ∧ ¬R"]
rows:
  - [T, T, T, T, F, F]
  - [T, T, F, T, T, T]
  - [T, F, T, T, F, F]
  - [T, F, F, T, T, T]
  - [F, T, T, T, F, F]
  - [F, T, F, T, T, T]
  - [F, F, T, F, F, F]
  - [F, F, F, F, T, F]
```

```js
function canRegister({ hasEmail, hasPhone, isRegistered }) {
  return (hasEmail || hasPhone) && !isRegistered;
}
```

## Kesalahan umum {#kesalahan}

:::cards{label="KESALAHAN"}
### Tidak memeriksa seluruh kombinasi

Dengan tiga proposisi harus ada 2³ = 8 baris, bukan 4.

### Salah mengevaluasi implication

P → Q hanya FALSE ketika P TRUE dan Q FALSE, bukan ketika P dan Q berbeda.

### Mengabaikan parentheses

P ∨ (Q ∧ R) berbeda struktur dengan (P ∨ Q) ∧ R.

### Menganggap WFF berarti TRUE

WFF hanya berarti syntax valid; P ∧ Q bisa bernilai FALSE.

### Menganggap satisfiable sama dengan tautology

Satisfiable cukup ada satu assignment TRUE; tautology harus selalu TRUE.
:::

## Kesimpulan sesi 3 {#kesimpulan toc="Kesimpulan"}

Truth table mengevaluasi formula dari seluruh kombinasi nilai
kebenaran. Dengan n proposisi, ada 2ⁿ kombinasi. WFF adalah formula
yang valid secara syntax, tetapi tidak selalu bernilai TRUE.

Formula diklasifikasikan menjadi tautology, contradiction, atau
contingency. Konsep satisfiable menjadi dasar SAT Solver, dan
komputer dapat membangun truth table secara otomatis.

## Knowledge check {#knowledge-check variant="knowledge"}

Uji pemahamanmu langsung di halaman ini. Kerjakan 8 soal pilihan
ganda — setiap jawaban langsung dicek benar atau salah — lalu
lengkapi 1 soal esai sebelum submit.

```widget KnowledgeCheck
session: 3
```
