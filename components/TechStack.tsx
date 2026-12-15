"use client";

import { playTick } from "@/lib/sound";

const STACK_GROUPS = [
  {
    label: "Languages",
    items: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Java" },
      { name: "C++", level: "basic" },
      { name: "Python", level: "learning" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "Next.js" },
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "HTML / CSS" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
      { name: "FastAPI", level: "learning" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "Supabase" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQL" },
    ],
  },
  {
    label: "Networking",
    items: [
      { name: "Cisco Packet Tracer" },
      { name: "CCNA fundamentals" },
      { name: "Network troubleshooting" },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git & GitHub" },
      { name: "VS Code" },
      { name: "macOS" },
      { name: "AI-assisted dev" },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <h2
            id="stack-title"
            className="font-pixel text-sm text-gray-400 lowercase"
          >
            04 — stack
          </h2>
          <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-wider text-gray-400">
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-gray-600">
              hands-on
            </span>
            <span className="rounded-full border border-dashed border-gray-300 px-2 py-0.5 text-gray-400">
              learning / basic
            </span>
          </div>
        </div>

        {/* Hairline directory rows (matching bryllim.com /projects directory styling) */}
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              onMouseEnter={() => playTick()}
              className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 py-3.5 px-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <h3 className="font-pixel text-[13.5px] text-ink sm:w-32 shrink-0">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={
                      item.level
                        ? "inline-flex items-center gap-1.5 rounded-full border border-dashed border-gray-300 px-2.5 py-0.5 text-[12px] text-gray-500"
                        : "inline-flex items-center rounded-full border border-gray-200 bg-bg px-2.5 py-0.5 text-[12px] text-ink"
                    }
                  >
                    <span>{item.name}</span>
                    {item.level && (
                      <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400">
                        {item.level}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
