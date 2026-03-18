import * as React from "react";

type Props = {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
};

export default function DarkModeToggle({ pressed, onPressedChange }: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={pressed ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => onPressedChange(!pressed)}
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <span className="sr-only">{pressed ? "Dark mode enabled" : "Dark mode disabled"}</span>
      <div className="relative h-5 w-5">
        {/* Sun */}
        <svg
          viewBox="0 0 24 24"
          className="absolute inset-0 h-5 w-5 text-zinc-900 transition-all duration-200 dark:scale-75 dark:opacity-0 dark:text-zinc-100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M4.93 4.93l1.41 1.41" />
          <path d="M17.66 17.66l1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M4.93 19.07l1.41-1.41" />
          <path d="M17.66 6.34l1.41-1.41" />
        </svg>
        {/* Moon */}
        <svg
          viewBox="0 0 24 24"
          className="absolute inset-0 h-5 w-5 scale-75 text-zinc-900 opacity-0 transition-all duration-200 dark:scale-100 dark:opacity-100 dark:text-zinc-100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      </div>
    </button>
  );
}

