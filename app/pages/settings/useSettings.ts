import { useEffect, useState } from 'react';

import type { Profile, SaveState, SettingsStatus } from './types';

type HttpError = Error & { status?: number };

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { credentials: 'same-origin', ...init });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    const error = new Error(data.error ?? 'Terjadi kesalahan.') as HttpError;
    error.status = response.status;
    throw error;
  }
  return data;
}

// Aturan yang sama dengan workers/api/profile.ts, jaga agar tetap sinkron.
const NIM_PATTERN = /^\d{8,20}$/;
export const NIM_ERROR = 'NIM hanya boleh berisi angka (8-20 digit).';

export function useSettings() {
  const [status, setStatus] = useState<SettingsStatus>('loading');
  const [error, setError] = useState('');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nim, setNim] = useState('');
  const [kelas, setKelas] = useState('');
  // Daftar kelas yang sudah diinput admin (tabel classes), bukan daftar tetap di kode.
  const [classes, setClasses] = useState<string[]>([]);
  const [save, setSave] = useState<SaveState>({ kind: 'idle' });
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load(): Promise<void> {
      setStatus('loading');
      setError('');
      try {
        const [data, classesData] = await Promise.all([
          requestJson<{ profile: Profile }>('/api/profile'),
          requestJson<{ classes: string[] }>('/api/classes'),
        ]);
        if (cancelled) return;
        setClasses(classesData.classes);
        setProfile(data.profile);
        setNim(data.profile.nim ?? '');
        setKelas(data.profile.kelas ?? '');
        setStatus('ready');
      } catch (err) {
        if (cancelled) return;
        const e = err as HttpError;
        if (e.status === 401) {
          setStatus('guest');
        } else {
          setError(e.message);
          setStatus('error');
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [revision]);

  const trimmedNim = nim.trim();
  const nimError = trimmedNim !== '' && !NIM_PATTERN.test(trimmedNim) ? NIM_ERROR : '';
  const dirty = trimmedNim !== (profile?.nim ?? '') || kelas !== (profile?.kelas ?? '');
  const canSave = dirty && !nimError && save.kind !== 'saving';

  // Kelas yang sudah tersimpan tapi tidak ada di daftar tetap ditampilkan, supaya tidak hilang diam-diam.
  const savedKelas = profile?.kelas ?? '';
  const kelasOptions =
    savedKelas && !classes.some((name) => name.toLowerCase() === savedKelas.toLowerCase())
      ? [...classes, savedKelas]
      : classes;

  function resetSaveFeedback(): void {
    if (save.kind === 'saved' || save.kind === 'error') setSave({ kind: 'idle' });
  }

  function changeNim(value: string): void {
    setNim(value);
    resetSaveFeedback();
  }

  function changeKelas(value: string): void {
    setKelas(value);
    resetSaveFeedback();
  }

  async function submit(): Promise<void> {
    if (!canSave) return;
    setSave({ kind: 'saving' });
    try {
      const data = await requestJson<{ profile: Profile }>('/api/profile', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ nim: trimmedNim, kelas }),
      });
      setProfile(data.profile);
      setNim(data.profile.nim ?? '');
      setKelas(data.profile.kelas ?? '');
      setSave({ kind: 'saved' });
    } catch (err) {
      const e = err as HttpError;
      if (e.status === 401) {
        setStatus('guest');
        return;
      }
      setSave({ kind: 'error', message: e.message });
    }
  }

  function retry(): void {
    setRevision((current) => current + 1);
  }

  return {
    status,
    error,
    profile,
    nim,
    nimError,
    kelas,
    kelasOptions,
    canSave,
    save,
    changeNim,
    changeKelas,
    submit,
    retry,
  };
}

export type SettingsModel = ReturnType<typeof useSettings>;
