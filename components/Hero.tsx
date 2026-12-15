"use client";

import Image from "next/image";
import Link from "next/link";
import {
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

// Compact tilted tech marks rendered inline inside the bio sentence (bryllim.com signature)
const STACK_TILES = [
  { label: "Next.js", short: "N", rotate: "-12deg" },
  { label: "React", short: "Re", rotate: "9deg" },
  { label: "TypeScript", short: "TS", rotate: "-7deg" },
  { label: "Supabase", short: "SB", rotate: "12deg" },
];

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-10 sm:pt-16 pb-6">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        {/* Main Hero Split: Frameless Monochrome Portrait (left) + Pixel Name & Inline-Pill Bio (right) */}
        <div className="grid grid-cols-1 sm:grid-cols-[15rem_1fr] gap-7 sm:gap-10 items-center pb-10">
          <div className="reveal d1 relative mx-auto sm:mx-0 w-52 h-52 sm:w-[14.5rem] sm:h-[14.5rem] select-none">
            <div className="relative h-full w-full overflow-hidden photo-fade-bottom">
              <Image
                src={publicPath("/portrait.jpg")}
                alt="John Kent Blancaflor"
                fill
                priority
                sizes="(max-width: 640px) 208px, 232px"
                className="object-cover object-top grayscale contrast-[1.08] brightness-[1.02] dark:brightness-[0.92] transition-all duration-500 hover:grayscale-0"
              />
              {/* Subtle print dither/halftone grain masked radially so it dissolves invisibly into the page */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 halftone-fine mask-circle opacity-[0.22] dark:opacity-[0.16] mix-blend-multiply dark:mix-blend-screen"
              />
            </div>
          </div>

          <div className="reveal d2">
            <h1
              id="hero-title"
              className="font-pixel text-3xl sm:text-[2.55rem] leading-none text-ink mb-4"
            >
              John Kent
            </h1>

            <p className="intro-copy text-[15px] text-gray-600 max-w-xl">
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
              <span className="intro-logos" aria-label="Next.js, React, TypeScript, and Supabase">
                {STACK_TILES.map((tile) => (
                  <span
                    key={tile.label}
                    title={tile.label}
                    onMouseEnter={() => playTick()}
                    style={{ transform: `rotate(${tile.rotate})` }}
                    className="intro-logo-tile font-mono text-[10px] font-semibold tracking-tight cursor-default"
                  >
                    {tile.short}
                  </span>
                ))}
              </span>{" "}
              and running{" "}
              <span className="intro-tag" onMouseEnter={() => playTick()}>
                <PackageCheck size={13} strokeWidth={1.9} aria-hidden="true" />
                live ops
              </span>{" "}
              at <span className="font-medium text-ink">BloxSupply</span> — plus engineering{" "}
              <a href="#seo" className="intro-tag hover:opacity-80" onMouseEnter={() => playTick()} onClick={() => playPress()}>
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
          </div>
        </div>

        {/* Row 1: Divided 3-Column Affiliations & Real Roles Strip (exact bryllim.com rhythm) */}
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
              <p className="text-[13px] font-semibold text-ink leading-tight truncate">
                BloxSupply
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-0.5">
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
              <p className="text-[13px] font-semibold text-ink leading-tight truncate">
                PILA PWA
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-0.5">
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
              <p className="text-[13px] font-semibold text-ink leading-tight truncate">
                BSIT 3rd Yr
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-0.5">
                Philippines
              </p>
            </div>
          </a>
        </div>

        {/* Row 2: Divided 3-Column Pixel Stats Strip */}
        <div className="reveal d4 border-t border-gray-200 grid grid-cols-3 divide-x divide-gray-200 py-5">
          <a
            href="#projects"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group pr-3 block"
          >
            <p className="font-pixel text-[1.45rem] sm:text-[1.7rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              03
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-1.5">
              Shipped Apps
            </p>
          </a>

          <Link
            href="/projects/pila"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group px-3 sm:px-5 block"
          >
            <p className="font-pixel text-[1.45rem] sm:text-[1.7rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              3rd
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-1.5">
              Startup Comp
            </p>
          </Link>

          <a
            href="#experience"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="group pl-3 sm:pl-5 block"
          >
            <p className="font-pixel text-[1.45rem] sm:text-[1.7rem] leading-none text-ink tabular inline-flex items-baseline gap-1">
              03
              <ArrowUpRight
                size={12}
                className="text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </p>
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400 mt-1.5">
              Live Ops Roles
            </p>
          </a>
        </div>

        {/* Signature horizontal halftone fade separator */}
        <div
          aria-hidden="true"
          className="h-5 w-full halftone-wide mask-fade-x opacity-25 mt-2"
        />
      </div>
    </section>
  );
}
