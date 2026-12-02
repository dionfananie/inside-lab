import type { FormEvent } from 'react';
import { ArrowLeft, LogIn, Save, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router';

import { InsideLabBrand } from '~/components/inside-lab-brand';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { NativeSelect, NativeSelectOption } from '~/components/ui/native-select';
import { googleLoginUrl } from '~/lib/auth';

import { useSettings, type SettingsModel } from './useSettings';

function AccessState({ model }: { model: SettingsModel }) {
  if (model.status === 'loading') {
    return (
      <section className="settings-card settings-access" aria-busy="true">
        <ShieldAlert size={28} aria-hidden="true" />
        <h1>Memuat pengaturan…</h1>
      </section>
    );
  }

  if (model.status === 'guest') {
    return (
      <section className="settings-card settings-access" aria-labelledby="settings-guest">
        <ShieldAlert size={28} aria-hidden="true" />
        <h1 id="settings-guest">Masuk untuk membuka pengaturan</h1>
        <p>Pengaturan akun hanya bisa dibuka setelah kamu masuk.</p>
        <a className="settings-link-button" href={googleLoginUrl('/settings')}>
          <LogIn size={16} aria-hidden="true" /> Lanjutkan dengan Google
        </a>
      </section>
    );
  }

  return (
    <section className="settings-card settings-access" aria-labelledby="settings-error">
      <ShieldAlert size={28} aria-hidden="true" />
      <h1 id="settings-error">Gagal memuat pengaturan</h1>
      <p>{model.error || 'Terjadi kesalahan yang tidak diketahui.'}</p>
      <button className="settings-link-button" type="button" onClick={model.retry}>
        Coba lagi
      </button>
    </section>
  );
}

function SettingsForm({ model }: { model: SettingsModel }) {
  const profile = model.profile;
  if (!profile) return null;

  const saving = model.save.kind === 'saving';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void model.submit();
  }

  return (
    <section className="settings-card" aria-labelledby="settings-title">
      <span className="settings-label">INSIDELAB / PENGATURAN</span>
      <h1 id="settings-title">Pengaturan akun</h1>
      <p className="settings-intro">
        Nama dan email diambil dari akun Google. Kamu hanya bisa mengubah NIM dan kelas.
      </p>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="settings-field">
          <label htmlFor="settings-name">Nama</label>
          <Input
            id="settings-name"
            className="settings-input"
            value={profile.name ?? ''}
            readOnly
            aria-readonly="true"
          />
        </div>

        <div className="settings-field">
          <label htmlFor="settings-email">Email</label>
          <Input
            id="settings-email"
            className="settings-input"
            type="email"
            value={profile.email}
            readOnly
            aria-readonly="true"
          />
        </div>

        <div className="settings-field">
          <label htmlFor="settings-nim">NIM</label>
          <Input
            id="settings-nim"
            name="nim"
            className="settings-input"
            value={model.nim}
            onChange={(event) => model.changeNim(event.target.value)}
            inputMode="numeric"
            autoComplete="off"
            maxLength={20}
            placeholder="Masukkan NIM"
            aria-invalid={model.nimError ? true : undefined}
            aria-describedby="settings-nim-hint"
          />
          <p
            id="settings-nim-hint"
            className={model.nimError ? 'settings-hint is-error' : 'settings-hint'}
          >
            {model.nimError || 'Hanya angka, 8-20 digit.'}
          </p>
        </div>

        <div className="settings-field">
          <label htmlFor="settings-kelas">Kelas</label>
          <NativeSelect
            id="settings-kelas"
            name="kelas"
            className="settings-select"
            value={model.kelas}
            onChange={(event) => model.changeKelas(event.target.value)}
            aria-describedby="settings-kelas-hint"
          >
            <NativeSelectOption value="">Pilih kelas</NativeSelectOption>
            {model.kelasOptions.map((option) => (
              <NativeSelectOption key={option} value={option}>
                {option}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <p id="settings-kelas-hint" className="settings-hint">
            {model.kelasOptions.length === 0
              ? 'Belum ada kelas yang tersedia. Hubungi dosen untuk menambahkan kelas.'
              : 'Pilih salah satu kelas yang tersedia.'}
          </p>
        </div>

        <div className="settings-actions">
          <Button type="submit" className="settings-save" disabled={!model.canSave}>
            <Save size={16} aria-hidden="true" />
            {saving ? 'Menyimpan…' : 'Simpan'}
          </Button>
          <p
            className={
              model.save.kind === 'error'
                ? 'settings-feedback is-error'
                : model.save.kind === 'saved'
                  ? 'settings-feedback is-success'
                  : 'settings-feedback'
            }
            role="status"
            aria-live="polite"
          >
            {model.save.kind === 'saved' && 'Perubahan tersimpan.'}
            {model.save.kind === 'error' && model.save.message}
          </p>
        </div>
      </form>
    </section>
  );
}

export default function SettingsPage() {
  const model = useSettings();

  return (
    <main className="settings-page">
      <header className="settings-header">
        <InsideLabBrand area="Pengaturan" />
        <Link className="settings-back" to="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Kembali
        </Link>
      </header>

      <div className="settings-main">
        {model.status === 'ready' ? <SettingsForm model={model} /> : <AccessState model={model} />}
      </div>
    </main>
  );
}
