import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Lightbulb, Sparkles, Target } from "lucide-react";
import type { ReactNode } from "react";

import CodeBlock from "~/pages/computational-logic/sessions/session-1/components/CodeBlock";
import SessionNavigation from "~/pages/computational-logic/sessions/session-1/components/SessionNavigation";
import "~/pages/computational-logic/sessions/session-1/session-1.css";
import type { HeroIcon, MdNode, SessionDoc } from "./types";
import { Widget } from "./widgets";

/* Merender SessionDoc (hasil parse markdown) dengan tampilan halaman sesi yang sama
   seperti View.tsx lama: hero, section bernomor, daftar isi samping, navigasi. */

const ICONS: Record<HeroIcon, typeof BookOpen> = { BookOpen, Lightbulb, CheckCircle2, Target, Clock, Sparkles };

function text(node: MdNode): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(text).join("");
}

function inline(nodes: MdNode[] = []): ReactNode[] {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return node.value;
      case "strong":
        return <strong key={i}>{inline(node.children)}</strong>;
      case "emphasis":
        return <em key={i}>{inline(node.children)}</em>;
      case "delete":
        return <del key={i}>{inline(node.children)}</del>;
      case "inlineCode":
        return <code key={i}>{node.value}</code>;
      case "break":
        return <br key={i} />;
      case "link":
        return (
          <a key={i} href={node.url}>
            {inline(node.children)}
          </a>
        );
      default:
        return text(node);
    }
  });
}

function listItemContent(item: MdNode): ReactNode {
  const kids = item.children ?? [];
  if (kids.length === 1 && kids[0].type === "paragraph") return inline(kids[0].children);
  return blocks(kids);
}

function DataTable({ node, caption }: { node: MdNode; caption?: string }) {
  const [head, ...body] = node.children ?? [];
  return (
    <div className="session-one-table-wrap">
      <table className="session-one-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {(head?.children ?? []).map((cell, i) => (
              <th scope="col" key={i}>
                {inline(cell.children)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, r) => (
            <tr key={r}>
              {(row.children ?? []).map((cell, c) =>
                c === 0 ? (
                  <th scope="row" key={c}>
                    {inline(cell.children)}
                  </th>
                ) : (
                  <td key={c}>{inline(cell.children)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Kartu: setiap `### Judul` di dalam :::cards memulai kartu baru. */
function Cards({ node }: { node: MdNode }) {
  const label = node.attributes?.label ?? "";
  const cards: { title: string; body: MdNode[] }[] = [];
  for (const child of node.children ?? []) {
    if (child.type === "heading") cards.push({ title: text(child), body: [] });
    else cards.at(-1)?.body.push(child);
  }
  return (
    <div className="session-one-card-grid session-one-card-grid-2">
      {cards.map((card, i) => (
        <article key={card.title}>
          {label && (
            <span>
              {label} {i + 1}
            </span>
          )}
          <h4>{card.title}</h4>
          {blocks(card.body)}
        </article>
      ))}
    </div>
  );
}

function directive(node: MdNode, key: number): ReactNode {
  const kids = node.children ?? [];
  switch (node.name) {
    case "callout":
      return (
        <div className="session-one-callout" key={key}>
          {node.attributes?.title && <strong>{node.attributes.title}</strong>}
          {blocks(kids)}
        </div>
      );
    case "example":
      return (
        <div className="session-one-example" key={key}>
          {blocks(kids)}
        </div>
      );
    case "box":
      return (
        <div className="session-one-connective" key={key}>
          {blocks(kids)}
        </div>
      );
    case "objectives": {
      const items = kids.find((k) => k.type === "list")?.children ?? [];
      return (
        <ol className="session-one-objectives" key={key}>
          {items.map((item, i) => (
            <li key={i}>
              <ArrowRight size={16} />
              {listItemContent(item)}
            </li>
          ))}
        </ol>
      );
    }
    case "cards":
      return <Cards node={node} key={key} />;
    case "table": {
      const table = kids.find((k) => k.type === "table");
      return table ? <DataTable node={table} caption={node.attributes?.caption ?? undefined} key={key} /> : null;
    }
    default:
      return null;
  }
}

function block(node: MdNode, key: number): ReactNode {
  switch (node.type) {
    case "paragraph":
      return <p key={key}>{inline(node.children)}</p>;
    case "heading":
      return node.depth === 3 ? (
        <h3 key={key}>{inline(node.children)}</h3>
      ) : (
        <h4 key={key}>{inline(node.children)}</h4>
      );
    case "list": {
      const items = (node.children ?? []).map((item, i) => <li key={i}>{listItemContent(item)}</li>);
      return node.ordered ? (
        <ol className="session-one-list session-one-list-numbered" key={key}>
          {items}
        </ol>
      ) : (
        <ul className="session-one-list" key={key}>
          {items}
        </ul>
      );
    }
    case "code":
      if (node.lang === "widget" && node.data?.widget) {
        return <Widget name={node.data.widget} props={node.data.props} key={key} />;
      }
      return <CodeBlock key={key}>{node.value ?? ""}</CodeBlock>;
    case "table":
      return <DataTable node={node} key={key} />;
    case "blockquote":
      return <blockquote key={key}>{blocks(node.children)}</blockquote>;
    case "thematicBreak":
      return <hr key={key} />;
    case "containerDirective":
      return directive(node, key);
    default:
      return null;
  }
}

function blocks(nodes: MdNode[] = []): ReactNode[] {
  return nodes.map((node, i) => block(node, i));
}

export default function SessionRenderer({ doc }: { doc: SessionDoc }) {
  const { meta, sections } = doc;
  const titleId = `session-${meta.session}-title`;
  const tocSections = sections.map((s) => ({ id: s.id, label: s.toc }));

  return (
    <main className="session-one-page">
      <header className="computational-header">
        <a className="computational-back-link" href={`/${meta.course}`}>
          <ArrowLeft size={15} /> Computational Logic
        </a>
        <span className="computational-session-progress">{meta.progress}</span>
      </header>

      <section className="session-one-hero" aria-labelledby={titleId}>
        <div className="computational-section-label">{meta.label}</div>
        <h1 id={titleId}>{meta.title}</h1>
        <p>{meta.summary}</p>
        {meta.heroMeta.length > 0 && (
          <div className="session-one-hero-meta">
            {meta.heroMeta.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <span key={item.text}>
                  <Icon size={14} /> {item.text}
                </span>
              );
            })}
          </div>
        )}
        {blocks(doc.intro)}
      </section>

      <div className="session-one-layout">
        <article className="session-one-main">
          {sections.map((section) => (
            <section
              key={section.id}
              className={section.variant === "knowledge" ? "session-one-section session-one-knowledge" : "session-one-section"}
              aria-labelledby={section.id}
            >
              <div className="session-one-heading">
                <span>{section.number}</span>
                <h2 id={section.id}>{section.title}</h2>
              </div>
              {blocks(section.nodes)}
            </section>
          ))}
        </article>

        <aside className="session-one-toc" aria-label="Daftar isi sesi">
          <SessionNavigation
            sections={tocSections}
            storageKey={`inside-lab:${meta.course}:session-${meta.session}:read-sections:v1`}
          />
          {meta.next && (
            <div className="session-one-toc-note">
              <strong>Setelah sesi ini</strong>
              <p>{meta.next.note}</p>
              <a href={meta.next.href}>
                Sesi berikutnya <ArrowRight size={14} />
              </a>
            </div>
          )}
        </aside>
      </div>

      <nav className="computational-session-navigation" aria-label="Navigasi sesi">
        {meta.prev ? (
          <a href={meta.prev}>
            <ArrowLeft size={15} /> Sesi sebelumnya
          </a>
        ) : (
          <span />
        )}
        {meta.next ? (
          <a href={meta.next.href}>
            Sesi berikutnya <ArrowRight size={15} />
          </a>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
