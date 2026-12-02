export type Profile = {
  name: string | null;
  email: string;
  nim: string | null;
  kelas: string | null;
};

export type SettingsStatus = 'loading' | 'ready' | 'guest' | 'error';

export type SaveState =
  | { kind: 'idle' }
  | { kind: 'saving' }
  | { kind: 'saved' }
  | { kind: 'error'; message: string };
