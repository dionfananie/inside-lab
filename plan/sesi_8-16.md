# Materi Perkuliahan AI -- Computational Logic

## Sesi 9--16

Dokumen ini berisi daftar materi untuk sesi 9 sampai sesi 16 mata kuliah
**AI -- Computational Logic**. Materi disusun dengan asumsi mahasiswa
telah mempelajari Matematika Diskrit dan fundamental logika sampai Sesi
6, meliputi logika proposisional, tabel kebenaran, ekuivalensi, CNF/DNF,
aturan inferensi, aljabar Boolean, serta logika predikat.

Arah pembelajaran setelah UTS adalah membawa mahasiswa dari pemahaman
formal tentang logika menuju penerapannya dalam **knowledge
representation, automated reasoning, logic programming, dan sistem
berbasis pengetahuan**.

------------------------------------------------------------------------

# Sesi 9 --- Resolution dan Unification

## Tujuan Pembelajaran

Mahasiswa mampu menjelaskan dan menerapkan resolution serta unification
sebagai mekanisme penalaran otomatis dalam AI.

## Daftar Materi

1.  **Pengantar Automated Theorem Proving**
    -   Pengertian automated theorem proving.
    -   Peran logika dalam pembuktian otomatis.
    -   Perbedaan pembuktian manual dan otomatis.
    -   Hubungan resolution dengan automated reasoning.
2.  **Klausul dan Literal**
    -   Pengertian literal positif dan negatif.
    -   Pengertian clause/klausul.
    -   Representasi formula dalam bentuk Conjunctive Normal Form (CNF).
    -   Transformasi formula logika ke bentuk klausul.
3.  **Resolution pada Logika Proposisional**
    -   Prinsip dasar resolution.
    -   Complementary literals.
    -   Resolvent.
    -   Pembuktian dengan refutation atau pembuktian melalui
        kontradiksi.
    -   Contoh penerapan resolution.
4.  **Unification pada Logika Predikat**
    -   Pengertian unification.
    -   Term, konstanta, variabel, dan fungsi.
    -   Substitution atau substitusi.
    -   Most General Unifier (MGU).
    -   Contoh proses unification.
    -   Kondisi ketika dua ekspresi tidak dapat di-unify.
5.  **Penerapan Resolution dan Unification dalam AI**
    -   Mekanisme pencarian kesimpulan dari sekumpulan fakta dan aturan.
    -   Hubungan resolution dan unification dengan Prolog.
    -   Gambaran proses inferensi pada knowledge base.

## Aktivitas Pembelajaran

-   Logic puzzle: mahasiswa menyelesaikan kasus berdasarkan sekumpulan
    fakta dan aturan.
-   Latihan mengubah formula menjadi CNF dan clause.
-   Tantangan mencari resolvent dan MGU.

## Hasil Belajar

Mahasiswa dapat menunjukkan langkah resolution dan unification untuk
memperoleh atau membuktikan suatu kesimpulan.

------------------------------------------------------------------------

# Sesi 10 --- Representasi Pengetahuan Berbasis Logika

## Tujuan Pembelajaran

Mahasiswa mampu merepresentasikan pengetahuan dari suatu domain ke dalam
bentuk fakta, predikat, relasi, dan aturan logika.

## Daftar Materi

1.  **Pengantar Knowledge Representation**
    -   Pengertian knowledge representation.
    -   Mengapa AI membutuhkan representasi pengetahuan.
    -   Hubungan data, informasi, dan pengetahuan.
    -   Perbedaan representasi pengetahuan simbolik dan representasi
        berbasis data.
2.  **Knowledge Base**
    -   Pengertian knowledge base (KB).
    -   Komponen knowledge base.
    -   Fakta dan aturan.
    -   Perbedaan fakta dan aturan.
    -   Contoh knowledge base sederhana.
3.  **Representasi Fakta dan Relasi**
    -   Representasi objek menggunakan konstanta.
    -   Representasi atribut dan relasi menggunakan predikat.
    -   Relasi antarobjek.
    -   Penggunaan variabel dan kuantor.
    -   Contoh representasi domain universitas, perpustakaan, dan
        e-commerce.
4.  **Representasi Aturan**
    -   Aturan IF--THEN.
    -   Representasi aturan menggunakan implikasi.
    -   Aturan dengan beberapa kondisi.
    -   Aturan dengan kuantor.
    -   Kombinasi fakta dan aturan.
5.  **Pengantar Ontology**
    -   Pengertian ontology dalam AI.
    -   Konsep, kategori, properti, dan relasi.
    -   Hierarki kelas dan relasi antarentitas.
    -   Perbedaan sederhana antara ontology dan knowledge base.
6.  **Kualitas Representasi Pengetahuan**
    -   Konsistensi fakta dan aturan.
    -   Kelengkapan pengetahuan.
    -   Ambiguitas dalam aturan.
    -   Konflik antaraturan.

## Aktivitas Pembelajaran

-   Build Your Own Knowledge Base.
-   Setiap kelompok memilih satu domain, misalnya perpustakaan,
    universitas, atau toko online.
-   Mahasiswa mengubah deskripsi kasus menjadi facts, predicates, dan
    rules.

## Hasil Belajar

Mahasiswa menghasilkan knowledge base sederhana yang merepresentasikan
suatu domain secara logis.

------------------------------------------------------------------------

# Sesi 11 --- Automated Reasoning dan Logic Programming (Prolog)

## Tujuan Pembelajaran

Mahasiswa mampu menjelaskan mekanisme automated reasoning dan membuat
program logika sederhana menggunakan Prolog.

## Daftar Materi

1.  **Pengantar Logic Programming**
    -   Pengertian logic programming.
    -   Hubungan logic programming dengan computational logic.
    -   Perbedaan pendekatan imperatif dan deklaratif.
    -   Gambaran bahasa Prolog.
2.  **Struktur Program Prolog**
    -   Facts.
    -   Rules.
    -   Queries.
    -   Predicates dan arguments.
    -   Variabel dan konstanta.
    -   Sintaks dasar Prolog.
3.  **Unification dalam Prolog**
    -   Cara Prolog mencocokkan query dengan fakta dan aturan.
    -   Substitusi variabel.
    -   Contoh query dengan variabel.
    -   Hubungan unification dengan materi Sesi 9.
4.  **Resolution dan Proses Inferensi**
    -   Gambaran SLD-resolution.
    -   Backward reasoning dalam Prolog.
    -   Goal dan subgoal.
    -   Proses pencarian jawaban.
    -   Backtracking.
5.  **Membuat Program Prolog Sederhana**
    -   Membuat facts dan rules.
    -   Menjalankan query.
    -   Membuat relasi keluarga atau relasi akademik.
    -   Membuat aturan kelayakan sederhana.
    -   Membaca dan menjelaskan hasil query.
6.  **Batasan Logic Programming**
    -   Ketergantungan pada fakta dan aturan yang tersedia.
    -   Perilaku ketika tidak ada fakta yang cocok.
    -   Pentingnya urutan aturan dan strategi pencarian.
    -   Perbedaan closed-world assumption dan open-world assumption
        secara pengantar.

## Aktivitas Pembelajaran

-   Let the Computer Reason.
-   Mahasiswa menjalankan program Prolog dari template.
-   Mahasiswa menambahkan fakta dan aturan, lalu menguji query.
-   Diskusi bagaimana komputer memperoleh jawaban.

## Hasil Belajar

Mahasiswa dapat membuat dan menjalankan program Prolog sederhana yang
melakukan inferensi berdasarkan fakta dan aturan.

------------------------------------------------------------------------

# Sesi 12 --- Logika dalam Knowledge-Based Systems

## Tujuan Pembelajaran

Mahasiswa mampu menjelaskan arsitektur knowledge-based system dan
menerapkan aturan logika untuk menghasilkan keputusan atau rekomendasi.

## Daftar Materi

1.  **Pengantar Knowledge-Based Systems**
    -   Pengertian knowledge-based system (KBS).
    -   Hubungan KBS dengan symbolic AI.
    -   Perbedaan knowledge-based system dan sistem berbasis database.
    -   Contoh penerapan knowledge-based system.
2.  **Arsitektur Knowledge-Based System**
    -   Knowledge base.
    -   Inference engine.
    -   User interface.
    -   Working memory atau fakta sementara.
    -   Penjelasan hubungan antarkomponen.
3.  **Inference Engine**
    -   Fungsi inference engine.
    -   Forward chaining.
    -   Backward chaining.
    -   Perbandingan forward chaining dan backward chaining.
    -   Pemilihan strategi inferensi berdasarkan masalah.
4.  **Rule-Based System**
    -   Representasi aturan IF--THEN.
    -   Evaluasi kondisi aturan.
    -   Aktivasi aturan.
    -   Prioritas aturan.
    -   Konflik antaraturan.
    -   Penanganan kondisi yang tidak tercakup aturan.
5.  **Expert System**
    -   Pengertian expert system.
    -   Komponen expert system.
    -   Peran domain knowledge dan knowledge engineer.
    -   Contoh penggunaan expert system.
    -   Kelebihan dan keterbatasan expert system.
6.  **Penjelasan Keputusan**
    -   Menelusuri fakta dan aturan yang menghasilkan keputusan.
    -   Justifikasi hasil inferensi.
    -   Explainability pada sistem berbasis aturan.

## Aktivitas Pembelajaran

-   Build an Expert System.
-   Kelompok membuat prototype sistem rekomendasi jurusan, kelayakan
    beasiswa, atau peminjaman buku.
-   Sistem menerima input, mengevaluasi aturan, dan menampilkan hasil
    beserta alasannya.

## Hasil Belajar

Mahasiswa mampu menjelaskan arsitektur KBS dan membuat prototype
sederhana berbasis aturan logika.

------------------------------------------------------------------------

# Sesi 13 --- Evaluasi Penerapan Logika Komputasi pada AI

## Tujuan Pembelajaran

Mahasiswa mampu mengevaluasi penggunaan computational logic dalam sistem
AI, termasuk kekuatan, keterbatasan, konsistensi, dan kemampuan
menjelaskan keputusan.

## Daftar Materi

1.  **Symbolic AI**
    -   Pengertian symbolic AI.
    -   Representasi simbol, fakta, dan aturan.
    -   Proses reasoning berbasis simbol.
    -   Contoh penerapan symbolic AI.
2.  **Perbandingan Pendekatan AI**
    -   Rule-based system.
    -   Knowledge-based system.
    -   Machine learning.
    -   Large Language Model (LLM).
    -   Perbedaan sumber pengetahuan dan mekanisme pengambilan
        keputusan.
3.  **Kekuatan dan Keterbatasan Sistem Berbasis Logika**
    -   Konsistensi aturan.
    -   Transparansi dan traceability.
    -   Kemudahan audit.
    -   Ketergantungan pada pengetahuan yang dimasukkan.
    -   Kesulitan menangani ketidakpastian dan konteks yang tidak
        terdefinisi.
4.  **Evaluasi Knowledge Base dan Rule Base**
    -   Ketepatan fakta.
    -   Kelengkapan aturan.
    -   Konsistensi aturan.
    -   Redundansi aturan.
    -   Konflik dan ambiguitas.
    -   Dampak kesalahan representasi terhadap keputusan.
5.  **Evaluasi Hasil Reasoning**
    -   Ketepatan kesimpulan.
    -   Konsistensi hasil untuk input yang sama.
    -   Pengujian kasus normal dan edge cases.
    -   False positive dan false negative dalam konteks sistem
        keputusan.
    -   Keterlacakan proses inferensi.
6.  **Hybrid AI**
    -   Pengertian pendekatan hybrid AI.
    -   Menggabungkan pendekatan simbolik dan machine learning.
    -   Gambaran penggunaan aturan untuk memvalidasi atau membatasi
        keluaran model AI.
    -   Contoh sederhana penerapan hybrid AI.

## Aktivitas Pembelajaran

-   AI Face-Off: Rules vs LLM.
-   Mahasiswa membandingkan pendekatan rule-based dan LLM untuk satu
    kasus.
-   Kelompok menguji beberapa input, mencatat hasil, lalu mengevaluasi
    kelebihan dan keterbatasannya.
-   Kesimpulan harus didukung hasil pengujian, bukan hanya opini.

## Hasil Belajar

Mahasiswa dapat mengevaluasi kapan pendekatan berbasis logika sesuai
digunakan dan kapan pendekatan lain lebih tepat.

------------------------------------------------------------------------

# Sesi 14 --- Perancangan Solusi Penalaran Logis

## Tujuan Pembelajaran

Mahasiswa mampu merancang solusi sederhana yang menggunakan representasi
pengetahuan dan proses penalaran logis untuk menyelesaikan masalah.

## Daftar Materi

1.  **Identifikasi Masalah**
    -   Menentukan masalah dan tujuan sistem.
    -   Mengidentifikasi pengguna dan kebutuhan.
    -   Menentukan ruang lingkup sistem.
    -   Menentukan input dan output.
2.  **Analisis Pengetahuan**
    -   Mengidentifikasi objek dan entitas.
    -   Mengidentifikasi fakta.
    -   Mengidentifikasi relasi.
    -   Mengidentifikasi aturan dan batasan.
    -   Menentukan asumsi sistem.
3.  **Formalisasi Logika**
    -   Menentukan simbol dan predikat.
    -   Merepresentasikan fakta.
    -   Merepresentasikan aturan.
    -   Menggunakan kuantor jika diperlukan.
    -   Memeriksa konsistensi formula.
4.  **Perancangan Knowledge Base**
    -   Menyusun fakta dan aturan.
    -   Mengelompokkan pengetahuan berdasarkan domain.
    -   Menghindari aturan yang ambigu dan bertentangan.
    -   Menentukan cara memperbarui pengetahuan.
5.  **Perancangan Mekanisme Reasoning**
    -   Memilih forward chaining atau backward chaining.
    -   Menentukan proses evaluasi aturan.
    -   Menentukan cara menghasilkan kesimpulan.
    -   Menentukan cara menjelaskan hasil keputusan.
6.  **Implementasi Prototype**
    -   Implementasi menggunakan Prolog atau bahasa pemrograman
        sederhana.
    -   Input pengguna.
    -   Evaluasi aturan.
    -   Output keputusan atau rekomendasi.
    -   Menampilkan alasan di balik keputusan.
7.  **Pengujian dan Evaluasi**
    -   Menyusun test cases.
    -   Menguji kondisi normal.
    -   Menguji edge cases.
    -   Menguji aturan yang bertentangan.
    -   Mengevaluasi ketepatan hasil.

## Aktivitas Pembelajaran

-   AI Product Hackathon.
-   Kelompok mengembangkan prototype expert system atau solusi reasoning
    berbasis logika.
-   Dosen berperan sebagai fasilitator dan reviewer desain.

## Hasil Belajar

Mahasiswa memiliki rancangan dan prototype awal solusi penalaran logis
untuk suatu masalah.

------------------------------------------------------------------------

# Sesi 15 --- Presentasi Proyek Computational Logic

## Tujuan Pembelajaran

Mahasiswa mampu mempresentasikan, mendemonstrasikan, dan
mempertanggungjawabkan solusi penalaran logis yang telah dirancang.

## Daftar Materi

1.  **Struktur Presentasi Proyek**
    -   Latar belakang masalah.
    -   Tujuan dan ruang lingkup sistem.
    -   Pengguna dan kebutuhan sistem.
    -   Solusi yang diusulkan.
2.  **Penjelasan Representasi Pengetahuan**
    -   Fakta yang digunakan.
    -   Predikat dan relasi.
    -   Aturan logika.
    -   Knowledge base.
    -   Asumsi dan batasan.
3.  **Penjelasan Mekanisme Reasoning**
    -   Strategi inferensi.
    -   Alur proses penalaran.
    -   Contoh proses dari input hingga kesimpulan.
    -   Penjelasan mengapa sistem menghasilkan keputusan tertentu.
4.  **Demonstrasi Prototype**
    -   Menjalankan sistem.
    -   Menguji beberapa skenario.
    -   Menunjukkan hasil yang diharapkan.
    -   Menunjukkan penanganan edge cases.
5.  **Evaluasi dan Keterbatasan**
    -   Ketepatan hasil.
    -   Konsistensi aturan.
    -   Kasus yang belum dapat ditangani.
    -   Potensi pengembangan.
6.  **Peer Review dan Diskusi**
    -   Memberikan pertanyaan kritis.
    -   Mengidentifikasi kelemahan aturan.
    -   Menilai kualitas reasoning.
    -   Memberikan saran perbaikan.

## Aktivitas Pembelajaran

-   Project Demo.
-   Peer Review.
-   Tanya jawab dan pembelaan desain.
-   Refleksi pembelajaran.

## Hasil Belajar



Mahasiswa dapat menjelaskan dan mempertanggungjawabkan rancangan sistem,
representasi logika, serta proses reasoning yang dibuat.

------------------------------------------------------------------------

# Sesi 16 --- Ujian Akhir Semester (UAS)

## Tujuan Evaluasi

Mengukur kemampuan mahasiswa dalam memahami, menerapkan, dan
mengevaluasi computational logic dalam konteks Artificial Intelligence.

## Cakupan Materi

1.  Resolution dan unification.
2.  Knowledge representation.
3.  Knowledge base: facts, predicates, dan rules.
4.  Automated reasoning.
5.  Logic programming dan dasar Prolog.
6.  Forward chaining dan backward chaining.
7.  Knowledge-based systems dan expert systems.
8.  Symbolic AI dan perbandingannya dengan pendekatan AI lain.
9.  Evaluasi kualitas aturan dan hasil reasoning.
10. Perancangan solusi penalaran logis.

## Alternatif Bentuk UAS

**Alternatif A --- Ujian tertulis** - Analisis kasus. - Representasi
fakta dan aturan. - Penyelesaian soal resolution dan unification. -
Analisis proses reasoning. - Evaluasi hasil keputusan sistem.

**Alternatif B --- Evaluasi proyek** - Demonstrasi prototype. -
Penjelasan representasi pengetahuan. - Pembuktian proses reasoning. -
Pengujian skenario. - Tanya jawab individual.

**Alternatif C --- Kombinasi** - Ujian tertulis individual untuk
mengukur pemahaman konsep. - Evaluasi proyek kelompok untuk mengukur
kemampuan merancang solusi. - Tanya jawab individual untuk memastikan
setiap anggota memahami proyek.

## Hasil Belajar

Mahasiswa mampu menghubungkan konsep logika formal dengan implementasi
dan evaluasi sistem AI berbasis pengetahuan.

------------------------------------------------------------------------

# Rangkuman Alur Pembelajaran Sesi 9--16

  ------------------------------------------------------------------------------
  Sesi              Topik             Fokus Kompetensi         Aktivitas Utama
  ----------------- ----------------- ------------------------ -----------------
  9                 Resolution dan    Melakukan inferensi dan  Logic Puzzle
                    Unification       pencocokan ekspresi      
                                      logika                   

  10                Knowledge         Merepresentasikan fakta, Build a Knowledge
                    Representation    relasi, dan aturan       Base

  11                Automated         Menjalankan reasoning    Let the Computer
                    Reasoning dan     menggunakan program      Reason
                    Prolog            logika                   

  12                Knowledge-Based   Merancang sistem         Build an Expert
                    Systems           keputusan berbasis       System
                                      aturan                   

  13                Evaluasi          Mengevaluasi pendekatan  Rules vs LLM
                    Computational     simbolik dan pendekatan  
                    Logic pada AI     AI lain                  

  14                Perancangan       Merancang dan membangun  AI Product
                    Solusi Penalaran  prototype                Hackathon
                    Logis                                      

  15                Presentasi Proyek Menjelaskan dan          Project Demo &
                                      mempertanggungjawabkan   Peer Review
                                      solusi                   

  16                UAS               Mengevaluasi penguasaan  Ujian atau
                                      konsep dan penerapannya  evaluasi proyek
  ------------------------------------------------------------------------------

## Benang Merah Pembelajaran

Urutan materi dirancang agar mahasiswa bergerak melalui tahapan berikut:

1.  **Reasoning:** memahami bagaimana kesimpulan dapat diperoleh dari
    fakta dan aturan.
2.  **Representation:** mengubah pengetahuan dunia nyata menjadi
    representasi logis.
3.  **Automation:** menggunakan komputer untuk menjalankan proses
    penalaran.
4.  **Application:** membangun sistem berbasis pengetahuan yang dapat
    mengambil keputusan.
5.  **Evaluation:** menguji dan mengevaluasi kualitas keputusan sistem
    AI.
6.  **Design:** merancang solusi penalaran logis untuk masalah nyata.

Dengan alur ini, mahasiswa tidak hanya mempelajari logika sebagai simbol
dan formula matematika, tetapi juga memahami bagaimana computational
logic menjadi salah satu fondasi pendekatan Artificial Intelligence.
