-- Materi kuliah sebagai markdown di database (lihat plan/materi_migration.md).
-- Satu sesi punya banyak revisi; published_revision_id menunjuk revisi yang tayang,
-- sehingga rollback cukup dengan mengganti penunjuk ini.

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,                -- mis. 'computational-logic'
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS course_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id TEXT NOT NULL REFERENCES courses(id),
  number INTEGER NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_revision_id INTEGER,
  updated_at INTEGER NOT NULL,
  UNIQUE (course_id, number)
);

CREATE TABLE IF NOT EXISTS course_session_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL REFERENCES course_sessions(id),
  markdown TEXT NOT NULL,             -- frontmatter + isi
  author TEXT,                        -- 'seed' atau id pengguna admin
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_course_session_revisions_session
  ON course_session_revisions (session_id, id);
