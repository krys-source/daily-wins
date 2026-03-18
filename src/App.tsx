import * as React from "react";
import { randomPositiveEmoji } from "./lib/emoji";
import { useLocalStorageState } from "./lib/useLocalStorageState";
import DarkModeToggle from "./components/DarkModeToggle";
import WinItem from "./components/WinItem";
import { popWinConfetti } from "./lib/confetti";

type Win = {
  id: string;
  createdAt: string; // ISO
  text: string;
  emoji: string;
};

const WINS_KEY = "daily-wins:wins";
const THEME_KEY = "daily-wins:theme";

function createId() {
  if ("randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "2-digit"
  }).format(d);
}

function csvEscape(value: string) {
  const v = value ?? "";
  const needs = /[",\n\r]/.test(v);
  const escaped = v.replace(/"/g, '""');
  return needs ? `"${escaped}"` : escaped;
}

export default function App() {
  const [theme, setTheme] = useLocalStorageState<"light" | "dark">(THEME_KEY, () => {
    const prefersDark = typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    return prefersDark ? "dark" : "light";
  });
  const [wins, setWins] = useLocalStorageState<Win[]>(WINS_KEY, []);
  const [draft, setDraft] = React.useState("");
  const inputRef = React.useRef<HTMLTextAreaElement | null>(null);

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addWin = React.useCallback(() => {
    const text = draft.trim();
    if (!text) return;

    const now = new Date();
    const next: Win = {
      id: createId(),
      createdAt: now.toISOString(),
      text,
      emoji: randomPositiveEmoji()
    };

    setWins((prev) => [next, ...prev]);
    setDraft("");
    void popWinConfetti();
  }, [draft, setWins]);

  const deleteWin = React.useCallback(
    (id: string) => {
      const ok = window.confirm("Delete this win? This can't be undone.");
      if (!ok) return;
      setWins((prev) => prev.filter((w) => w.id !== id));
    },
    [setWins]
  );

  const exportCsv = React.useCallback(() => {
    const header = ["createdAt", "dateLabel", "emoji", "text"].join(",");
    const rows = wins.map((w) =>
      [
        csvEscape(w.createdAt),
        csvEscape(formatDate(w.createdAt)),
        csvEscape(w.emoji),
        csvEscape(w.text)
      ].join(",")
    );
    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `daily-wins-${stamp}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [wins]);

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-[#070A12] dark:text-zinc-100">
      <div className="min-h-dvh w-full px-4 py-6 [padding-bottom:max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-10">
        <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-2xl flex-col justify-center sm:min-h-[calc(100dvh-5rem)]">
        <header className="flex items-start justify-between gap-4">
          <div className="select-none">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
              Daily Wins
              <span className="text-[10px] font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">minimal</span>
            </div>
            <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Capture one small win.
              <span className="text-zinc-500 dark:text-zinc-400"> Every day.</span>
            </h1>
            <p className="mt-3 max-w-prose text-pretty text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Add a quick note. It’s saved on this device.
            </p>
          </div>

          <DarkModeToggle
            pressed={theme === "dark"}
            onPressedChange={(v) => setTheme(v ? "dark" : "light")}
          />
        </header>

        <main className="mt-8">
          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-white/[0.04] dark:shadow-softDark sm:p-5">
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-300" htmlFor="win">
              What’s your win today?
            </label>
            <div className="mt-2">
              <textarea
                id="win"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") addWin();
                }}
                rows={4}
                placeholder="Shipped a feature, took a walk, replied to that email…"
                className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-[15px] leading-6 text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-zinc-300 focus:bg-white focus:ring-4 focus:ring-zinc-200/60 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/20 dark:focus:bg-white/10 dark:focus:ring-white/10"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Tip: <span className="font-medium">⌘/Ctrl</span> + <span className="font-medium">Enter</span> to add
              </div>
              <button
                type="button"
                onClick={addWin}
                disabled={!draft.trim()}
                className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-zinc-900"
              >
                Add Win
              </button>
            </div>
          </section>

          <section className="mt-6">
            <div className="mb-3 flex items-end justify-between">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Wins</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={exportCsv}
                  disabled={wins.length === 0}
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  Export CSV
                </button>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">{wins.length} total</div>
              </div>
            </div>

            {wins.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-white/60 p-6 text-sm text-zinc-600 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-300">
                No wins yet. Add your first one above.
              </div>
            ) : (
              <ul className="space-y-3">
                {wins.map((w) => (
                  <li key={w.id}>
                    <WinItem
                      dateLabel={formatDate(w.createdAt)}
                      emoji={w.emoji}
                      text={w.text}
                      onDelete={() => deleteWin(w.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>
        </div>
      </div>
    </div>
  );
}

