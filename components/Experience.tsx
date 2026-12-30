"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ClipboardCheck, MessageCircle, PackageCheck, Store } from "lucide-react";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

const EXPERIENCE = [
  {
    company: "BloxSupply",
    logo: "/experience/bloxsupply.avif",
    role: "Restocker & Delivery — Murder Mystery 2 items",
    duration: "Current",
    isCurrent: true,
    summary:
      "High-volume inventory restocking and delivery coordination for a Roblox/MM2 marketplace. Track demand patterns (Priority/Empty/Partial stock) to optimize which items to stock in a time-sensitive environment where seconds matter.",
    highlights: [
      { icon: PackageCheck, label: "Inventory planning", detail: "Analyze restock patterns to prioritize high-demand items" },
      { icon: ClipboardCheck, label: "Delivery coordination", detail: "Manage private trade servers and bot delivery workflows" },
      { icon: MessageCircle, label: "Seller communication", detail: "Coordinate with buyers and sellers in Discord trade channels" },
    ],
    skills: ["Inventory Management", "Market Analysis", "Discord Operations", "Time-Critical Execution"],
    tools: ["Discord", "Roblox", "Private Trade Servers"],
  },
  {
    company: "Bloxystore.com",
    logo: "/experience/bloxystore.avif",
    role: "Shopify order fulfillment",
    duration: "~5 mos",
    isCurrent: false,
    summary:
      "Order handling and customer-facing communication for an online digital and Roblox-related storefront.",
    highlights: [
      { icon: Store, label: "Store operations", detail: "Shopify orders and transaction checks" },
      { icon: MessageCircle, label: "Customer inbox", detail: "Responsive customer support across Shopify Inbox & Discord" },
      { icon: ClipboardCheck, label: "Online workflow", detail: "Digital products and accurate order handling" },
    ],
    skills: ["Digital Product Operations", "Online Transactions", "Customer-Facing Work"],
    tools: ["Shopify", "Shopify Inbox", "Gmail", "Discord"],
  },
  {
    company: "eBay",
    logo: "/experience/ebay.webp",
    role: "Digital product delivery & order fulfillment",
    duration: "~4 mos",
    isCurrent: false,
    summary:
      "Accurate digital order fulfillment with customer support built directly into the delivery process.",
    highlights: [
      { icon: ClipboardCheck, label: "Order checks", detail: "Verify purchases and transaction details" },
      { icon: PackageCheck, label: "Fulfillment", detail: "Timely digital delivery and completion" },
      { icon: MessageCircle, label: "Customer care", detail: "Resolve buyer issues following clear workflows" },
    ],
    skills: ["Customer Support", "Order Management", "Attention to Detail", "Problem Solving"],
    tools: ["eBay", "Order Management", "Digital Delivery"],
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="mb-6">
          <h2
            id="experience-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            experience
          </h2>
        </div>

        {/* Hairline-divided expandable timeline rows (matches bryllim.com editorial restraint) */}
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {EXPERIENCE.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.company}>
                <button
                  type="button"
                  onMouseEnter={() => playTick()}
                  onClick={() => {
                    playPress();
                    setOpenIndex(isOpen ? null : idx);
                  }}
                  aria-expanded={isOpen}
                  className="w-full py-4 px-2 -mx-2 rounded-lg flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.company === "eBay" ? (
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-gray-200 bg-white dark:bg-[#231f1b] dark:border-gray-200 px-1">
                        <svg viewBox="0 0 60 24" className="w-7 h-auto" aria-hidden="true">
                          <text
                            x="2"
                            y="18"
                            fontFamily="system-ui, -apple-system, sans-serif"
                            fontWeight="800"
                            fontSize="16"
                            letterSpacing="-1"
                          >
                            <tspan className="fill-[#E53238] dark:fill-[#FF5258]">e</tspan>
                            <tspan className="fill-[#0064D2] dark:fill-[#4D9CFF]">b</tspan>
                            <tspan className="fill-[#F5AF02] dark:fill-[#FFC32B]">a</tspan>
                            <tspan className="fill-[#86B817] dark:fill-[#9ED328]">y</tspan>
                          </text>
                        </svg>
                      </span>
                    ) : (
                      <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-gray-300/80 dark:border-gray-200 bg-[#181614] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                        <Image
                          src={publicPath(item.logo)}
                          alt=""
                          fill
                          sizes="36px"
                          className="object-contain p-0.5"
                        />
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[14.5px] font-medium text-ink">
                          {item.company}
                        </span>
                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2 py-[1px] font-mono text-[9px] uppercase tracking-wider text-bg">
                            <span className="h-1 w-1 rounded-full bg-bg pulse-dot" aria-hidden="true" />
                            now
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] leading-snug text-gray-500 line-clamp-2 sm:truncate mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-gray-400 tabular">
                      {item.duration}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`text-gray-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-ink" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-5 pl-[50px] pr-2 space-y-4 reveal-item">
                    <p className="text-[13.5px] leading-relaxed text-gray-600">
                      {item.summary}
                    </p>

                    <div className="space-y-2.5">
                      {item.highlights.map((h) => {
                        const Icon = h.icon;
                        return (
                          <div key={h.label} className="flex items-start gap-2.5">
                            <Icon
                              size={14}
                              strokeWidth={1.75}
                              className="text-gray-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <p className="text-[13px] text-gray-500 leading-snug">
                              <span className="font-medium text-ink">{h.label}:</span>{" "}
                              {h.detail}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-gray-500"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                      tools: <span className="text-gray-600">{item.tools.join(" · ")}</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
