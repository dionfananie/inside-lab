/* Kirim materi markdown di content/<course>/*.md ke D1.
 *
 *   bun run seed:content            # D1 lokal (.wrangler/state)
 *   bun run seed:content --remote   # D1 produksi
 *   bun run seed:content sesi-03    # hanya file yang namanya mengandung "sesi-03"
 *
 * Setiap file divalidasi dengan parser yang sama dengan loader. Revisi baru hanya
 * dibuat jika isi file berbeda dari revisi yang sedang tayang.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

import { ContentError, parseSessionMarkdown } from "../app/content-engine/parse.server";

const ROOT = join(import.meta.dirname, "..");
const CONTENT_DIR = join(ROOT, "content");
const DATABASE = "inside-lab-db";
const COURSE_TITLES: Record<string, string> = { "computational-logic": "Computational Logic" };

const args = process.argv.slice(2);
const remote = args.includes("--remote");
const filter = args.find((a) => !a.startsWith("--"));

const sql = (value: string) => `'${value.replaceAll("'", "''")}'`;

function findMarkdownFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return findMarkdownFiles(path);
    return entry.name.endsWith(".md") ? [path] : [];
  });
}

const files = findMarkdownFiles(CONTENT_DIR).filter((f) => !filter || f.includes(filter));
if (files.length === 0) {
  console.error("Tidak ada file markdown yang cocok di content/.");
  process.exit(1);
}

const now = Date.now();
const statements: string[] = [];
let failed = false;

for (const file of files) {
  const name = relative(ROOT, file);
  const markdown = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  try {
    const { meta } = parseSessionMarkdown(markdown);
    const where = `course_id = ${sql(meta.course)} AND number = ${meta.session}`;
    statements.push(
      `INSERT INTO courses (id, title, sort_order, created_at) VALUES (${sql(meta.course)}, ${sql(COURSE_TITLES[meta.course] ?? meta.course)}, 0, ${now}) ON CONFLICT(id) DO NOTHING;`,
      `INSERT INTO course_sessions (course_id, number, title, status, updated_at) VALUES (${sql(meta.course)}, ${meta.session}, ${sql(meta.title)}, ${sql(meta.status)}, ${now})
         ON CONFLICT(course_id, number) DO UPDATE SET title = excluded.title, status = excluded.status, updated_at = excluded.updated_at;`,
      `INSERT INTO course_session_revisions (session_id, markdown, author, created_at)
         SELECT s.id, ${sql(markdown)}, 'seed', ${now} FROM course_sessions s
         WHERE s.course_id = ${sql(meta.course)} AND s.number = ${meta.session}
           AND NOT EXISTS (SELECT 1 FROM course_session_revisions r WHERE r.id = s.published_revision_id AND r.markdown = ${sql(markdown)});`,
      `UPDATE course_sessions SET published_revision_id = (SELECT MAX(id) FROM course_session_revisions r WHERE r.session_id = course_sessions.id) WHERE ${where};`,
    );
    console.log(`✓ ${name} → ${meta.course} sesi ${meta.session} (${meta.status})`);
  } catch (error) {
    failed = true;
    console.error(`✗ ${name}\n${error instanceof ContentError ? error.message : String(error)}`);
  }
}

if (failed) {
  console.error("\nSeed dibatalkan: perbaiki file yang gagal dulu. Tidak ada yang dikirim ke D1.");
  process.exit(1);
}

const sqlDir = join(ROOT, ".wrangler", "tmp");
mkdirSync(sqlDir, { recursive: true });
const sqlFile = join(sqlDir, "seed-content.sql");
writeFileSync(sqlFile, statements.join("\n") + "\n");

const result = spawnSync(
  process.execPath,
  ["x", "--bun", "wrangler", "d1", "execute", DATABASE, remote ? "--remote" : "--local", `--file=${sqlFile}`],
  { cwd: ROOT, stdio: "inherit" },
);
process.exit(result.status ?? 1);
