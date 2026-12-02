import { useState } from 'react';
import type { FormEvent } from 'react';

type ClassManagerProps = {
  classes: string[];
  onAdd: (name: string) => Promise<string>;
};

// Aturan yang sama dengan CLASS_NAME_PATTERN di workers/api/classes.ts, jaga agar tetap sinkron.
const CLASS_NAME_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;
const CLASS_NAME_ERROR =
  'Nama kelas hanya boleh berisi huruf, angka, - atau _ (maks. 20 karakter, tanpa spasi).';

export default function ClassManager({ classes, onAdd }: ClassManagerProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [added, setAdded] = useState('');
  const [saving, setSaving] = useState(false);

  const trimmed = name.trim();

  function changeName(value: string): void {
    setName(value);
    setError('');
    setAdded('');
  }

  async function submit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (saving || trimmed === '') return;
    if (!CLASS_NAME_PATTERN.test(trimmed)) {
      setError(CLASS_NAME_ERROR);
      return;
    }

    setSaving(true);
    setError('');
    setAdded('');
    const message = await onAdd(trimmed);
    setSaving(false);
    if (message) {
      setError(message);
      return;
    }
    setAdded(`Kelas ${trimmed} ditambahkan.`);
    setName('');
  }

  return (
    <section className="dashboard-classes" aria-labelledby="classes-title">
      <div className="dashboard-section-head">
        <h2 id="classes-title">Kelas</h2>
        <p>Kelas yang kamu tambahkan muncul sebagai pilihan dropdown di halaman Pengaturan mahasiswa.</p>
      </div>

      <form className="dashboard-classes-form" onSubmit={(event) => void submit(event)} noValidate>
        <label className="dashboard-filter">
          <span>Kelas baru</span>
          <input
            type="text"
            value={name}
            maxLength={20}
            autoComplete="off"
            placeholder="Contoh: Lgc01"
            aria-invalid={error ? true : undefined}
            aria-describedby="classes-feedback"
            onChange={(event) => changeName(event.target.value)}
          />
        </label>
        <button type="submit" className="dashboard-classes-submit" disabled={saving || trimmed === ''}>
          {saving ? 'Menambah…' : 'Tambah kelas'}
        </button>
      </form>

      <p
        id="classes-feedback"
        className={error ? 'dashboard-classes-feedback is-error' : 'dashboard-classes-feedback'}
        role="status"
      >
        {error || added}
      </p>

      {classes.length === 0 ? (
        <p className="dashboard-empty">Belum ada kelas. Tambahkan kelas pertama di atas.</p>
      ) : (
        <ul className="dashboard-classes-list" aria-label="Daftar kelas">
          {classes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
