import { type WireScreen, WireScreen as WireScreenSchema } from "@limia-ds/ai";

export interface HistoryEntry {
  id: string;
  title: string;
  prompt: string;
  screen: WireScreen;
  at: number;
}

const KEY = "limia-playground-history";
const MAX = 20;

/** Screens made in this browser, newest first. Kept in localStorage only. */
export function loadHistory(): HistoryEntry[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    if (!Array.isArray(raw)) return [];
    return raw.filter((entry): entry is HistoryEntry => WireScreenSchema.safeParse((entry as HistoryEntry | null)?.screen).success);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(entries.slice(0, MAX)));
  } catch {
    // Storage full or blocked: history is a convenience, so the screen still works.
  }
}
