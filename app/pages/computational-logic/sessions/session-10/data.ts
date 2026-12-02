export const sessionTenSections = [
  { id: "tujuan", label: "Tujuan belajar" },
  { id: "review", label: "Dari penalaran ke representasi" },
  { id: "knowledge-representation", label: "Knowledge representation" },
  { id: "data-informasi", label: "Data, informasi, pengetahuan" },
  { id: "simbolik-vs-data", label: "Simbolik vs berbasis data" },
  { id: "knowledge-base", label: "Knowledge base" },
  { id: "fakta-relasi", label: "Fakta & relasi" },
  { id: "aturan", label: "Representasi aturan" },
  { id: "ontology", label: "Pengantar ontology" },
  { id: "kualitas", label: "Kualitas representasi" },
  { id: "langkah", label: "Langkah membangun KB" },
  { id: "aktivitas", label: "Aktivitas: Build Your Own KB" },
  { id: "kesalahan", label: "Kesalahan umum" },
  { id: "kesimpulan", label: "Kesimpulan" },
  { id: "knowledge-check", label: "Knowledge check" },
];

export const sessionTenObjectives = [
  "Menjelaskan pengertian knowledge representation dan alasan AI membutuhkannya.",
  "Membedakan data, informasi, dan pengetahuan.",
  "Membedakan representasi pengetahuan simbolik dan representasi berbasis data.",
  "Menjelaskan pengertian dan komponen knowledge base.",
  "Membedakan fakta dan aturan.",
  "Merepresentasikan objek, atribut, dan relasi dengan konstanta dan predikat.",
  "Menulis aturan IF–THEN sebagai implikasi dengan satu atau beberapa kondisi dan kuantor.",
  "Menjelaskan konsep, kategori, properti, relasi, dan hierarki kelas pada ontology.",
  "Membedakan ontology dan knowledge base.",
  "Menilai konsistensi, kelengkapan, ambiguitas, dan konflik dalam sebuah knowledge base.",
];

export const krCriteria = [
  { title: "Ekspresif", description: "Mampu menyatakan hal-hal penting dari domain, termasuk objek, sifat, dan hubungan." },
  { title: "Presisi", description: "Setiap simbol memiliki satu makna yang jelas sehingga tidak ditafsirkan berbeda." },
  { title: "Dapat diproses", description: "Mesin inferensi dapat menarik kesimpulan dari representasi tersebut." },
  { title: "Mudah dipelihara", description: "Fakta dan aturan dapat ditambah atau diubah tanpa merombak seluruh sistem." },
];

export const dataInfoKnowledge = [
  ["Data", "B03, Dion, 2026-11-27", "Simbol atau angka mentah tanpa konteks."],
  ["Informasi", "Dion meminjam B03 dengan batas kembali 27 November 2026", "Data yang diberi konteks dan makna. Biasanya menjadi fakta."],
  ["Pengetahuan", "Jika buku dikembalikan melewati batas, anggota dikenai denda", "Aturan umum untuk menarik kesimpulan baru. Biasanya menjadi aturan."],
];

export const symbolicVsData = [
  ["Bentuk pengetahuan", "Eksplisit: fakta dan aturan", "Implisit: bobot atau parameter model"],
  ["Sumber", "Ditulis manusia atau pakar", "Dipelajari dari contoh data"],
  ["Penjelasan keputusan", "Dapat dilacak langkah demi langkah", "Sulit dijelaskan"],
  ["Kekuatan", "Aturan tegas, audit, konsistensi", "Pola rumit, persepsi gambar, suara, dan teks"],
  ["Kelemahan", "Sulit menangani ketidakpastian dan pengecualian", "Butuh banyak data, bisa salah tanpa alasan jelas"],
];

export const kbComponents = [
  { title: "Fakta", description: "Pernyataan yang dianggap benar tentang objek tertentu, misalnya Anggota(Sari)." },
  { title: "Aturan", description: "Pernyataan umum yang menghubungkan kondisi dengan kesimpulan, misalnya ∀x (Novel(x) → Buku(x))." },
  { title: "Kosakata", description: "Daftar konstanta dan predikat beserta arti dan urutan argumennya." },
];

export const factVsRule = [
  ["Isi", "Pernyataan tentang objek tertentu", "Pernyataan umum dengan kondisi"],
  ["Bentuk logika", "Atom tanpa variabel: Anggota(Sari)", "Implikasi dengan variabel: ∀x (P(x) → Q(x))"],
  ["Bentuk Prolog", "anggota(sari).", "q(X) :- p(X)."],
  ["Fungsi", "Menyimpan keadaan dunia", "Menurunkan fakta baru"],
  ["Contoh", "Buku B01 tersedia", "Jika anggota bebas denda, ia boleh meminjam"],
];

export const libraryDerivations = [
  ["BolehMeminjam(Sari)", "R1 dengan {x/Sari}"],
  ["BisaDibawaPulang(B01)", "R2 dengan {b/B01}"],
  ["BisaDibawaPulang(B03)", "R2 dengan {b/B03}"],
  ["DapatMeminjam(Sari, B01)", "R3 dengan {x/Sari, b/B01}"],
];

export const attributeForms = [
  ["Kategori / jenis objek", "Predikat satu argumen", "Buku(B01), Anggota(Sari)"],
  ["Sifat boolean", "Predikat satu argumen", "Tersedia(B01)"],
  ["Atribut bernilai", "Predikat dua argumen: objek dan nilai", "TahunTerbit(B01, 2019), Kategori(B02, Referensi)"],
];

export const relationForms = [
  ["Biner", "Meminjam(Dion, B03)", "Dion meminjam B03"],
  ["Biner", "Menulis(Rina, B01)", "Rina menulis B01"],
  ["N-ary", "Peminjaman(Dion, B03, 2026-11-20)", "Dion meminjam B03 pada tanggal tertentu"],
];

export const quantifierExamples = [
  ["Semua novel adalah buku", "∀x (Novel(x) → Buku(x))"],
  ["Ada buku yang sedang dipinjam Dion", "∃b (Buku(b) ∧ Meminjam(Dion, b))"],
  ["Setiap anggota memiliki kartu anggota", "∀x (Anggota(x) → ∃k KartuMilik(k, x))"],
  ["Tidak ada buku referensi yang boleh dibawa pulang", "∀b (Kategori(b, Referensi) → ¬BisaDibawaPulang(b))"],
];

export const domainExamples = [
  ["Universitas", "Mahasiswa(Dion)", "Lulus(Dion, Logika), Prasyarat(AI, Logika)", "∀x ∀m ∀p (Prasyarat(m, p) ∧ Lulus(x, p) → BolehAmbil(x, m))"],
  ["Perpustakaan", "Tersedia(B01)", "Meminjam(Dion, B03)", "∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))"],
  ["E-commerce", "Produk(P01)", "Memesan(Andi, O01), Total(O01, 250000)", "∀o ∀t (Total(o, t) ∧ t ≥ 200000 → GratisOngkir(o))"],
];

export const ontologyComponents = [
  ["Konsep / kelas", "Jenis benda", "Buku, Anggota, Novel"],
  ["Instance (individu)", "Objek nyata dari sebuah kelas", "B01, Sari"],
  ["Properti / atribut", "Ciri sebuah kelas", "TahunTerbit, Judul"],
  ["Relasi", "Hubungan antarkelas", "Meminjam(Anggota, Buku)"],
];

export const ontologyVsKb = [
  ["Isi utama", "Konsep, kelas, hierarki, relasi yang diizinkan", "Fakta tentang objek nyata dan aturan"],
  ["Analogi", "Skema atau kamus domain", "Isi database dan logika bisnis"],
  ["Perubahan", "Jarang berubah", "Sering berubah, fakta terus bertambah"],
  ["Contoh", "Novel adalah jenis Buku", "B01 adalah novel dan sedang tersedia"],
];

export const qualityChecklist = [
  ["Konsistensi", "Apakah ada pernyataan yang dapat diturunkan sekaligus negasinya?"],
  ["Kelengkapan", "Apakah semua query penting dapat dijawab?"],
  ["Ambiguitas", "Apakah setiap predikat dan istilah memiliki satu arti yang jelas?"],
  ["Konflik", "Apakah ada dua aturan yang memberi kesimpulan berlawanan untuk input yang sama?"],
  ["Konsistensi penulisan", "Apakah urutan argumen setiap predikat selalu sama?"],
];

export const buildSteps = [
  "Tentukan domain dan pertanyaan yang harus dijawab sistem.",
  "Identifikasi objek (konstanta) dan jenisnya (kelas).",
  "Rancang kosakata: daftar predikat, arti, dan urutan argumen.",
  "Tulis fakta untuk objek-objek contoh.",
  "Tulis aturan dari kebijakan atau pengetahuan pakar.",
  "Uji dengan query: apakah jawabannya sesuai harapan?",
  "Periksa kualitas: konsistensi, kelengkapan, ambiguitas, dan konflik.",
];

export const shopVocabulary = [
  ["Pelanggan(x)", "x adalah pelanggan"],
  ["Premium(x)", "x adalah member premium"],
  ["Milik(o, x)", "pesanan o milik pelanggan x"],
  ["Total(o, t)", "total pesanan o adalah t rupiah"],
  ["GratisOngkir(o)", "pesanan o mendapat gratis ongkir"],
  ["KirimPrioritas(o)", "pesanan o dikirim prioritas"],
];

export const shopQueries = [
  ["GratisOngkir(O01)?", "Ya", "R1 (total ≥ 200.000), juga R2 (Andi premium)"],
  ["GratisOngkir(O02)?", "Tidak dapat diturunkan", "Total < 200.000 dan Budi bukan premium"],
  ["KirimPrioritas(O01)?", "Ya", "R3 setelah R1 atau R2"],
];

export const groupTasks = [
  "Pilih domain dan tulis deskripsi kasus minimal 5 kalimat.",
  "Buat tabel kosakata: predikat, arti, dan urutan argumen.",
  "Tulis minimal 8 fakta dan 4 aturan, termasuk minimal 1 aturan berantai.",
  "Gambarkan hierarki kelas sederhana minimal 2 tingkat.",
  "Tulis 3 query beserta jawaban yang diharapkan dan alasannya.",
  "Lakukan pemeriksaan kualitas: tunjukkan satu potensi ambiguitas atau konflik dan perbaikannya.",
];

export const commonMistakes = [
  {
    title: "Satu predikat, dua arti",
    description: "Pinjam(x, y) dipakai untuk \"x meminjam y\" sekaligus \"x dipinjami y\". Mesin inferensi tidak dapat membedakan keduanya.",
  },
  {
    title: "Urutan argumen tidak konsisten",
    description: "Meminjam(Dion, B03) dan Meminjam(B03, Sari) dalam KB yang sama membuat unification menghasilkan jawaban salah.",
  },
  {
    title: "Menulis aturan sebagai fakta",
    description: "\"Semua novel bisa dibawa pulang\" harus ditulis ∀b (Kategori(b, Novel) → BisaDibawaPulang(b)), bukan BisaDibawaPulang(Novel).",
  },
  {
    title: "Memakai ∧ untuk kondisi alternatif",
    description: "\"Dosen atau anggota boleh masuk\" bukan Dosen(x) ∧ Anggota(x) → BolehMasuk(x). Pecah menjadi dua aturan terpisah.",
  },
  {
    title: "Mencampur kelas dan instance",
    description: "Buku(Novel) keliru karena Novel adalah subkelas. Tulis ∀x (Novel(x) → Buku(x)) dan Novel(B01).",
  },
  {
    title: "Mengandalkan pengetahuan yang tidak ditulis",
    description: "Sistem tidak tahu bahwa buku yang dipinjam tidak tersedia kecuali ada aturan atau fakta yang menyatakannya.",
  },
];
