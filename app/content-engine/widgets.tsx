import type { ReactNode } from "react";

import KnowledgeCheck from "~/pages/computational-logic/check/KnowledgeCheck";
import TruthTable from "~/pages/computational-logic/components/TruthTable";
import TruthTableQuiz from "~/pages/computational-logic/components/TruthTableQuiz";
import { sessionOneCheck } from "~/pages/computational-logic/sessions/session-1/check";
import { sessionTwoCheck } from "~/pages/computational-logic/sessions/session-2/check";
import { sessionThreeCheck } from "~/pages/computational-logic/sessions/session-3/check";
import { sessionFourCheck } from "~/pages/computational-logic/sessions/session-4/check";
import { sessionFiveCheck } from "~/pages/computational-logic/sessions/session-5/check";
import { sessionSixCheck } from "~/pages/computational-logic/sessions/session-6/check";
import { sessionSevenCheck } from "~/pages/computational-logic/sessions/session-7/check";
import { sessionNineCheck } from "~/pages/computational-logic/sessions/session-9/check";
import { sessionTenCheck } from "~/pages/computational-logic/sessions/session-10/check";
import type { WidgetName, WidgetProps } from "./widgets.schema";

/* Registry: nama widget di markdown → komponen React.
   Props sudah divalidasi parser dengan skema di widgets.schema.ts. */

const KNOWLEDGE_CHECKS = {
  1: sessionOneCheck,
  2: sessionTwoCheck,
  3: sessionThreeCheck,
  4: sessionFourCheck,
  5: sessionFiveCheck,
  6: sessionSixCheck,
  7: sessionSevenCheck,
  9: sessionNineCheck,
  10: sessionTenCheck,
} as const;

const WIDGETS: { [N in WidgetName]: (props: WidgetProps<N>) => ReactNode } = {
  TruthTable: (props) => <TruthTable {...props} />,
  TruthTableQuiz: (props) => <TruthTableQuiz {...props} />,
  KnowledgeCheck: ({ session }) => {
    const check = KNOWLEDGE_CHECKS[session as keyof typeof KNOWLEDGE_CHECKS];
    if (!check) return <p>Knowledge check sesi {session} belum tersedia.</p>;
    return <KnowledgeCheck check={check} sessionId={session} />;
  },
};

export function Widget({ name, props }: { name: string; props: unknown }) {
  const render = WIDGETS[name as WidgetName] as ((p: unknown) => ReactNode) | undefined;
  if (!render) return null;
  return <>{render(props)}</>;
}
