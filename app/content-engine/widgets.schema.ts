import { z } from "zod";

/* Skema props setiap widget. Dipakai parser (server/seed) untuk menolak
   blok widget yang salah sebelum tersimpan, dan oleh renderer untuk tipe. */

const truthValue = z.enum(["T", "F"]);

const truthTable = z.object({
  caption: z.string(),
  headers: z.array(z.string()).min(1),
  rows: z.array(z.array(truthValue)).min(1),
  description: z.string().optional(),
});

export const WIDGET_SCHEMAS = {
  TruthTable: truthTable,
  TruthTableQuiz: truthTable,
  KnowledgeCheck: z.object({ session: z.number().int().positive() }),
} as const;

export type WidgetName = keyof typeof WIDGET_SCHEMAS;
export type WidgetProps<N extends WidgetName> = z.infer<(typeof WIDGET_SCHEMAS)[N]>;

export function isWidgetName(name: string): name is WidgetName {
  return Object.hasOwn(WIDGET_SCHEMAS, name);
}
