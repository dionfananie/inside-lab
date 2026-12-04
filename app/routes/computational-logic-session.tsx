import type { Route } from "./+types/computational-logic-session";

import { loadSessionDoc } from "~/content-engine/load.server";
import SessionRenderer from "~/content-engine/SessionRenderer";
import { canonicalOf, socialMeta } from "~/lib/seo";
import { useTrackSessionView } from "~/lib/session-views";
import { findLogicSession } from "~/pages/computational-logic/data";
import ComputationalLogicSession from "~/pages/computational-logic/SessionView";
import "~/pages/computational-logic/computational-logic.css";
import "~/pages/computational-logic/check/check.css";

export async function loader({ request, params, context }: Route.LoaderArgs) {
  const session = findLogicSession(params.sessionId);
  if (!session) throw new Response("Sesi tidak ditemukan", { status: 404 });

  // Materi dari D1 jika ada; `?source=legacy` memaksa tampilan lama untuk perbandingan.
  const legacy = new URL(request.url).searchParams.get("source") === "legacy";
  const doc = legacy
    ? null
    : await loadSessionDoc(context.cloudflare.env.inside_lab_db, "computational-logic", session.session);

  return { canonical: canonicalOf(request.url), session, doc };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const title = `Sesi ${loaderData.session.session}: ${loaderData.session.topic} — insideLab`;
  const description = loaderData.session.target;
  return [
    { title },
    { name: "description", content: description },
    ...socialMeta({ canonical: loaderData.canonical, title, description }),
  ];
};

export default function ComputationalLogicSessionRoute({ loaderData }: Route.ComponentProps) {
  useTrackSessionView(loaderData.session.session);
  if (loaderData.doc) return <SessionRenderer doc={loaderData.doc} />;
  return <ComputationalLogicSession sessionId={loaderData.session.session} />;
}
