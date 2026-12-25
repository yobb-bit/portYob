"use client";

import type { ReactNode } from "react";
import { playTick } from "@/lib/sound";

type SkillEmblem = {
  title: string;
  caption: string;
  icon: ReactNode;
};

type SkillGroup = {
  label: string;
  note: string;
  items: SkillEmblem[];
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Support & Operations",
    note: "Client ticketing, fast resolution & dependable digital fulfillment",
    items: [
      {
        title: "Ticket-to-Client Support",
        caption: "Helpdesk, Discord & SLA resolution",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 11a2 2 0 0 1 2-2h22a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6v-4z" />
            <path d="M13 9v18" strokeDasharray="2.5 3" />
            <path d="M18 18.5l2.5 2.5 5-5.5" />
          </svg>
        ),
      },
      {
        title: "Digital Order Fulfillment",
        caption: "Time-critical item & product delivery",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 5L30 11.5v13L18 31 6 24.5v-13L18 5z" />
            <path d="M6 11.5L18 18l12-6.5" />
            <path d="M18 18v13" />
            <path d="M12 8.2l12 6.5" />
          </svg>
        ),
      },
      {
        title: "Inventory & E-Commerce Ops",
        caption: "Shopify orders, restocking & demand triage",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="6" y="20" width="6" height="10" rx="1.5" />
            <rect x="15" y="14" width="6" height="16" rx="1.5" />
            <rect x="24" y="8" width="6" height="22" rx="1.5" />
            <path d="M6 13l7-5 5 3 9-6" />
          </svg>
        ),
      },
    ],
  },
  {
    label: "Search & AI Visibility",
    note: "Engineering sites to rank on Google & get cited by AI search",
    items: [
      {
        title: "Technical SEO & GEO",
        caption: "Google #1 & AI search citations",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="15.5" cy="15.5" r="8.5" />
            <path d="M22 22l7 7" />
            <path d="M15.5 11v9M11 15.5h9" />
          </svg>
        ),
      },
      {
        title: "Keyword & X-vs-Y Architecture",
        caption: "Pillar/cluster SERP & comparison pages",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="8" r="3" />
            <circle cx="8" cy="27" r="3" />
            <circle cx="18" cy="27" r="3" />
            <circle cx="28" cy="27" r="3" />
            <path d="M18 11v13M18 17H8v7M18 17h10v7" />
          </svg>
        ),
      },
      {
        title: "Schema & AI Crawlers",
        caption: "JSON-LD, sitemaps & llms.txt",
        icon: (
          <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 11l-6 7 6 7" />
            <path d="M24 11l6 7-6 7" />
            <path d="M20 8l-4 20" />
          </svg>
        ),
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="mb-8">
          <h2
            id="skills-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            skills
          </h2>
        </div>

        <div className="space-y-9">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="mb-4 pb-2.5 border-b border-gray-200 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[16px] font-semibold text-ink">
                  {group.label}
                </h3>
                <p className="text-[12.5px] text-gray-500">{group.note}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {group.items.map((item) => (
                  <article
                    key={item.title}
                    onMouseEnter={() => playTick()}
                    className="group flex items-start gap-3.5 rounded-xl border border-gray-200 bg-gray-50/75 p-3.5 transition-all duration-200 hover:border-accent/50 hover:bg-gray-50 hover:-translate-y-0.5 cursor-default"
                  >
                    <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gray-200 bg-bg text-ink shadow-[0_1px_2px_rgba(22,19,15,0.06)] transition-colors duration-200 group-hover:border-accent/50 group-hover:text-accent">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[3px] rounded-[8px] border border-dashed border-gray-200/80 group-hover:border-accent/35 transition-colors"
                      />
                      {item.icon}
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <h4 className="text-[13.5px] font-semibold text-ink leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11.5px] leading-snug text-gray-500 mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
