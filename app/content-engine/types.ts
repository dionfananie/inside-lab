/* Tipe dokumen materi yang dikirim loader ke klien.
   Node mengikuti mdast (hasil remark), tanpa informasi posisi. */

export interface MdNode {
  type: string;
  value?: string;
  depth?: number;
  ordered?: boolean;
  lang?: string | null;
  meta?: string | null;
  url?: string;
  title?: string | null;
  name?: string;
  attributes?: Record<string, string | null | undefined> | null;
  align?: (string | null)[] | null;
  children?: MdNode[];
  /** Diisi parser untuk blok widget yang sudah divalidasi. */
  data?: { widget?: string; props?: unknown };
}

export const HERO_ICONS = ["BookOpen", "Lightbulb", "CheckCircle2", "Target", "Clock", "Sparkles"] as const;
export type HeroIcon = (typeof HERO_ICONS)[number];

export interface SessionMeta {
  course: string;
  session: number;
  title: string;
  label: string;
  summary: string;
  progress: string;
  heroMeta: { icon: HeroIcon; text: string }[];
  prev?: string;
  next?: { href: string; note: string };
  status: "draft" | "published";
}

export interface DocSection {
  id: string;
  number: string;
  title: string;
  toc: string;
  variant?: "knowledge";
  nodes: MdNode[];
}

export interface SessionDoc {
  meta: SessionMeta;
  intro: MdNode[];
  sections: DocSection[];
}
