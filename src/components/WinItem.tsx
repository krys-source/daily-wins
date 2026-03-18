type Props = {
  dateLabel: string;
  emoji: string;
  text: string;
  onDelete?: () => void;
};

export default function WinItem({ dateLabel, emoji, text, onDelete }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm transition hover:shadow-soft dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.06] sm:px-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-lg dark:bg-white/10">
          {emoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{dateLabel}</div>
            {onDelete ? (
              <button
                type="button"
                onClick={onDelete}
                aria-label="Delete win"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 shadow-sm transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6h18" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                </svg>
              </button>
            ) : null}
          </div>
          <div className="mt-1 whitespace-pre-wrap text-[15px] leading-6 text-zinc-900 dark:text-zinc-100">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
}

