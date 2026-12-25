"use client";

import type { ReactNode } from "react";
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

const COLUMNS: TechGroup[][] = [
  // Column 1: Languages (6) + Frontend (5)
  [
    {
      label: "Languages",
      items: [
        {
          name: "TypeScript",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <rect x="2" y="2" width="32" height="32" rx="4" />
              <text x="19" y="28" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="16" fill="rgb(var(--bg))">
                TS
              </text>
            </svg>
          ),
        },
        {
          name: "JavaScript",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <rect x="2" y="2" width="32" height="32" rx="4" />
              <text x="19.5" y="28" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="16" fill="rgb(var(--bg))">
                JS
              </text>
            </svg>
          ),
        },
        {
          name: "Python",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M17.8 4C11.4 4 11.8 6.8 11.8 6.8v2.9h6.2v.9H9.3S5 10.1 5 16.7c0 6.6 3.7 6.4 3.7 6.4h2.2v-3.1s-.1-3.7 3.7-3.7h6.3s3.5.1 3.5-3.4V7.2S25 4 17.8 4zm-3.4 2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
              <path d="M18.2 32c6.4 0 6-2.8 6-2.8v-2.9H18v-.9h8.7s4.3.5 4.3-6.1c0-6.6-3.7-6.4-3.7-6.4h-2.2V16s.1 3.7-3.7 3.7h-6.3s-3.5-.1-3.5 3.4v5.7S11 32 18.2 32zm3.4-2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" />
            </svg>
          ),
        },
        {
          name: "Java",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 6c1.5 2-1.5 3.5 0 5.5" />
              <path d="M20 5c1.5 2-1.5 3.5 0 5.5" />
              <path d="M8 15h16v7a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-7z" fill="currentColor" fillOpacity="0.12" />
              <path d="M24 17h3a2.5 2.5 0 0 1 0 5h-3" />
              <path d="M7 31h19" />
            </svg>
          ),
        },
        {
          name: "Rust",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <circle cx="18" cy="18" r="12.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeDasharray="3.2 2.4" />
              <circle cx="18" cy="18" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <text x="18" y="23.5" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="15.5" fill="currentColor">
                R
              </text>
            </svg>
          ),
        },
        {
          name: "C++",
          level: "basic",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 2L32 10v16L18 34 4 26V10L18 2z" />
              <text x="18" y="22.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="11.5" fill="rgb(var(--bg))">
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 3a15 15 0 1 0 11.55 24.6L13.8 11.25v13.2h-2.4V8.25h2.85l15.15 15.9A15 15 0 0 0 18 3zm4.8 6.75h2.4v9.3l-2.4-2.55v-6.75z" />
            </svg>
          ),
        },
        {
          name: "Tailwind CSS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 10c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C20.09 17.28 21.8 19 25.5 19c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C23.41 11.72 21.7 10 18 10zM10.5 19c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C12.59 26.28 14.3 28 18 28c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C15.91 20.72 14.2 19 10.5 19z" />
            </svg>
          ),
        },
        {
          name: "HTML",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M6 4l2.2 24.5L18 32l9.8-3.5L30 4H6zm19.2 7.5H14.1l.3 3.4h10.5l-.8 9.2L18 26l-6.1-1.9-.4-4.7h3.1l.2 2.4 3.2.9 3.2-.9.4-3.9H11.5l-.8-9.5h14.8l-.3 3.1z" />
            </svg>
          ),
        },
        {
          name: "CSS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <rect x="2" y="2" width="32" height="32" rx="4" />
              <text x="18" y="25" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="12.5" fill="rgb(var(--bg))">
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M18 3L31 10.5v15L18 33 5 25.5v-15L18 3z" />
              <text x="18" y="22.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="11.5" fill="currentColor" stroke="none">
                JS
              </text>
            </svg>
          ),
        },
        {
          name: "Express.js",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3" y="6" width="30" height="24" rx="2" />
              <text x="18" y="23.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="16" fill="currentColor" stroke="none">
                ex
              </text>
            </svg>
          ),
        },
        {
          name: "Laravel",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 10l6-3.2L17 10v13.2l6 3.3V19l6-3.2 4 2.2v6.6L23 30.2 5 20.4V10z" />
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 8c-2.5 0-3.5 1.3-3.5 3.5v3c0 1.8-1 3.5-3 3.5 2 0 3 1.7 3 3.5v3c0 2.2 1 3.5 3.5 3.5" />
              <path d="M23 8c2.5 0 3.5 1.3 3.5 3.5v3c0 1.8 1 3.5 3 3.5-2 0-3 1.7-3 3.5v3c0 2.2-1 3.5-3.5 3.5" />
              <circle cx="15" cy="18" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="21" cy="18" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          ),
        },
        {
          name: "FastAPI",
          level: "learning",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <circle cx="18" cy="18" r="14.5" />
              <path d="M19.5 7.5L11.5 19.5h6l-1 9 8-12h-6l1-9z" fill="rgb(var(--bg))" />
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M20 31.8c-.9 1.1-2.7.5-2.7-.9V20H8.4c-1.5 0-2.2-1.7-1.3-2.9l10.6-13.2c.9-1.1 2.7-.5 2.7.9v10.9h8.9c1.5 0 2.2 1.7 1.3 2.9L20 31.8z" />
            </svg>
          ),
        },
        {
          name: "PostgreSQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
              <ellipse cx="18" cy="9.5" rx="11" ry="4.5" />
              <path d="M7 9.5v17c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-17" />
              <path d="M7 18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" />
            </svg>
          ),
        },
        {
          name: "MySQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <rect x="2" y="8" width="32" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2.1" />
              <text x="18" y="21.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="9.5" fill="currentColor">
                MySQL
              </text>
            </svg>
          ),
        },
        {
          name: "SQL",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="6" width="26" height="24" rx="3" />
              <path d="M5 13h26" />
              <path d="M5 21h26" />
              <path d="M14 13v17" />
            </svg>
          ),
        },
      ],
    },
  ],

  // Column 3: Deploy & Tools (6) + Networking & IT (3)
  [
    {
      label: "Deploy & Tools",
      items: [
        {
          name: "Git",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M33.2 16.4L19.6 2.8a2.3 2.3 0 0 0-3.2 0l-2.9 2.9 3.6 3.6a2.7 2.7 0 0 1 3.4 3.4l3.5 3.5a2.7 2.7 0 1 1-1.6 1.5l-3.2-3.2v8.6a2.7 2.7 0 1 1-2.2-.1v-8.8a2.7 2.7 0 0 1-1.5-3.5L11.9 7.2 2.8 16.4a2.3 2.3 0 0 0 0 3.2l13.6 13.6a2.3 2.3 0 0 0 3.2 0l13.6-13.6a2.3 2.3 0 0 0 0-3.2z" />
            </svg>
          ),
        },
        {
          name: "GitHub",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 3C9.7 3 3 9.7 3 18c0 6.6 4.3 12.2 10.2 14.2.8.1 1-.3 1-.7v-2.6c-4.2.9-5-2-5-2-.7-1.7-1.7-2.2-1.7-2.2-1.4-.9.1-.9.1-.9 1.5.1 2.3 1.5 2.3 1.5 1.3 2.3 3.5 1.6 4.4 1.2.1-1 .5-1.6 1-2-3.3-.4-6.8-1.7-6.8-7.4 0-1.6.6-3 1.5-4-.2-.4-.7-1.9.1-4 0 0 1.3-.4 4.1 1.5 1.2-.3 2.5-.5 3.8-.5s2.6.2 3.8.5c2.9-1.9 4.1-1.5 4.1-1.5.8 2.1.3 3.6.1 4 1 1 1.5 2.4 1.5 4 0 5.7-3.5 7-6.8 7.4.5.5 1 1.4 1 2.8v4.1c0 .4.3.9 1 .7C28.7 30.2 33 24.6 33 18c0-8.3-6.7-15-15-15z" />
            </svg>
          ),
        },
        {
          name: "Vercel",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 5L33 31H3L18 5z" />
            </svg>
          ),
        },
        {
          name: "VS Code",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M26.8 4.4L14.2 15.8 7.8 11 4.5 12.6v10.8L7.8 25l6.4-4.8 12.6 11.4 4.7-2.2V6.6l-4.7-2.2zm-1.1 8v11.2L18 18l7.7-5.6z" />
            </svg>
          ),
        },
        {
          name: "macOS",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="6" width="28" height="24" rx="4" />
              <path d="M10 14l4 4-4 4" />
              <path d="M17 22h8" />
            </svg>
          ),
        },
        {
          name: "AI Dev",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
              <path d="M18 4l3.5 10.5L32 18l-10.5 3.5L18 32l-3.5-10.5L4 18l10.5-3.5L18 4z" />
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="currentColor" aria-hidden="true">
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
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="8" r="3.5" />
              <circle cx="8" cy="27" r="3.5" />
              <circle cx="28" cy="27" r="3.5" />
              <path d="M16 11.2L9.8 23.8M20 11.2l6.2 12.6M11.5 27h13" />
            </svg>
          ),
        },
        {
          name: "Troubleshooting",
          icon: (
            <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="18" r="12" />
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

        {/* 3-Column Monochrome Icon Gallery */}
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
                          className={`h-11 w-11 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                            item.level ? "text-gray-600 opacity-85" : "text-ink"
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
