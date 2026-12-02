-- Daftar kelas yang bisa dipilih pengguna di /settings. Admin menambah kelas dari dashboard.
-- COLLATE NOCASE: "Lgc01" dan "lgc01" dianggap kelas yang sama.
CREATE TABLE IF NOT EXISTS classes (
  name TEXT PRIMARY KEY COLLATE NOCASE,
  created_at INTEGER NOT NULL
);

-- Kelas yang sudah terlanjur dipilih pengguna (jika ada) ikut masuk daftar supaya tidak yatim.
INSERT OR IGNORE INTO classes (name, created_at)
SELECT DISTINCT kelas, CAST(strftime('%s', 'now') AS INTEGER) * 1000
FROM users
WHERE kelas IS NOT NULL AND kelas <> '';
