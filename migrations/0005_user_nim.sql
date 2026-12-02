-- NIM diisi sendiri oleh pengguna di halaman Pengaturan (/settings).
-- Sengaja tidak UNIQUE: satu orang bisa punya dua akun Google (mis. akun kampus dan gmail).
ALTER TABLE users ADD COLUMN nim TEXT;

CREATE INDEX IF NOT EXISTS idx_users_nim ON users(nim);
