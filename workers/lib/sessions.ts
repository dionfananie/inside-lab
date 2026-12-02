// Sesi Computational Logic yang memiliki halaman. Sesi 8 adalah halaman UTS (tanpa knowledge check).
export const AVAILABLE_SESSION_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

const availableSessionSet = new Set<number>(AVAILABLE_SESSION_IDS);

export function isAvailableSessionId(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && availableSessionSet.has(value);
}
