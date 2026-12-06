"use client";

import { Monitor, Sun, Moon, Volume2, VolumeX } from "lucide-react";
import { useTheme, Theme } from "./ThemeProvider";
import { playToggle } from "@/lib/sound";

const OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "system", label: "System theme", icon: Monitor },
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
];

export function ThemeToggle() {
  const { theme, setTheme, soundOn, toggleSound } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <div
        className="inline-flex items-center rounded-full border border-gray-200 bg-bg p-[2px]"
        role="group"
        aria-label="Theme"
      >
        {OPTIONS.map(({ value, label, icon: Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              type="button"
              title={label}
              aria-label={label}
              aria-pressed={active}
              onClick={(e) => {
                playToggle();
                const rect = e.currentTarget.getBoundingClientRect();
                setTheme(value, {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className={`grid h-[26px] w-[26px] place-items-center rounded-full transition-colors ${
                active
                  ? "bg-ink text-bg"
                  : "text-gray-400 hover:text-ink"
              }`}
            >
              <Icon size={13} strokeWidth={1.9} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleSound}
        title={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
        aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
        aria-pressed={soundOn}
        className="grid h-[30px] w-[30px] place-items-center rounded-full border border-gray-200 bg-bg text-gray-500 hover:border-gray-300 hover:text-ink transition-colors"
      >
        {soundOn ? (
          <Volume2 size={13} strokeWidth={1.9} aria-hidden="true" />
        ) : (
          <VolumeX size={13} strokeWidth={1.9} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
