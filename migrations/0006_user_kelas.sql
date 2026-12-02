-- Kelas dipilih sendiri oleh pengguna di halaman Pengaturan (/settings).
-- Nilai yang boleh dipilih ada di app/lib/kelas.ts (mis. Lgc01).
ALTER TABLE users ADD COLUMN kelas TEXT;

CREATE INDEX IF NOT EXISTS idx_users_kelas ON users(kelas);
