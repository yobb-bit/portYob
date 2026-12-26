"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

type QaItem = {
  id: string;
  question: string;
  answer: string;
  links?: { label: string; href: string; external?: boolean; download?: boolean }[];
};

const QUICK_ANSWERS: QaItem[] = [
  {
    id: "projects",
    question: "What has John Kent built?",
    answer:
      "Six shipped web products led by StockRelay (featured live SaaS connecting Shopify storefronts to Discord supplier pools at stockrelay.cc), ShiftDesk (unified multi-platform support desk stitching Discord, Gmail, Shopify, and eBay into one inbox), SWALTS (a SUNBOLT Editorial Neo-Pop candy storefront with 17 character bags and a custom Mix-5 builder), PILA (3rd place government queuing PWA), Pisoblox (Filipino-language Roblox marketplace), and linkd.design (customizable link-in-bio platform).",
    links: [
      { label: "StockRelay (Featured)", href: "/projects/stockrelay" },
      { label: "ShiftDesk (Support SaaS)", href: "/projects/shiftdesk" },
      { label: "SWALTS (SUNBOLT)", href: "/projects/swalts" },
      { label: "PILA case study", href: "/projects/pila" },
      { label: "Pisoblox", href: "/projects/pisoblox" },
      { label: "linkd.design", href: "/projects/linkd-design" },
    ],
  },
  {
    id: "seo",
    question: "Can John Kent help my website rank on Google & ChatGPT?",
    answer:
      "Yes — he combines full-stack Next.js/React engineering with SEO, AEO, and GEO: keyword clustering & site architecture, high-intent X-vs-Y comparison pages, technical AI-crawler readiness (JSON-LD schema, robots.txt, sitemaps, llms.txt), and AI citation audits across Google AI Overviews, ChatGPT, and Perplexity.",
    links: [
      { label: "See SEO & AI Visibility", href: "/#seo" },
      { label: "Request an SEO Audit", href: "mailto:johnkenttblancaflor@gmail.com?subject=SEO%20%26%20AI%20Search%20Visibility%20Inquiry", external: true },
    ],
  },
  {
    id: "ops",
    question: "Tell me about his live operations experience",
    answer:
      "He currently works at BloxSupply as a restocker and delivery operator for Murder Mystery 2 items — tracking Priority/Empty/Partial stock demand and coordinating time-sensitive deliveries across Discord trade channels. Previously he handled Shopify order fulfillment at Bloxystore.com and digital product fulfillment on eBay.",
    links: [{ label: "Jump to Experience", href: "/#experience" }],
  },
  {
    id: "stack",
    question: "What is his tech stack and career focus?",
    answer:
      "Hands-on with JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express, REST APIs, PostgreSQL, MySQL, Supabase (Auth + RLS), and Cisco Packet Tracer / CCNA fundamentals — actively growing toward IT support, networking, troubleshooting, and backend/API development.",
    links: [{ label: "Jump to Tech Stack", href: "/#stack" }],
  },
  {
    id: "hire",
    question: "Is he open for OJT / internships? How do I get his CV?",
    answer:
      "Yes — John Kent is a 3rd-year BSIT student in the Philippines open for OJT, tech internships, entry-level IT support, and junior developer roles.",
    links: [
      { label: "Download CV (PDF)", href: publicPath("/John-Kent-CV.pdf"), download: true },
      { label: "Email John Kent", href: "mailto:johnkenttblancaflor@gmail.com", external: true },
      { label: "GitHub @yobb-bit", href: "https://github.com/yobb-bit", external: true },
    ],
  },
];

function matchAnswer(query: string): QaItem {
  const q = query.toLowerCase();
  if (q.includes("stockrelay") || q.includes("shiftdesk") || q.includes("swalts") || q.includes("sunbolt") || q.includes("saas") || q.includes("pila") || q.includes("piso") || q.includes("linkd") || q.includes("project") || q.includes("built") || q.includes("app")) {
    return QUICK_ANSWERS[0];
  }
  if (q.includes("seo") || q.includes("geo") || q.includes("aeo") || q.includes("google") || q.includes("chatgpt") || q.includes("rank") || q.includes("visibility")) {
    return QUICK_ANSWERS[1];
  }
  if (q.includes("blox") || q.includes("ebay") || q.includes("work") || q.includes("exp") || q.includes("ops") || q.includes("shopify")) {
    return QUICK_ANSWERS[2];
  }
  if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("react") || q.includes("network") || q.includes("sql")) {
    return QUICK_ANSWERS[3];
  }
  if (q.includes("cv") || q.includes("resume") || q.includes("hire") || q.includes("ojt") || q.includes("contact") || q.includes("email")) {
    return QUICK_ANSWERS[4];
  }
  return {
    id: "custom",
    question: query,
    answer:
      "John Kent Blancaflor is a 3rd-year BSIT student in the Philippines combining shipped web apps (StockRelay, ShiftDesk, SWALTS, PILA, Pisoblox, linkd.design) with live digital operations (BloxSupply, Bloxystore.com, eBay). Pick a link below to inspect his work or download his CV.",
    links: [
      { label: "Projects", href: "/#projects" },
      { label: "Experience", href: "/#experience" },
      { label: "Download CV", href: publicPath("/John-Kent-CV.pdf"), download: true },
    ],
  };
}

export function AskModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<QaItem | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    playPress();
    setSelected(matchAnswer(query.trim()));
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/80 backdrop-blur-md px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Ask anything about John Kent"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-gray-200 bg-bg p-6 shadow-modal reveal-item"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-pixel text-xl text-ink lowercase leading-none">
              ask anything
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-1.5">
              instant answers on projects, ops, stack &amp; cv
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 text-gray-400 hover:border-gray-300 hover:text-ink"
          >
            <X size={14} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative mb-4">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about PILA, BloxSupply, stack, or OJT..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-16 py-2.5 font-mono text-[12.5px] text-ink placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-bg hover:opacity-85"
          >
            ask
          </button>
        </form>

        {/* Suggested quick prompts */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {QUICK_ANSWERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => playTick()}
              onClick={() => {
                playPress();
                setQuery(item.question);
                setSelected(item);
              }}
              className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-[11.5px] text-gray-600 hover:border-gray-400 hover:text-ink transition-colors text-left"
            >
              {item.question}
            </button>
          ))}
        </div>

        {/* Response card */}
        {selected && (
          <div
            key={selected.id + selected.question}
            className="rounded-xl border border-gray-200 bg-gray-50 p-4 reveal-item"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mb-2">
              portyob / answer
            </p>
            <p className="text-[13.5px] leading-relaxed text-gray-700 mb-4">
              {selected.answer}
            </p>
            {selected.links && selected.links.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
                {selected.links.map((link) =>
                  link.external || link.download ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      download={link.download}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 font-mono text-[10.5px] text-bg hover:opacity-85"
                    >
                      {link.label}
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-bg px-3 py-1 font-mono text-[10.5px] text-ink hover:border-ink"
                    >
                      {link.label}
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
