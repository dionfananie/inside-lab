import { requireAdmin } from '../lib/admin';
import { getSessionUser } from '../lib/session';

const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });

// Nama kelas: huruf, angka, - atau _, 1-20 karakter, tanpa spasi (mis. Lgc01).
// Aturan yang sama dipakai di app/pages/dashboard/components/ClassManager.tsx.
const CLASS_NAME_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;

async function listClasses(db: D1Database): Promise<string[]> {
  const { results } = await db
    .prepare('SELECT name FROM classes ORDER BY name COLLATE NOCASE ASC')
    .all<{ name: string }>();
  return results.map((row) => row.name);
}

// GET: daftar kelas untuk pengguna yang login (dipakai dropdown di Pengaturan dan filter dashboard).
// POST: hanya admin, menambah satu kelas baru.
export async function classesApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  if (pathname !== '/api/classes') return json({ error: 'Classes endpoint not found.' }, 404);

  const db = env.inside_lab_db;

  if (request.method === 'GET') {
    const userId = await getSessionUser(db, request);
    if (!userId) return json({ error: 'Masuk dulu untuk melihat daftar kelas.' }, 401);
    return json({ classes: await listClasses(db) });
  }

  if (request.method === 'POST') {
    const auth = await requireAdmin(db, request, env);
    if (!auth.ok) return auth.response;

    const body = (await request.json().catch(() => null)) as { name?: unknown } | null;
    if (!body || typeof body.name !== 'string') return json({ error: 'Nama kelas tidak valid.' }, 400);

    const name = body.name.trim();
    if (!CLASS_NAME_PATTERN.test(name)) {
      return json(
        { error: 'Nama kelas hanya boleh berisi huruf, angka, - atau _ (maks. 20 karakter, tanpa spasi).' },
        400,
      );
    }

    const result = await db
      .prepare('INSERT OR IGNORE INTO classes (name, created_at) VALUES (?, ?)')
      .bind(name, Date.now())
      .run();
    if (!result.meta.changes) return json({ error: `Kelas ${name} sudah ada.` }, 409);

    return json({ classes: await listClasses(db) }, 201);
  }

  return json({ error: 'Method tidak didukung.' }, 405, { allow: 'GET, POST' });
}
