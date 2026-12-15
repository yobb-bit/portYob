"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  PackageCheck,
  Search,
  Terminal,
  Trophy,
} from "lucide-react";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";
import GithubActivity from "./GithubActivity";

// Crisp SVG brand tiles rendered inline inside the bio sentence
function StackBrandIcon({ id }: { id: "next" | "react" | "ts" | "supabase" }) {
  if (id === "next") {
    return (
      <svg className="w-3.5 h-3.5 text-ink" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 7.7 16.4L9.2 7.5v8.8H7.6V5.5h1.9l10.1 10.6A10 10 0 0 0 12 2zm3.2 4.5h1.6v6.2l-1.6-1.7V6.5z" />
      </svg>
    );
  }
  if (id === "react") {
    return (
      <svg className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (id === "ts") {
    return (
      <svg className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="currentColor" opacity="0.16" />
        <text x="5" y="16.5" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="11" fill="currentColor">
          TS
        </text>
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.3 21.3c-.6.7-1.8.3-1.8-.6v-7.2H5.6c-1 0-1.5-1.1-.9-1.9l7-8.9c.6-.7 1.8-.3 1.8.6v7.2h5.9c1 0 1.5 1.1.9 1.9l-7 8.9z" />
    </svg>
  );
}

const STACK_TILES: { id: "next" | "react" | "ts" | "supabase"; label: string; rotate: string }[] = [
  { id: "next", label: "Next.js", rotate: "-4deg" },
  { id: "react", label: "React", rotate: "3deg" },
  { id: "ts", label: "TypeScript", rotate: "-3deg" },
  { id: "supabase", label: "Supabase", rotate: "4deg" },
];

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-10 sm:pt-14 pb-8">
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        {/* Top Editorial Split: Bold Dot-Matrix Name + Statement (left) & Polaroid Portrait (right) */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_13.5rem] gap-8 sm:gap-10 items-start pb-8">
          <div className="reveal d1 min-w-0">
            <h1
              id="hero-title"
              className="font-pixel font-bold text-[3.4rem] sm:text-[4.85rem] leading-[0.88] tracking-[-0.02em] text-ink mb-6"
            >
              John
              <br />
              Kent
            </h1>

            <p className="text-[20px] sm:text-[24px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink mb-4 max-w-lg">
              I build web apps, run live ops, and engineer sites to rank on Google &amp; ChatGPT.
            </p>

            <p className="intro-copy text-[15.5px] text-gray-600 max-w-xl mb-6">
              3rd-year BSIT student building{" "}
              <span className="intro-tag" onMouseEnter={() => playTick()}>
                <Code2 size={13} strokeWidth={1.9} aria-hidden="true" />
                full-stack
              </span>{" "}
              <span className="intro-tag" onMouseEnter={() => playTick()}>
                <Globe size={13} strokeWidth={1.9} aria-hidden="true" />
                web apps
              </span>{" "}
              with{" "}
              <span
                className="inline-flex items-center gap-1 align-middle mx-1"
                aria-label="Next.js, React, TypeScript, and Supabase"
              >
                {STACK_TILES.map((tile) => (
                  <span
                    key={tile.label}
                    title={tile.label}
                    onMouseEnter={() => playTick()}
                    style={{ transform: `rotate(${tile.rotate})` }}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-gray-200 bg-gray-50 shadow-[0_1px_2px_rgba(0,0,0,0.05)] cursor-default transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
                  >
                    <StackBrandIcon id={tile.id} />
                  </span>
                ))}
              </span>{" "}
              and running{" "}
              <span className="intro-tag" onMouseEnter={() => playTick()}>
                <PackageCheck size={13} strokeWidth={1.9} aria-hidden="true" />
                live ops
              </span>{" "}
              at <span className="font-medium text-ink">BloxSupply</span> — plus{" "}
              <a
                href="#seo"
                className="intro-tag hover:opacity-80"
                onMouseEnter={() => playTick()}
                onClick={() => playPress()}
              >
                <Search size={13} strokeWidth={1.9} aria-hidden="true" />
                SEO &amp; AI search
              </a>{" "}
              &amp;{" "}
              <span className="intro-tag" onMouseEnter={() => playTick()}>
                <Database size={13} strokeWidth={1.9} aria-hidden="true" />
                IT &amp; APIs
              </span>
              .
            </p>

            {/* Terracotta Primary CTA + Underlined Jump Link */}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                onMouseEnter={() => playTick()}
                onClick={() => playPress()}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-[#FAF6EE] shadow-sm hover:opacity-90 transition-opacity"
              >
                <span>Explore projects</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>

              <a
                href="#seo"
                onMouseEnter={() => playTick()}
                onClick={() => playPress()}
                className="text-[14px] text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-ink hover:decoration-ink transition-colors"
              >
                or see SEO &amp; AI visibility
              </a>
            </div>
          </div>

          {/* Tilted Polaroid Portrait Card with tactile pushpin */}
          <div className="reveal d2 relative mx-auto sm:mx-0 sm:mt-2 w-48 sm:w-[13.25rem] select-none">
            <div className="relative bg-[#faf7f0] dark:bg-[#231f1b] p-2.5 pb-8 rounded-[3px] border border-gray-200/90 shadow-[0_18px_36px_-14px_rgba(22,19,15,0.28)] rotate-[3deg] hover:rotate-0 transition-transform duration-500 ease-out-expo">
              {/* Pushpin dot */}
              <span
                aria-hidden="true"
                className="absolute right-4 -top-1.5 h-3 w-3 rounded-full bg-[#1a1714] dark:bg-accent shadow-[0_2px_4px_rgba(0,0,0,0.4)] ring-2 ring-[#faf7f0] dark:ring-[#231f1b] z-10"
              />
              <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-gray-100">
                <Image
                  src={publicPath("/portrait.jpg")}
                  alt="John Kent Blancaflor"
                  fill
                  priority
                  sizes="(max-width: 640px) 192px, 212px"
                  className="object-cover object-top grayscale contrast-[1.05] transition-all duration-500 hover:grayscale-0"
                />
              </div>
              <p className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-gray-400 text-center">
                Tabaco City, PH
              </p>
            </div>
          </div>
        </div>

        {/* Live GitHub Activity Contribution Grid (yobb-bit) */}
        <div className="reveal d3 border-t border-gray-200">
          <GithubActivity />
        </div>

        {/* Divided 3-Column Affiliations & Real Roles Strip */}
        <div className="reveal d3 border-t border-gray-200 grid grid-cols-3 divide-x divide-gray-200 py-5">
          <a
            href="#experience"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-2.5 pr-3 hover:opacity-80"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-gray-200 bg-gray-50 overflow-hidden p-0.5">
              <Image
                src={publicPath("/experience/bloxsupply.avif")}
                alt=""
                width={24}
                height={24}
                className="h-full w-full object-contain rounded-[3px]"
              />
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-ink leading-tight truncate">
                BloxSupply
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">
                Current Ops
              </p>
            </div>
          </a>

          <Link
            href="/projects/pila"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-2.5 px-3 sm:px-5 hover:opacity-80"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-gray-200 bg-gray-50 text-ink">
              <Trophy size={14} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-ink leading-tight truncate">
                PILA PWA
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">
                3rd Place Award
              </p>
            </div>
          </Link>

          <a
            href="#about"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group flex flex-col sm:flex-row items-start sm:items-center gap-2.5 pl-3 sm:pl-5 hover:opacity-80"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-gray-200 bg-gray-50 text-ink">
              <Terminal size={14} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-ink leading-tight truncate">
                BSIT 3rd Yr
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-0.5">
                Philippines
              </p>
            </div>
          </a>
        </div>

        {/* Divided 3-Column Dot-Matrix Stats Strip */}
        <div className="reveal d4 border-t border-gray-200 grid grid-cols-3 divide-x divide-gray-200 py-5">
          <a
            href="#projects"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group pr-3 block"
          >
            <p className="font-pixel font-bold text-[1.75rem] sm:text-[2.1rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              03
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-1.5">
              Shipped Apps
            </p>
          </a>

          <Link
            href="/projects/pila"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group px-3 sm:px-5 block"
          >
            <p className="font-pixel font-bold text-[1.75rem] sm:text-[2.1rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              3rd
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-1.5">
              Startup Comp
            </p>
          </Link>

          <a
            href="#experience"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group pl-3 sm:pl-5 block"
          >
            <p className="font-pixel font-bold text-[1.75rem] sm:text-[2.1rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              03
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mt-1.5">
              Live Ops Roles
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
