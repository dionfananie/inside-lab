import { getSessionUser } from '../lib/session';

const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });

// NIM: angka saja, 8-20 digit. Kosong berarti NIM dihapus.
// Aturan yang sama dipakai di app/pages/settings/useSettings.ts, jaga agar tetap sinkron.
const NIM_PATTERN = /^\d{8,20}$/;

type ProfileRow = {
  name: string | null;
  email: string;
  nim: string | null;
  kelas: string | null;
};

async function readProfile(db: D1Database, userId: string): Promise<ProfileRow | null> {
  return db
    .prepare('SELECT name, email, nim, kelas FROM users WHERE user_id = ?')
    .bind(userId)
    .first<ProfileRow>();
}

// Hanya mengurus data milik pengguna yang sedang login (dari cookie sesi).
// Nama dan email berasal dari akun Google dan tidak bisa diubah lewat API ini.
export async function profileApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  if (pathname !== '/api/profile') return json({ error: 'Profile endpoint not found.' }, 404);

  const db = env.inside_lab_db;
  const userId = await getSessionUser(db, request);
  if (!userId) return json({ error: 'Masuk dulu untuk membuka pengaturan.' }, 401);

  if (request.method === 'GET') {
    const profile = await readProfile(db, userId);
    if (!profile) return json({ error: 'Akun tidak ditemukan.' }, 404);
    return json({ profile });
  }

  if (request.method === 'PUT') {
    const body = (await request.json().catch(() => null)) as {
      nim?: unknown;
      kelas?: unknown;
    } | null;
    if (!body || typeof body.nim !== 'string' || typeof body.kelas !== 'string') {
      return json({ error: 'Data NIM dan kelas tidak valid.' }, 400);
    }

    const nim = body.nim.trim();
    if (nim !== '' && !NIM_PATTERN.test(nim)) {
      return json({ error: 'NIM hanya boleh berisi angka (8-20 digit).' }, 400);
    }

    // Kelas harus salah satu kelas yang ditambahkan admin (tabel classes). Nilai lama yang sudah
    // tersimpan tetap boleh dipertahankan, supaya mengubah NIM tidak gagal hanya karena kelas lama
    // sudah tidak ada di daftar. Yang disimpan selalu penulisan resmi dari tabel classes.
    const kelasInput = body.kelas.trim();
    let kelas = '';
    if (kelasInput !== '') {
      const [found, current] = await Promise.all([
        db.prepare('SELECT name FROM classes WHERE name = ?').bind(kelasInput).first<{ name: string }>(),
        readProfile(db, userId),
      ]);
      if (!current) return json({ error: 'Akun tidak ditemukan.' }, 404);
      const canonical = found?.name ?? (kelasInput === current.kelas ? kelasInput : null);
      if (!canonical) {
        return json({ error: 'Kelas tidak dikenal. Pilih salah satu kelas yang tersedia.' }, 400);
      }
      kelas = canonical;
    }

    const result = await db
      .prepare('UPDATE users SET nim = ?, kelas = ?, updated_at = ? WHERE user_id = ?')
      .bind(nim === '' ? null : nim, kelas === '' ? null : kelas, Date.now(), userId)
      .run();
    if (!result.meta.changes) return json({ error: 'Akun tidak ditemukan.' }, 404);

    const profile = await readProfile(db, userId);
    return json({ profile });
  }

  return json({ error: 'Method tidak didukung.' }, 405, { allow: 'GET, PUT' });
}
