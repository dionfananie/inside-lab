import { parseSessionMarkdown } from "./parse.server";
import type { SessionDoc } from "./types";

/* Ambil revisi sesi yang tayang dari D1 dan parse menjadi SessionDoc.
   Hasil parse di-cache per revision id di memori isolate Worker; revisi baru
   otomatis memakai id baru sehingga cache lama tidak terpakai lagi. */

const parsed = new Map<number, SessionDoc>();
const MAX_CACHE = 50;

export async function loadSessionDoc(db: D1Database, course: string, session: number): Promise<SessionDoc | null> {
  try {
    const row = await db
      .prepare(
        `SELECT r.id, r.markdown
           FROM course_sessions s
           JOIN course_session_revisions r ON r.id = s.published_revision_id
          WHERE s.course_id = ?1 AND s.number = ?2 AND s.status = 'published'`,
      )
      .bind(course, session)
      .first<{ id: number; markdown: string }>();
    if (!row) return null;

    const cached = parsed.get(row.id);
    if (cached) return cached;

    const doc = parseSessionMarkdown(row.markdown);
    if (parsed.size >= MAX_CACHE) parsed.delete(parsed.keys().next().value as number);
    parsed.set(row.id, doc);
    return doc;
  } catch (error) {
    // Tabel belum dimigrasi atau materi rusak: jangan matikan halaman, pakai versi lama.
    console.error(`[content] gagal memuat ${course} sesi ${session}:`, error);
    return null;
  }
}
