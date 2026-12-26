"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { publicPath } from "@/lib/site-path";
import { playTick } from "@/lib/sound";

type TechItem = {
  name: string;
  level?: "basic" | "learning";
  icon: ReactNode;
};

type TechGroup = {
  label: string;
  items: TechItem[];
};

function AiDevStackedIcon() {
  return (
    <div
      className="relative flex items-center justify-center w-12 h-11"
      aria-hidden="true"
    >
      {/* Left: Gemini */}
      <span className="grid h-6 w-6 place-items-center rounded-md border border-gray-300/90 dark:border-white/15 bg-white dark:bg-[#1D1A17] shadow-sm -rotate-12 -mr-2.5 translate-y-0.5 transition-transform duration-300 ease-out-expo group-hover:-translate-x-1 group-hover:-rotate-12">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
          <defs>
            <linearGradient id="gem-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12.6 7.5 16.5 11.4 22 12C16.5 12.6 12.6 16.5 12 22C11.4 16.5 7.5 12.6 2 12C7.5 11.4 11.4 7.5 12 2Z"
            fill="url(#gem-grad)"
          />
        </svg>
      </span>

      {/* Center: ChatGPT */}
      <span className="relative z-10 grid h-6 w-6 place-items-center rounded-md border border-gray-300/90 dark:border-white/15 bg-[#10A37F] text-white shadow-md -translate-y-1 transition-transform duration-300 ease-out-expo group-hover:-translate-y-1.5 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
          <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L3.99 14.01A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86-5.84-3.39 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37 2.6-1.5 2.61 1.5v3l-2.6 1.5-2.61-1.5z" />
        </svg>
      </span>

      {/* Right: Claude */}
      <span className="grid h-6 w-6 place-items-center rounded-md border border-gray-300/90 dark:border-white/15 bg-[#D97757] text-white shadow-sm rotate-12 -ml-2.5 translate-y-0.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:rotate-12">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <path d="M12 3.5v17" />
          <path d="M3.5 12h17" />
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </svg>
      </span>
    </div>
  );
}

const COLUMNS: TechGroup[][] = [
  // Column 1: Languages (6) + Frontend (5)
  [
    {
      label: "Languages",
      items: [
        {
          name: "TypeScript",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <rect x="2" y="2" width="32" height="32" rx="5" fill="#3178C6" />
              <text x="19" y="27.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="15.5" fill="#FFFFFF">
                TS
              </text>
            </svg>
          ),
        },
        {
          name: "JavaScript",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <rect x="2" y="2" width="32" height="32" rx="5" fill="#F7DF1E" />
              <text x="19.5" y="27.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="15.5" fill="#16130F">
                JS
              </text>
            </svg>
          ),
        },
        {
          name: "Python",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path
                fill="#3776AB"
                d="M17.8 4C11.4 4 11.8 6.8 11.8 6.8v2.9h6.2v.9H9.3S5 10.1 5 16.7c0 6.6 3.7 6.4 3.7 6.4h2.2v-3.1s-.1-3.7 3.7-3.7h6.3s3.5.1 3.5-3.4V7.2S25 4 17.8 4zm-3.4 2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"
              />
              <path
                fill="#FFD43B"
                d="M18.2 32c6.4 0 6-2.8 6-2.8v-2.9H18v-.9h8.7s4.3.5 4.3-6.1c0-6.6-3.7-6.4-3.7-6.4h-2.2V16s.1 3.7-3.7 3.7h-6.3s-3.5-.1-3.5 3.4v5.7S11 32 18.2 32zm3.4-2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z"
              />
            </svg>
          ),
        },
        {
          name: "Java",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 5.5c1.6 2-1.6 3.6 0 5.6" stroke="#EA2D2E" />
              <path d="M20 4.5c1.6 2-1.6 3.6 0 5.6" stroke="#F89820" />
              <path d="M8 15h16v7a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-7z" stroke="#5382A1" fill="#5382A1" fillOpacity="0.18" />
              <path d="M24 17h3a2.5 2.5 0 0 1 0 5h-3" stroke="#5382A1" />
              <path d="M7 31h19" stroke="#EA2D2E" />
            </svg>
          ),
        },
        {
          name: "Rust",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <circle cx="18" cy="18" r="12.5" fill="none" stroke="#CE422B" strokeWidth="3.2" strokeDasharray="3.2 2.4" />
              <circle cx="18" cy="18" r="10.4" fill="#CE422B" fillOpacity="0.14" stroke="#DEA584" strokeWidth="1.6" />
              <text x="18" y="23.5" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="15.5" fill="#CE422B">
                R
              </text>
            </svg>
          ),
        },
        {
          name: "C++",
          level: "basic",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path d="M18 2L32 10v16L18 34 4 26V10L18 2z" fill="#00599C" />
              <path d="M18 18L32 10v16L18 34V18z" fill="#004482" />
              <path d="M18 2L32 10 18 18 4 10 18 2z" fill="#659AD2" fillOpacity="0.45" />
              <text x="18" y="22.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="11.5" fill="#FFFFFF">
                C++
              </text>
            </svg>
          ),
        },
      ],
    },
    {
      label: "Frontend",
      items: [
        {
          name: "React",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9 text-[#0891B2] dark:text-[#61DAFB]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="18" cy="18" r="2.8" fill="currentColor" />
              <ellipse cx="18" cy="18" rx="14" ry="5.6" />
              <ellipse cx="18" cy="18" rx="14" ry="5.6" transform="rotate(60 18 18)" />
              <ellipse cx="18" cy="18" rx="14" ry="5.6" transform="rotate(120 18 18)" />
            </svg>
          ),
        },
        {
          name: "Next.js",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9 text-ink" fill="currentColor" aria-hidden="true">
              <path d="M18 3a15 15 0 1 0 11.55 24.6L13.8 11.25v13.2h-2.4V8.25h2.85l15.15 15.9A15 15 0 0 0 18 3zm4.8 6.75h2.4v9.3l-2.4-2.55v-6.75z" />
            </svg>
          ),
        },
        {
          name: "Tailwind CSS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path
                fill="#06B6D4"
                d="M18 10c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C20.09 17.28 21.8 19 25.5 19c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C23.41 11.72 21.7 10 18 10z"
              />
              <path
                fill="#38BDF8"
                d="M10.5 19c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C12.59 26.28 14.3 28 18 28c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C15.91 20.72 14.2 19 10.5 19z"
              />
            </svg>
          ),
        },
        {
          name: "HTML",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path fill="#E34F26" d="M6 4l2.2 24.5L18 32l9.8-3.5L30 4H6z" />
              <path fill="#EF652A" d="M18 6v23.7l7.9-2.8L27.7 6H18z" />
              <path fill="#FFFFFF" d="M25.2 11.5H14.1l.3 3.4h10.5l-.8 9.2L18 26l-6.1-1.9-.4-4.7h3.1l.2 2.4 3.2.9 3.2-.9.4-3.9H11.5l-.8-9.5h14.8l-.3 3.1z" />
            </svg>
          ),
        },
        {
          name: "CSS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path fill="#1572B6" d="M6 4l2.2 24.5L18 32l9.8-3.5L30 4H6z" />
              <path fill="#33A9DC" d="M18 6v23.7l7.9-2.8L27.7 6H18z" />
              <text x="18" y="22.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="10.5" fill="#FFFFFF">
                CSS
              </text>
            </svg>
          ),
        },
      ],
    },
  ],

  // Column 2: Backend (5) + Databases (4)
  [
    {
      label: "Backend",
      items: [
        {
          name: "Node.js",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <path d="M18 3L31 10.5v15L18 33 5 25.5v-15L18 3z" fill="#5FA04E" fillOpacity="0.16" stroke="#5FA04E" strokeWidth="2.2" />
              <text x="18" y="22.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="11.5" fill="#5FA04E">
                JS
              </text>
            </svg>
          ),
        },
        {
          name: "Express.js",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9 text-ink" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3" y="6" width="30" height="24" rx="4" fill="currentColor" fillOpacity="0.06" />
              <text x="18" y="23.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="15.5" fill="currentColor" stroke="none">
                ex
              </text>
            </svg>
          ),
        },
        {
          name: "Laravel",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="#FF2D20" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 10l6-3.2L17 10v13.2l6 3.3V19l6-3.2 4 2.2v6.6L23 30.2 5 20.4V10z" fill="#FF2D20" fillOpacity="0.1" />
              <path d="M5 10l6 3.2 6-3.2" />
              <path d="M11 13.2V23.6" />
              <path d="M23 19l6 3.2 4-2.2" />
              <path d="M29 22.2v6.4" />
              <path d="M17 23.2l6-3.2" />
            </svg>
          ),
        },
        {
          name: "REST APIs",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 8c-2.5 0-3.5 1.3-3.5 3.5v3c0 1.8-1 3.5-3 3.5 2 0 3 1.7 3 3.5v3c0 2.2 1 3.5 3.5 3.5" stroke="#0EA5E9" />
              <path d="M23 8c2.5 0 3.5 1.3 3.5 3.5v3c0 1.8 1 3.5 3 3.5-2 0-3 1.7-3 3.5v3c0 2.2-1 3.5-3.5 3.5" stroke="#0EA5E9" />
              <circle cx="15" cy="18" r="1.6" fill="#F59E0B" />
              <circle cx="21" cy="18" r="1.6" fill="#F59E0B" />
            </svg>
          ),
        },
        {
          name: "FastAPI",
          level: "learning",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <circle cx="18" cy="18" r="14.5" fill="#009688" />
              <path d="M19.5 7.5L11.5 19.5h6l-1 9 8-12h-6l1-9z" fill="#FFFFFF" />
            </svg>
          ),
        },
      ],
    },
    {
      label: "Databases",
      items: [
        {
          name: "Supabase",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <defs>
                <linearGradient id="supa-grad" x1="10" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3ECF8E" />
                  <stop offset="100%" stopColor="#1E8E5A" />
                </linearGradient>
              </defs>
              <path
                fill="url(#supa-grad)"
                d="M20 31.8c-.9 1.1-2.7.5-2.7-.9V20H8.4c-1.5 0-2.2-1.7-1.3-2.9l10.6-13.2c.9-1.1 2.7-.5 2.7.9v10.9h8.9c1.5 0 2.2 1.7 1.3 2.9L20 31.8z"
              />
            </svg>
          ),
        },
        {
          name: "PostgreSQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="#336791" strokeWidth="2.2" aria-hidden="true">
              <ellipse cx="18" cy="9.5" rx="11" ry="4.5" fill="#336791" fillOpacity="0.22" />
              <path d="M7 9.5v17c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-17" fill="#336791" fillOpacity="0.1" />
              <path d="M7 18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" />
            </svg>
          ),
        },
        {
          name: "MySQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <rect x="2" y="8" width="32" height="20" rx="5" fill="#00758F" fillOpacity="0.14" stroke="#00758F" strokeWidth="2" />
              <text x="18" y="21.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="9.5">
                <tspan fill="#00758F">My</tspan>
                <tspan fill="#F29111">SQL</tspan>
              </text>
            </svg>
          ),
        },
        {
          name: "SQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="#6366F1" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="6" width="26" height="24" rx="3.5" fill="#6366F1" fillOpacity="0.12" />
              <path d="M5 13h26" />
              <path d="M5 21h26" />
              <path d="M14 13v17" />
            </svg>
          ),
        },
      ],
    },
  ],

  // Column 3: Deploy & Tools (8) + Networking & IT (3)
  [
    {
      label: "Deploy & Tools",
      items: [
        {
          name: "Git",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="#F05032" aria-hidden="true">
              <path d="M33.2 16.4L19.6 2.8a2.3 2.3 0 0 0-3.2 0l-2.9 2.9 3.6 3.6a2.7 2.7 0 0 1 3.4 3.4l3.5 3.5a2.7 2.7 0 1 1-1.6 1.5l-3.2-3.2v8.6a2.7 2.7 0 1 1-2.2-.1v-8.8a2.7 2.7 0 0 1-1.5-3.5L11.9 7.2 2.8 16.4a2.3 2.3 0 0 0 0 3.2l13.6 13.6a2.3 2.3 0 0 0 3.2 0l13.6-13.6a2.3 2.3 0 0 0 0-3.2z" />
            </svg>
          ),
        },
        {
          name: "GitHub",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9 text-ink" fill="currentColor" aria-hidden="true">
              <path d="M18 3C9.7 3 3 9.7 3 18c0 6.6 4.3 12.2 10.2 14.2.8.1 1-.3 1-.7v-2.6c-4.2.9-5-2-5-2-.7-1.7-1.7-2.2-1.7-2.2-1.4-.9.1-.9.1-.9 1.5.1 2.3 1.5 2.3 1.5 1.3 2.3 3.5 1.6 4.4 1.2.1-1 .5-1.6 1-2-3.3-.4-6.8-1.7-6.8-7.4 0-1.6.6-3 1.5-4-.2-.4-.7-1.9.1-4 0 0 1.3-.4 4.1 1.5 1.2-.3 2.5-.5 3.8-.5s2.6.2 3.8.5c2.9-1.9 4.1-1.5 4.1-1.5.8 2.1.3 3.6.1 4 1 1 1.5 2.4 1.5 4 0 5.7-3.5 7-6.8 7.4.5.5 1 1.4 1 2.8v4.1c0 .4.3.9 1 .7C28.7 30.2 33 24.6 33 18c0-8.3-6.7-15-15-15z" />
            </svg>
          ),
        },
        {
          name: "Vercel",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9 text-ink" fill="currentColor" aria-hidden="true">
              <path d="M18 5L33 31H3L18 5z" />
            </svg>
          ),
        },
        {
          name: "VS Code",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              {/* Official 3-layer VS Code ribbon */}
              <path
                fill="#0065A9"
                d="M27.3 4.2c-.6-.3-1.3-.2-1.8.3L4.9 23.1c-.6.6-.6 1.5 0 2.1l1.7 1.5c.5.5 1.3.5 1.9.1L27.5 12.4V4.2h-.2z"
              />
              <path
                fill="#007ACC"
                d="M27.3 31.8c-.6.3-1.3.2-1.8-.3L4.9 12.9c-.6-.6-.6-1.5 0-2.1l1.7-1.5c.5-.5 1.3-.5 1.9-.1L27.5 23.6v8.2h-.2z"
              />
              <path
                fill="#1F9CF0"
                d="M26.5 3.9l5.2 2.5c.8.4 1.3 1.2 1.3 2.1v19c0 .9-.5 1.7-1.3 2.1l-5.2 2.5c-.8.4-1.7-.2-1.7-1.1V5c0-.9.9-1.5 1.7-1.1z"
              />
            </svg>
          ),
        },
        {
          name: "macOS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <rect x="3" y="5" width="30" height="26" rx="5" fill="#1E1E24" stroke="#4B5563" strokeWidth="1.5" />
              <circle cx="8" cy="9.5" r="1.4" fill="#FF5F56" />
              <circle cx="12.2" cy="9.5" r="1.4" fill="#FFBD2E" />
              <circle cx="16.4" cy="9.5" r="1.4" fill="#27C93F" />
              <path d="M9.5 16.5l4.2 3.8-4.2 3.8" fill="none" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16.5 24h9" fill="none" stroke="#E5E7EB" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ),
        },
        {
          name: "AI Dev",
          icon: <AiDevStackedIcon />,
        },
        {
          name: "Antigravity",
          icon: (
            <Image
              src={publicPath("/stack/antigravity.png")}
              alt=""
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
          ),
        },
        {
          name: "T3 Code",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
              <defs>
                <linearGradient id="t3-grad" x1="3" y1="3" x2="33" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6D28D9" />
                  <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
              </defs>
              <rect x="2.5" y="2.5" width="31" height="31" rx="7" fill="url(#t3-grad)" />
              <rect x="3.2" y="3.2" width="29.6" height="29.6" rx="6.3" fill="none" stroke="#C4B5FD" strokeOpacity="0.35" strokeWidth="1.2" />
              <text x="17.5" y="22.8" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="14.5" letterSpacing="-0.5" fill="#FFFFFF">
                T3
              </text>
              <rect x="11" y="26.5" width="14" height="2" rx="1" fill="#A5B4FC" />
            </svg>
          ),
        },
      ],
    },
    {
      label: "Networking & IT",
      items: [
        {
          name: "Cisco Packet Tracer",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="#049FD9" aria-hidden="true">
              <rect x="4" y="15" width="3" height="10" rx="1.5" />
              <rect x="10" y="10" width="3" height="16" rx="1.5" />
              <rect x="16.5" y="6" width="3" height="22" rx="1.5" />
              <rect x="23" y="10" width="3" height="16" rx="1.5" />
              <rect x="29" y="15" width="3" height="10" rx="1.5" />
            </svg>
          ),
        },
        {
          name: "CCNA Basics",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 11.2L9.8 23.8M20 11.2l6.2 12.6M11.5 27h13" stroke="#38BDF8" />
              <circle cx="18" cy="8" r="3.5" fill="#0284C7" />
              <circle cx="8" cy="27" r="3.5" fill="#0284C7" />
              <circle cx="28" cy="27" r="3.5" fill="#0284C7" />
            </svg>
          ),
        },
        {
          name: "Troubleshooting",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="18" r="12" fill="#22C55E" fillOpacity="0.14" />
              <path d="M12 18l4 4 8-8" />
            </svg>
          ),
        },
      ],
    },
  ],
];

export default function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="mb-9">
          <h2
            id="stack-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            stack &amp; tools
          </h2>
        </div>

        {/* 3-Column Brand-Color Icon Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
          {COLUMNS.map((col, cIdx) => (
            <div key={cIdx} className="space-y-9">
              {col.map((group) => (
                <div key={group.label}>
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-gray-500 mb-4">
                    {group.label}
                  </h3>
                  <div className="grid grid-cols-4 md:grid-cols-3 gap-x-3 gap-y-5">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        onMouseEnter={() => playTick()}
                        className="group flex flex-col items-center text-center cursor-default"
                      >
                        <div
                          className={`h-11 w-12 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                            item.level ? "opacity-85" : ""
                          }`}
                        >
                          {item.icon}
                        </div>
                        <span className="mt-1.5 text-[11.5px] leading-tight text-gray-600 group-hover:text-ink transition-colors">
                          {item.name}
                        </span>
                        {item.level && (
                          <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400 mt-0.5">
                            {item.level}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
