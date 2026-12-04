import remarkDirective from "remark-directive";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

import { HERO_ICONS, type DocSection, type MdNode, type SessionDoc } from "./types";
import { WIDGET_SCHEMAS, isWidgetName } from "./widgets.schema";

/* Markdown materi → SessionDoc yang siap dirender.
   Dipakai loader (server) dan scripts/seed-content.ts, supaya validasinya sama. */

export class ContentError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Materi tidak valid:\n- ${problems.join("\n- ")}`);
  }
}

const frontmatterSchema = z.object({
  course: z.string().min(1),
  session: z.number().int().positive(),
  title: z.string().min(1),
  label: z.string().min(1),
  summary: z.string().min(1),
  progress: z.string().min(1),
  meta: z.array(z.object({ icon: z.enum(HERO_ICONS), text: z.string() })).default([]),
  prev: z.string().optional(),
  next: z.object({ href: z.string(), note: z.string() }).optional(),
  status: z.enum(["draft", "published"]).default("draft"),
});

/** Container directive yang boleh dipakai, beserta atribut yang dikenali. */
const CONTAINER_DIRECTIVES: Record<string, string[]> = {
  callout: ["title"],
  example: [],
  objectives: [],
  box: [],
  cards: ["label"],
  table: ["caption"],
};

const processor = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]).use(remarkGfm).use(remarkDirective);

type RawNode = MdNode & { position?: unknown; children?: RawNode[] };

function plainText(node: MdNode): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(plainText).join("");
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Atribut heading di akhir judul: `## Judul {#id toc="Label" variant="knowledge"}` */
function parseHeadingAttrs(text: string) {
  const match = text.match(/\s*\{([^}]*)\}\s*$/);
  if (!match) return { title: text.trim(), attrs: {} as Record<string, string> };
  const attrs: Record<string, string> = {};
  for (const part of match[1].matchAll(/#([\w-]+)|(\w+)="([^"]*)"/g)) {
    if (part[1]) attrs.id = part[1];
    else attrs[part[2]] = part[3];
  }
  return { title: text.slice(0, match.index).trim(), attrs };
}

function clean(node: RawNode, problems: string[]): MdNode | null {
  const { position: _position, children, ...rest } = node;
  const out: MdNode = { ...rest };

  if (node.type === "html") {
    problems.push("HTML mentah tidak diizinkan di materi.");
    return null;
  }

  // `:kata` di tengah kalimat terbaca sebagai text directive; kembalikan jadi teks biasa.
  if (node.type === "textDirective") {
    const inner = (children ?? []).map(plainText).join("");
    return { type: "text", value: `:${node.name}${inner ? `[${inner}]` : ""}` };
  }

  if (node.type === "leafDirective") {
    problems.push(`Directive "::${node.name}" tidak dikenal.`);
    return null;
  }

  if (node.type === "containerDirective") {
    const allowed = CONTAINER_DIRECTIVES[node.name ?? ""];
    if (!allowed) {
      problems.push(`Directive ":::${node.name}" tidak dikenal.`);
      return null;
    }
    for (const key of Object.keys(node.attributes ?? {})) {
      if (!allowed.includes(key)) problems.push(`Atribut "${key}" tidak dikenal di ":::${node.name}".`);
    }
  }

  if (node.type === "code" && node.lang === "widget") {
    const name = (node.meta ?? "").trim();
    if (!isWidgetName(name)) {
      problems.push(`Widget "${name}" tidak terdaftar.`);
      return null;
    }
    let raw: unknown;
    try {
      raw = parseYaml(node.value ?? "");
    } catch (error) {
      problems.push(`YAML widget ${name} tidak valid: ${(error as Error).message}`);
      return null;
    }
    const result = WIDGET_SCHEMAS[name].safeParse(raw);
    if (!result.success) {
      problems.push(`Props widget ${name} salah: ${result.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
      return null;
    }
    return { type: "code", lang: "widget", meta: name, data: { widget: name, props: result.data } };
  }

  if (children) {
    out.children = children.map((child) => clean(child, problems)).filter((c): c is MdNode => c !== null);
  }
  return out;
}

export function parseSessionMarkdown(markdown: string): SessionDoc {
  const problems: string[] = [];
  const tree = processor.parse(markdown) as unknown as RawNode;
  const nodes = tree.children ?? [];

  const yamlNode = nodes[0]?.type === "yaml" ? nodes[0] : null;
  if (!yamlNode) throw new ContentError(["Frontmatter YAML (--- ... ---) wajib ada di awal file."]);

  let frontmatter: z.infer<typeof frontmatterSchema> | null = null;
  try {
    const parsed = frontmatterSchema.safeParse(parseYaml(yamlNode.value ?? ""));
    if (parsed.success) frontmatter = parsed.data;
    else problems.push(...parsed.error.issues.map((i) => `Frontmatter ${i.path.join(".")}: ${i.message}`));
  } catch (error) {
    problems.push(`Frontmatter bukan YAML valid: ${(error as Error).message}`);
  }

  const intro: MdNode[] = [];
  const sections: DocSection[] = [];
  const seenIds = new Set<string>();

  for (const raw of nodes.slice(1)) {
    if (raw.type === "heading" && raw.depth === 2) {
      const { title, attrs } = parseHeadingAttrs(plainText(raw));
      const id = attrs.id ?? slugify(title);
      if (seenIds.has(id)) problems.push(`Id section "${id}" dipakai lebih dari sekali.`);
      seenIds.add(id);
      if (attrs.variant && attrs.variant !== "knowledge") problems.push(`variant "${attrs.variant}" tidak dikenal di section "${id}".`);
      sections.push({
        id,
        number: String(sections.length + 1).padStart(2, "0"),
        title,
        toc: attrs.toc ?? title,
        variant: attrs.variant === "knowledge" ? "knowledge" : undefined,
        nodes: [],
      });
      continue;
    }
    const node = clean(raw, problems);
    if (!node) continue;
    if (sections.length === 0) intro.push(node);
    else sections[sections.length - 1].nodes.push(node);
  }

  if (sections.length === 0) problems.push("Materi belum punya section (## Judul).");
  if (problems.length > 0 || !frontmatter) throw new ContentError(problems);

  const { meta, ...rest } = frontmatter;
  return { meta: { ...rest, heroMeta: meta }, intro, sections };
}
