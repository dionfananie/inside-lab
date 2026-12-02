import type { SessionKnowledgeCheck } from "../../check/types";

export const sessionTenCheck: SessionKnowledgeCheck = {
  multipleChoice: [
    {
      number: 1,
      prompt: "Apa yang dimaksud dengan knowledge representation?",
      options: [
        { id: "a", text: "Proses menyimpan data mentah sebanyak mungkin di database." },
        {
          id: "b",
          text: "Cara menuliskan pengetahuan tentang dunia dalam bentuk formal yang dapat disimpan dan diproses komputer untuk menarik kesimpulan.",
        },
        { id: "c", text: "Teknik melatih model machine learning dengan data berlabel." },
        { id: "d", text: "Tampilan antarmuka yang menyajikan informasi kepada pengguna." },
      ],
      correctOptionId: "b",
      explanation:
        "Knowledge representation menuliskan pengetahuan secara formal (misalnya fakta dan aturan logika) sehingga mesin inferensi dapat memprosesnya dan menurunkan kesimpulan.",
    },
    {
      number: 2,
      prompt: "Pernyataan mana yang termasuk pengetahuan, bukan data atau informasi?",
      options: [
        { id: "a", text: "B03" },
        { id: "b", text: "Dion meminjam B03 dengan batas kembali 27 November 2026." },
        { id: "c", text: "Jika buku dikembalikan melewati batas, anggota dikenai denda." },
        { id: "d", text: "2026-11-27" },
      ],
      correctOptionId: "c",
      explanation:
        "Pengetahuan berupa aturan umum yang dapat dipakai untuk menarik kesimpulan baru. Pilihan a dan d adalah data mentah; pilihan b adalah informasi tentang kejadian tertentu.",
    },
    {
      number: 3,
      prompt: "Manakah pasangan fakta dan aturan yang ditulis dengan benar?",
      options: [
        { id: "a", text: "Fakta: ∀x Anggota(x). Aturan: Anggota(Sari)." },
        { id: "b", text: "Fakta: Anggota(Sari). Aturan: ∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))." },
        { id: "c", text: "Fakta: BolehMeminjam(x). Aturan: Sari → Anggota." },
        { id: "d", text: "Fakta dan aturan sama saja, hanya berbeda nama." },
      ],
      correctOptionId: "b",
      explanation:
        "Fakta adalah atom tanpa variabel tentang objek tertentu. Aturan adalah pernyataan umum berbentuk implikasi dengan variabel yang dikuantifikasi.",
    },
    {
      number: 4,
      prompt: "Kalimat \"Dosen atau anggota boleh masuk ruang baca\" paling tepat direpresentasikan sebagai ...",
      options: [
        { id: "a", text: "∀x (Dosen(x) ∧ Anggota(x) → BolehMasuk(x))" },
        { id: "b", text: "∀x (BolehMasuk(x) → Dosen(x) ∧ Anggota(x))" },
        { id: "c", text: "Dua aturan: ∀x (Dosen(x) → BolehMasuk(x)) dan ∀x (Anggota(x) → BolehMasuk(x))" },
        { id: "d", text: "Fakta: BolehMasuk(Dosen, Anggota)" },
      ],
      correctOptionId: "c",
      explanation:
        "Kondisi alternatif (atau) setara dengan dua aturan terpisah. Memakai ∧ berarti seseorang harus menjadi dosen sekaligus anggota, yang mengubah makna kalimat.",
    },
    {
      number: 5,
      prompt: "Manakah yang menyatakan relasi subclass-of (bukan instance-of)?",
      options: [
        { id: "a", text: "Novel(B01)" },
        { id: "b", text: "∀x (Novel(x) → Buku(x))" },
        { id: "c", text: "Meminjam(Dion, B03)" },
        { id: "d", text: "Buku(Novel)" },
      ],
      correctOptionId: "b",
      explanation:
        "Subclass-of menyatakan setiap anggota kelas Novel juga anggota kelas Buku, ditulis sebagai implikasi universal. Novel(B01) adalah instance-of, sedangkan Buku(Novel) keliru karena mencampur kelas dan instance.",
    },
    {
      number: 6,
      prompt: "Apa perbedaan utama ontology dan knowledge base?",
      options: [
        {
          id: "a",
          text: "Ontology mendefinisikan konsep, kelas, hierarki, dan relasi domain; knowledge base berisi fakta tentang objek nyata dan aturan yang memakai kosakata tersebut.",
        },
        { id: "b", text: "Ontology hanya berisi angka, sedangkan knowledge base hanya berisi teks." },
        { id: "c", text: "Ontology dipakai di machine learning, sedangkan knowledge base tidak dipakai di AI." },
        { id: "d", text: "Tidak ada perbedaan; keduanya istilah lain untuk database." },
      ],
      correctOptionId: "a",
      explanation:
        "Ontology berperan seperti skema atau kamus domain yang jarang berubah. Knowledge base berisi fakta konkret dan aturan yang sering bertambah, biasanya dibangun di atas ontology.",
    },
    {
      number: 7,
      prompt: "Perhatikan knowledge base berikut. Masalah kualitas apa yang muncul?",
      code: "Ra: ∀x (Anggota(x) → BolehMeminjam(x))\nRb: ∀x (PunyaDenda(x) → ¬BolehMeminjam(x))\nFakta: Anggota(Dion), PunyaDenda(Dion)",
      options: [
        { id: "a", text: "Ambiguitas, karena istilah \"anggota\" tidak didefinisikan." },
        { id: "b", text: "Konflik antaraturan: KB menurunkan BolehMeminjam(Dion) sekaligus ¬BolehMeminjam(Dion)." },
        { id: "c", text: "Tidak ada masalah, karena Rb ditulis setelah Ra sehingga otomatis menang." },
        { id: "d", text: "Ketidaklengkapan, karena fakta Dion terlalu sedikit." },
      ],
      correctOptionId: "b",
      explanation:
        "Kedua aturan berlaku untuk Dion dan memberi kesimpulan berlawanan. Dalam logika, urutan penulisan tidak memberi prioritas; perbaiki kondisi Ra (misalnya tambahkan BebasDenda(x)) atau tetapkan prioritas aturan.",
    },
    {
      number: 8,
      prompt:
        "Rina adalah anggota baru tanpa denda, tetapi fakta BebasDenda(Rina) belum dimasukkan. Apa akibatnya pada aturan ∀x (Anggota(x) ∧ BebasDenda(x) → BolehMeminjam(x))?",
      options: [
        { id: "a", text: "Sistem tetap menyimpulkan BolehMeminjam(Rina) karena Rina memang tidak punya denda." },
        { id: "b", text: "Sistem menyimpulkan ¬BolehMeminjam(Rina)." },
        {
          id: "c",
          text: "Sistem tidak dapat menurunkan BolehMeminjam(Rina) karena KB tidak lengkap; sistem hanya mengetahui apa yang ditulis.",
        },
        { id: "d", text: "KB menjadi inkonsisten." },
      ],
      correctOptionId: "c",
      explanation:
        "Ini masalah kelengkapan. Mesin inferensi tidak menebak fakta yang tidak tertulis, sehingga kondisi BebasDenda(Rina) tidak terpenuhi dan kesimpulan tidak dapat diturunkan.",
    },
  ],
  essay: {
    number: 9,
    prompt:
      "Ubah deskripsi kasus universitas berikut menjadi knowledge base. Tuliskan tabel kosakata (predikat dan artinya), fakta, dan aturan dalam logika predikat. Lalu tunjukkan apakah BolehAmbil(Dion, AI) dapat diturunkan dan aturan mana yang dipakai.",
    code: "1. Dion dan Sari adalah mahasiswa.\n2. Mata kuliah AI memiliki prasyarat Logika.\n3. Dion sudah lulus Logika. Sari belum.\n4. Mahasiswa boleh mengambil sebuah mata kuliah jika ia sudah lulus semua prasyaratnya.\n   (Untuk kasus ini anggap setiap mata kuliah punya satu prasyarat.)",
    referenceAnswer:
      "Kosakata: Mahasiswa(x) = x adalah mahasiswa; Prasyarat(m, p) = mata kuliah m memiliki prasyarat p; Lulus(x, p) = x sudah lulus mata kuliah p; BolehAmbil(x, m) = x boleh mengambil m. Fakta: Mahasiswa(Dion), Mahasiswa(Sari), Prasyarat(AI, Logika), Lulus(Dion, Logika). Aturan: ∀x ∀m ∀p (Mahasiswa(x) ∧ Prasyarat(m, p) ∧ Lulus(x, p) → BolehAmbil(x, m)). Penalaran: dengan substitusi {x/Dion, m/AI, p/Logika}, semua kondisi terpenuhi oleh fakta Mahasiswa(Dion), Prasyarat(AI, Logika), dan Lulus(Dion, Logika), sehingga BolehAmbil(Dion, AI) dapat diturunkan. Untuk Sari, fakta Lulus(Sari, Logika) tidak ada, sehingga BolehAmbil(Sari, AI) tidak dapat diturunkan. Urutan argumen setiap predikat dijaga konsisten.",
  },
};
