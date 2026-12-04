# PRD — Inside Lab

## Stack teknologi
- Frontend: React 19, React Router 7, TypeScript 5.9, Vite 7, Tailwind CSS 4, Base UI, Framer Motion, Lucide React.
- Backend: Cloudflare Workers, React Router Framework Mode, TypeScript.
- Database: Cloudflare D1/SQLite.
- MCP: Cloudflare Worker, @modelcontextprotocol/server, agents, Zod 4.

## Backend LLD
Worker app di workers/app.ts; route React Router didefinisikan di app/routes.ts, handler app/routes/*.tsx; binding database inside_lab_db. Modul domain utama: auth.ts, session-views.ts, learning-flow.ts, learning-runner.ts, propositional-logic.ts, sat.ts. Pola request: route loader/action → modul domain → D1 bila diperlukan → response. Auth/error per handler belum diaudit.

## Frontend LLD
Struktur app/pages per fitur, app/components untuk komponen bersama, app/content untuk materi. Area fitur: dashboard, lab, JS learning/runtime, computational logic, logic lab, SAT solver. Komponen interaktif termasuk truth table, quiz, matching/quest, proof/resolution stepper, dan playground. State/props tiap halaman belum dipetakan lengkap.

## Database
Migrasi D1 0001–0007:
- users: user_id PK, email UNIQUE, name, avatar_url, google_sub UNIQUE, created_at, updated_at, nim, kelas.
- sessions: token PK, user_id FK users cascade, expires_at.
- check_submissions: id PK, user_id FK, session_id numerik, submitted_at.
- check_submission_answers: submission_id FK cascade, question_number, question, answer, answer_type, is_correct; PK gabungan submission/question.
- session_views: user_id, session_id, first_viewed_at, last_viewed_at, view_count; PK gabungan user/session.
- classes: name PK COLLATE NOCASE, created_at.
session_id pembelajaran bukan token login. Aturan retensi belum diverifikasi.

## DTO
Ini bentuk row database dari migrasi, bukan kontrak response API:
```ts
type UserRow = { user_id:string; email:string; name:string|null; avatar_url:string|null; google_sub:string|null; nim:string|null; kelas:string|null; created_at:number; updated_at:number };
type SessionRow = { token:string; user_id:string; expires_at:number };
type CheckSubmissionRow = { id:string; user_id:string; session_id:number; submitted_at:number };
type CheckAnswerRow = { submission_id:string; question_number:number; question:string; answer:string; answer_type:string; is_correct:number|null };
type SessionViewRow = { user_id:string; session_id:number; first_viewed_at:number; last_viewed_at:number; view_count:number };
type ClassRow = { name:string; created_at:number };
```
DTO MCP: query({sql:string, params?:(string|number)[]}); execute({sql:string, params?:(string|number|null)[]}); list_tables() tanpa input.

## ENV key / bindings (nama saja)
- AUTH_TOKEN_MCP
- DB
- inside_lab_db
- VALUE_FROM_CLOUDFLARE
Tidak mencantumkan nilai secret. OAuth/session env lain belum diverifikasi.

## Daftar API / routes
Route app/routes.ts (method/payload loader-action belum dipetakan): /, /lab, /play, /js/:chapterId, /robots.txt, /sitemap.xml, /login, /dashboard, /settings, /computational-logic, /computational-logic/session/:sessionId, /computational-logic/session/:sessionId/check, /computational-logic/proportional-logic, /computational-logic/sat-solver, /computational-logic/quest-1, /framer-playground. Ini route halaman/resource, bukan daftar lengkap endpoint JSON. DTO request/response, auth, dan status code perlu audit handler.

## MCP — repo insidelab-mcp
src/index.ts menjalankan MCP Worker; binding DB menunjuk D1 inside_lab_db. wrangler.jsonc mewajibkan AUTH_TOKEN_MCP. Header Bearer divalidasi: secret kosong → 503, token salah → 401; perbandingan SHA-256/timingSafeEqual.
- list_tables(): membaca nama tabel dari sqlite_master.
- query(sql, params=[]): hanya SELECT/WITH; regex menolak INSERT/UPDATE/DELETE/REPLACE; placeholder ?, .all().
- execute(sql, params=[]): satu INSERT/UPDATE; menolak statement lain/multi-statement; placeholder ?, .run(), output success/meta.
Tidak ada DELETE/DDL. Regex query sederhana dapat menolak keyword di literal SQL. URL deployment belum diverifikasi.

## Batas verifikasi
Stack, migrations, route table, bindings, dan MCP tools diperiksa dari repo. Seluruh route handlers belum diaudit untuk kontrak API/auth/error; deployment aktif belum diverifikasi.

﻿

# Lampiran — DTO yang diekstrak dari handler

DTO berikut diturunkan dari kontrak nyata pada workers/api/*.ts dan pemanggil frontend. Optional/error branches disederhanakan; tipe ini dokumentasi, bukan source type definitions tunggal.

## Auth — workers/api/auth.ts

- `GET /api/auth/me` → `{ user: AuthUser | null }`; AuthUser = `{ user_id:string; email:string; name:string|null; avatar_url:string|null; isAdmin:boolean }` untuk user terautentikasi (di frontend isAdmin opsional).
- `POST /api/auth/logout` → `{ ok:true }`, menghapus cookie sesi.
- `GET /api/auth/google?returnTo=...` → redirect OAuth (302), error JSON `{error:string}`.
- `GET /api/auth/google/callback?code=...&state=...` → redirect kembali; cabang gagal JSON `{error:string}`.
- Error umum auth: `{error:string}`; endpoint tidak dikenal 404. Tidak ada JSON DTO callback sukses.

## Profile — workers/api/profile.ts

- `GET /api/profile` → `{ profile: ProfileDto }`
- `PUT /api/profile` request `{ nim:string; kelas:string }` → `{ profile: ProfileDto }`
- ProfileDto: `{ name:string|null; email:string; nim:string|null; kelas:string|null }`
- Error: `{error:string}`; 401 belum login, 400 input tidak valid, 404 akun/endpoint, 405 method (Allow GET, PUT).
- Validasi: NIM kosong atau 8–20 digit; kelas kosong, nama kelas terdaftar, atau nilai lama yang masih tersimpan.

## Classes — workers/api/classes.ts

- `GET /api/classes` → `{ classes:string[] }` (memerlukan login).
- `POST /api/classes` request `{ name:string }` → `{ classes:string[] }` dengan HTTP 201 (admin).
- Error: `{error:string}`; 401 login, 400 nama tidak sesuai pola, 409 duplikat, 403 admin, 405 (Allow GET, POST), 404 route.
- Nama kelas regex `^[A-Za-z0-9_-]{1,20}$`.

## Check submission — workers/api/check.ts

- `POST /api/check-submit` request:
```ts
type SubmitCheckRequestDto = {
  sessionId: number;
  answers: Array<{
    questionNumber: number;
    question: string;
    answer: string;
    answerType?: "multiple_choice" | "essay";
    selectedOptionId?: string;
    isCorrect?: boolean;
  }>;
};
```
- Success: `{ ok:true; id:string; count:number }`.
- Error: `{error:string}`; 401 perlu login, 400 JSON/payload/jawaban tidak valid, 404 route. Maksimal 50 jawaban; question <= 4000 karakter, answer <= 10000.
- Catatan: selectedOptionId diterima dalam tipe SubmitAnswer tetapi saat ini tidak disimpan di DB. isCorrect diterima dari klien dan disimpan; jangan menganggapnya sebagai evaluasi terpercaya server-side tanpa validasi tambahan.

## Session view — workers/api/session-views.ts

- `POST /api/session-views` request `{ sessionId:number }`; success `{ok:true}`.
- Error `{error:string}`; 401 login, 400 JSON/sessionId, 404 route.

## Dashboard — workers/api/dashboard.ts

Dashboard endpoint memerlukan admin. Query DTO bersama: `page`, `limit`, `search`, `role`, `kelas`; endpoint score/answers juga menerima `sessionId`. Responses menggunakan pagination:
`{ page:number; limit:number; total:number; totalPages:number }` (nama field dari helper paginationOf di handler).

- Users response: `{ users: UserDashboardDto[]; pagination }`; user item camelCase fields: userId, name, email, nim, kelas, isAdmin, sessionsViewed, lastViewedAt, lastSubmittedAt, lastActiveAt.
- Scores response: `{ scores: ScoreDashboardDto[]; pagination }`; item: userId, userName, userEmail, isAdmin, sessionId, attempts, latestScore, bestScore, bestCorrect, bestTotal, essaySubmitted, lastSubmittedAt.
- Answers response: `{ answers: AnswerDashboardDto[]; pagination }`; query juga `type` (multiple_choice/essay), `result` (correct/wrong/submitted). Item: submissionId, submittedAt, sessionId, userId, userName, userEmail, isAdmin, questionNumber, question, answer, answerType, isCorrect (boolean|null).
- Endpoint dashboard subpath/method persis dan tipe/filters tambahan perlu dicocokkan pada router worker; lihat workers/api/dashboard.ts. Kesalahan berbentuk `{error:string}`, 401/403 atau 400.
- DTO item ini diringkas dari mapping response di handler. Filter role/sort dan semua sort enum perlu pemeriksaan implementasi lanjutan bila menjadi kontrak publik.

## Routes halaman versus API

Route pages pada app/routes.ts mengembalikan data loader untuk rendering (misalnya canonical, metadata, ringkasan chapter/sesi), sedangkan API JSON di atas terdaftar/didispatch oleh workers/app.ts. Sebagian interaksi editor/solver berjalan di browser dan tidak memiliki request API backend.

## ENV tambahan teridentifikasi dari handler

Selain key MCP dan binding yang telah dicatat sebelumnya, auth handler membaca:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_REDIRECT_URI`
- `ADMIN_EMAILS` (dipakai helper admin; nama variabel diturunkan dari helper dan perlu dicocokkan konfigurasi Env)

