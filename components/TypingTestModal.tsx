"use client";

import { useCallback, useEffect, useState } from "react";
import { RotateCcw, X } from "lucide-react";
import { playPress, playTick } from "@/lib/sound";

const WORD_POOL = [
  "nextjs", "react", "typescript", "supabase", "postgres", "tailwind",
  "pila", "pisoblox", "linkd", "queue", "deploy", "server", "router",
  "packet", "network", "express", "nodejs", "docker", "github", "commit",
  "layout", "pixel", "halftone", "support", "restock", "delivery", "order",
  "shopify", "discord", "chrome", "static", "export", "database", "query",
  "schema", "client", "build", "debug", "ship", "clean", "fast", "minimal",
];

const KEYBOARD_ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
];

function buildPrompt(count = 24): string {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    out.push(WORD_POOL[(i * 7 + Math.floor(Math.random() * WORD_POOL.length)) % WORD_POOL.length]);
  }
  return out.join(" ");
}

export function TypingTestModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [text, setText] = useState(() => buildPrompt());
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const reset = useCallback(() => {
    playPress();
    setText(buildPrompt());
    setTyped("");
    setStartedAt(null);
    setFinishedAt(null);
  }, []);

  useEffect(() => {
    if (!open || !startedAt || finishedAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 120);
    return () => window.clearInterval(id);
  }, [open, startedAt, finishedAt]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        reset();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || finishedAt) return;

      if (e.key === "Backspace") {
        e.preventDefault();
        setTyped((prev) => prev.slice(0, -1));
        return;
      }

      if (e.key.length === 1) {
        e.preventDefault();
        const k = e.key.toLowerCase();
        setActiveKey(k);
        playTick();
        window.setTimeout(() => setActiveKey((curr) => (curr === k ? null : curr)), 110);

        const ts = Date.now();
        if (!startedAt) {
          setStartedAt(ts);
          setNow(ts);
        }
        setTyped((prev) => {
          const next = prev + e.key;
          if (next.length >= text.length) {
            setFinishedAt(ts);
          }
          return next;
        });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose, reset, startedAt, finishedAt, text.length]);

  if (!open) return null;

  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === text[i]) correct++;
  }
  const elapsedMin = startedAt ? Math.max(((finishedAt ?? now) - startedAt) / 60000, 0.01) : 0;
  const wpm = startedAt ? Math.round(correct / 5 / elapsedMin) : 0;
  const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
  const nextChar = text[typed.length]?.toLowerCase() ?? "";

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-bg/85 backdrop-blur-md px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pixel typing test"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] rounded-2xl border border-gray-200 bg-bg p-6 sm:p-8 shadow-modal reveal-item"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-pixel text-2xl text-ink lowercase leading-none">
              typing test
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-1.5">
              start typing · tab to restart · esc to close
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={reset}
              aria-label="Restart typing test"
              className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 text-gray-500 hover:border-gray-300 hover:text-ink"
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close typing test"
              className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 text-gray-500 hover:border-gray-300 hover:text-ink"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Live WPM & accuracy strip */}
        <div className="grid grid-cols-3 divide-x divide-gray-200 border-y border-gray-200 py-3 mb-6 tabular">
          <div className="pr-4">
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">wpm</p>
            <p className="font-pixel text-2xl text-ink leading-tight mt-0.5">{wpm}</p>
          </div>
          <div className="px-4">
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">accuracy</p>
            <p className="font-pixel text-2xl text-ink leading-tight mt-0.5">{accuracy}%</p>
          </div>
          <div className="pl-4">
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">progress</p>
            <p className="font-pixel text-2xl text-ink leading-tight mt-0.5">
              {typed.length}/{text.length}
            </p>
          </div>
        </div>

        {/* Pixel word stream */}
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 mb-6 font-pixel text-lg sm:text-xl leading-[1.85] select-none break-words">
          {text.split("").map((ch, idx) => {
            const isTyped = idx < typed.length;
            const isCurrent = idx === typed.length;
            const isWrong = isTyped && typed[idx] !== ch;
            return (
              <span
                key={idx}
                className={`relative ${
                  isWrong
                    ? "bg-ink text-bg rounded-[2px] px-[1px]"
                    : isTyped
                      ? "text-ink"
                      : "text-gray-400"
                }`}
              >
                {isCurrent && (
                  <span
                    className="absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] bg-ink"
                    style={{ animation: "caretBlink 1.05s step-end infinite" }}
                    aria-hidden="true"
                  />
                )}
                {ch}
              </span>
            );
          })}
        </div>

        {/* Interactive virtual QWERTY keyboard */}
        <div className="hidden sm:flex flex-col items-center gap-1.5 select-none" aria-hidden="true">
          {KEYBOARD_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-1.5">
              {row.map((key, keyIdx) => {
                const isNext = nextChar === key;
                const isActive = activeKey === key;
                return (
                  <div
                    key={key}
                    style={{ animationDelay: `${(rowIdx * 8 + keyIdx) * 14}ms` }}
                    className={`tt-key grid h-9 w-9 place-items-center font-mono text-[11px] uppercase ${
                      isActive ? "is-active" : isNext ? "is-next" : ""
                    }`}
                  >
                    {key}
                  </div>
                );
              })}
            </div>
          ))}
          <div
            className={`tt-key mt-0.5 grid h-8 w-52 place-items-center font-mono text-[10px] uppercase tracking-widest ${
              activeKey === " " ? "is-active" : nextChar === " " ? "is-next" : ""
            }`}
          >
            space
          </div>
        </div>
      </div>
    </div>
  );
}
