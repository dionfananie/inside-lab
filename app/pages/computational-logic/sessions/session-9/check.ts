import type { SessionKnowledgeCheck } from "../../check/types";

export const sessionNineCheck: SessionKnowledgeCheck = {
  multipleChoice: [
    {
      number: 1,
      prompt: "Manakah pernyataan yang paling tepat tentang literal dan klausa?",
      options: [
        {
          id: "a",
          text: "Klausa adalah konjungsi literal, misalnya P ∧ ¬Q ∧ R.",
        },
        {
          id: "b",
          text: "Klausa adalah disjungsi literal, misalnya P ∨ ¬Q ∨ R, sedangkan literal adalah atom atau negasi atom.",
        },
        {
          id: "c",
          text: "Literal negatif adalah literal yang selalu bernilai false.",
        },
        {
          id: "d",
          text: "Klausa kosong □ selalu bernilai true karena tidak memuat literal apa pun.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Literal adalah atom (P) atau negasinya (¬P). Klausa adalah disjungsi literal. Klausa kosong □ tidak memiliki literal yang dapat dibuat true, sehingga selalu bernilai false dan menandai kontradiksi.",
    },
    {
      number: 2,
      prompt: "Apa resolvent dari dua klausa berikut?",
      code: "P ∨ Q ∨ ¬R\n¬Q ∨ S",
      options: [
        { id: "a", text: "P ∨ ¬R ∨ S" },
        { id: "b", text: "P ∨ Q ∨ ¬R ∨ S" },
        { id: "c", text: "Q ∨ ¬Q" },
        { id: "d", text: "□, karena kedua klausa memiliki complementary literals." },
      ],
      correctOptionId: "a",
      explanation:
        "Complementary literals-nya adalah Q dan ¬Q. Keduanya dihapus, lalu sisa literal digabung: P ∨ ¬R ∨ S.",
    },
    {
      number: 3,
      prompt: "Bentuk CNF yang benar dari formula P → (Q ∧ R) adalah ...",
      options: [
        { id: "a", text: "(P ∨ Q) ∧ (P ∨ R)" },
        { id: "b", text: "¬P ∧ Q ∧ R" },
        { id: "c", text: "(¬P ∨ Q) ∧ (¬P ∨ R)" },
        { id: "d", text: "¬P ∨ Q ∨ R" },
      ],
      correctOptionId: "c",
      explanation:
        "P → (Q ∧ R) ≡ ¬P ∨ (Q ∧ R). Distribusi ∨ atas ∧ menghasilkan (¬P ∨ Q) ∧ (¬P ∨ R), yaitu dua klausa {¬P, Q} dan {¬P, R}.",
    },
    {
      number: 4,
      prompt: "Untuk membuktikan KB ⊨ α dengan resolution refutation, langkah yang benar adalah ...",
      options: [
        {
          id: "a",
          text: "Menambahkan α ke KB, lalu mencari klausa kosong.",
        },
        {
          id: "b",
          text: "Menambahkan ¬α ke KB dalam bentuk klausa, lalu me-resolve sampai memperoleh klausa kosong □.",
        },
        {
          id: "c",
          text: "Membuat truth table untuk KB, lalu memilih baris yang membuat α benar.",
        },
        {
          id: "d",
          text: "Menghapus semua fakta dari KB dan hanya me-resolve aturan.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "KB ⊨ α jika dan hanya jika KB ∧ ¬α tidak dapat dipenuhi (unsatisfiable). Karena itu ¬α ditambahkan, dan klausa kosong □ menunjukkan kontradiksi.",
    },
    {
      number: 5,
      prompt: "Seorang mahasiswa menulis langkah resolution berikut. Apa evaluasi yang paling tepat?",
      code: "1. P ∨ Q      Premise\n2. ¬P ∨ ¬Q    Premise\n3. □          Resolve 1 dan 2",
      options: [
        {
          id: "a",
          text: "Valid, karena P dan ¬P serta Q dan ¬Q sama-sama complementary.",
        },
        {
          id: "b",
          text: "Tidak valid; resolution hanya boleh menghapus satu pasang complementary literals. Resolvent yang benar adalah Q ∨ ¬Q (atau P ∨ ¬P), yaitu tautologi.",
        },
        {
          id: "c",
          text: "Valid, tetapi seharusnya hasilnya ditulis sebagai P ∧ Q.",
        },
        {
          id: "d",
          text: "Tidak valid karena resolution hanya berlaku untuk klausa satuan.",
        },
      ],
      correctOptionId: "b",
      explanation:
        "Kedua premis dapat dipenuhi bersama (misalnya P = true, Q = false), jadi tidak mungkin menghasilkan kontradiksi. Resolution hanya menghapus satu pasang literal sekaligus.",
    },
    {
      number: 6,
      prompt: "Apa Most General Unifier (MGU) dari dua atom berikut?",
      code: "Mengambil(Dion, x)\nMengambil(y, Logika)",
      options: [
        { id: "a", text: "{x/Dion, y/Logika}" },
        { id: "b", text: "{y/Dion, x/Logika}" },
        { id: "c", text: "{x/y}" },
        { id: "d", text: "Tidak dapat di-unify karena keduanya memiliki variabel berbeda." },
      ],
      correctOptionId: "b",
      explanation:
        "Argumen pertama: y diikat ke Dion. Argumen kedua: x diikat ke Logika. Hasilnya Mengambil(Dion, Logika) dengan MGU {y/Dion, x/Logika}.",
    },
    {
      number: 7,
      prompt: "Pasangan atom manakah yang TIDAK dapat di-unify?",
      options: [
        { id: "a", text: "Lulus(x) dan Lulus(Dion)" },
        { id: "b", text: "Kenal(Dion, x) dan Kenal(y, Ibu(y))" },
        { id: "c", text: "Hadir(Dion) dan Hadir(Sari)" },
        { id: "d", text: "Mengambil(x, y) dan Mengambil(Sari, Logika)" },
      ],
      correctOptionId: "c",
      explanation:
        "Dion dan Sari adalah dua konstanta berbeda. Substitusi hanya dapat mengganti variabel, sehingga Hadir(Dion) dan Hadir(Sari) tidak dapat disamakan.",
    },
    {
      number: 8,
      prompt: "Bagaimana hubungan resolution dan unification dengan Prolog?",
      options: [
        {
          id: "a",
          text: "Prolog mengevaluasi truth table untuk setiap query.",
        },
        {
          id: "b",
          text: "Prolog memakai forward chaining dan tidak menggunakan unification.",
        },
        {
          id: "c",
          text: "Prolog memakai SLD-resolution pada Horn clause: query dicocokkan dengan head aturan lewat unification, lalu body aturan menjadi subgoal sampai semua subgoal terpenuhi.",
        },
        {
          id: "d",
          text: "Prolog hanya dapat bekerja dengan logika proposisional tanpa variabel.",
        },
      ],
      correctOptionId: "c",
      explanation:
        "Prolog bekerja secara backward dari query. Setiap langkah mencocokkan goal dengan fakta atau head aturan memakai unification, lalu mengganti goal dengan body aturan. Ini adalah SLD-resolution.",
    },
  ],
  essay: {
    number: 9,
    prompt:
      "Diketahui knowledge base sistem akademik berikut. Buktikan BolehUjian(Sari) dengan resolution refutation. Tuliskan bentuk klausa setiap premis, negasi tujuan, setiap langkah resolution beserta MGU yang dipakai, dan jelaskan mengapa klausa kosong membuktikan kesimpulan.",
    code: "Aturan: ∀x ((Mahasiswa(x) ∧ LunasUKT(x)) → BolehUjian(x))\nFakta:  Mahasiswa(Sari)\nFakta:  LunasUKT(Sari)\nTujuan: BolehUjian(Sari)",
    referenceAnswer:
      "Ubah ke klausa. C1: ¬Mahasiswa(x) ∨ ¬LunasUKT(x) ∨ BolehUjian(x) (hilangkan →, terapkan De Morgan, hapus ∀). C2: Mahasiswa(Sari). C3: LunasUKT(Sari). Negasi tujuan C4: ¬BolehUjian(Sari). Langkah 1: resolve C4 dengan C1 pada literal BolehUjian, MGU {x/Sari}, menghasilkan C5: ¬Mahasiswa(Sari) ∨ ¬LunasUKT(Sari). Langkah 2: resolve C5 dengan C2, MGU {} (sudah sama), menghasilkan C6: ¬LunasUKT(Sari). Langkah 3: resolve C6 dengan C3, menghasilkan klausa kosong □. Klausa kosong berarti KB ∧ ¬BolehUjian(Sari) tidak dapat dipenuhi. Jadi tidak mungkin semua premis benar sementara BolehUjian(Sari) salah, sehingga BolehUjian(Sari) adalah konsekuensi logis dari knowledge base.",
  },
};
