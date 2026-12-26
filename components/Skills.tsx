"use client";

import Image from "next/image";
import { publicPath } from "@/lib/site-path";
import { playTick } from "@/lib/sound";

type SkillEmblem = {
  title: string;
  caption: string;
  icon: string;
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
        icon: "/skills/support-ticket.jpg",
      },
      {
        title: "Digital Order Fulfillment",
        caption: "Time-critical item & product delivery",
        icon: "/skills/order-fulfillment.jpg",
      },
      {
        title: "Inventory & E-Commerce Ops",
        caption: "Shopify orders, restocking & demand triage",
        icon: "/skills/inventory-ops.jpg",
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
        icon: "/skills/technical-seo.jpg",
      },
      {
        title: "Keyword & X-vs-Y Architecture",
        caption: "Pillar/cluster SERP & comparison pages",
        icon: "/skills/keyword-architecture.jpg",
      },
      {
        title: "Schema & AI Crawlers",
        caption: "JSON-LD, sitemaps & llms.txt",
        icon: "/skills/schema-crawlers.jpg",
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
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gray-300/70 dark:border-gray-200/80 bg-[#23201d] shadow-[0_3px_10px_-3px_rgba(16,14,11,0.35)] transition-transform duration-300 ease-out-expo group-hover:scale-105">
                      <Image
                        src={publicPath(item.icon)}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover scale-[1.08]"
                      />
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
