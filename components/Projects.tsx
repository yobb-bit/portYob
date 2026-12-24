"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Play, Sparkles } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { publicPath } from "@/lib/site-path";
import { playCardFan, playPress, playTick } from "@/lib/sound";
import { ProjectLogo } from "./ProjectLogo";

const BADGE_LABELS: Record<string, string> = {
  stockrelay: "FEATURED · LIVE SAAS",
  swalts: "SUNBOLT ARCHITECTURE",
  pila: "3RD PLACE STARTUP",
  pisoblox: "PH MARKETPLACE",
  "linkd-design": "CREATOR PLATFORM",
};

const DISPLAY_TAGS: Record<string, string[]> = {
  stockrelay: ["Node.js", "Python", "discord.py", "Vercel", "SEO / AEO"],
  swalts: ["HTML / CSS", "Vanilla JS", "SUNBOLT"],
  pila: ["Next.js", "Supabase", "PWA", "QR"],
  pisoblox: ["React", "TypeScript", "Supabase", "Radix"],
  "linkd-design": ["Next.js", "Tailwind", "Framer Motion"],
};

export default function Projects() {
  const featuredProject = PROJECTS.find((p) => p.featured);
  const deckProjects = PROJECTS.filter((p) => !p.featured);

  const [active, setActive] = useState(0);
  const count = deckProjects.length;

  const goTo = (index: number) => {
    const next = ((index % count) + count) % count;
    if (next !== active) {
      playCardFan();
      setActive(next);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-16 lg:scroll-mt-0 relative py-12 sm:py-16 overflow-x-clip"
    >
      {/* Subtle circular halftone glow behind section header (exact bryllim.com flourish) */}
      <div className="mx-auto max-w-4xl px-6 sm:px-12 relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-6 h-32 w-32 halftone mask-circle opacity-20 -z-10"
        />

        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="projects-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            projects
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-gray-400 tabular">
            0{PROJECTS.length} shipped
          </span>
        </div>

        {/* Dedicated Featured Project Showcase (StockRelay) */}
        {featuredProject && (
          <article
            aria-label={`Featured project: ${featuredProject.title}`}
            className="bryl-card group mb-10 overflow-hidden p-4 sm:p-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1.22fr_1fr] gap-5 sm:gap-6 items-center">
              {/* Featured preview frame */}
              <Link
                href={`/projects/${featuredProject.slug}`}
                onMouseEnter={() => playTick()}
                onClick={() => playPress()}
                className="relative aspect-[16/9.6] w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100 block"
              >
                {featuredProject.cover && (
                  <Image
                    src={publicPath(featuredProject.cover)}
                    alt={`${featuredProject.title} live product preview`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                  />
                )}
              </Link>

              {/* Featured editorial copy & actions */}
              <div className="flex flex-col min-w-0">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-bg">
                    <Sparkles size={10} aria-hidden="true" />
                    {featuredProject.badge ?? BADGE_LABELS[featuredProject.slug] ?? "FEATURED"}
                  </span>
                  {featuredProject.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-gray-400">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 pulse-dot"
                        aria-hidden="true"
                      />
                      stockrelay.cc
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 mb-2">
                  <ProjectLogo slug={featuredProject.slug} size={30} />
                  <h3 className="font-pixel text-[22px] sm:text-[24px] leading-none text-ink">
                    {featuredProject.title}
                  </h3>
                </div>

                <p className="text-[14px] leading-relaxed text-gray-600 mb-3">
                  {featuredProject.tagline}
                </p>

                <p className="text-[12.5px] leading-relaxed text-gray-500 mb-4">
                  On-site buyer claim portal bridged directly to a private Discord supplier pool with double-claim protection, 2-way live chat, and automatic payout tracking.
                </p>

                <div className="flex flex-wrap gap-1.5 mb-auto">
                  {(DISPLAY_TAGS[featuredProject.slug] ?? featuredProject.tech.slice(0, 4)).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-[2px] font-mono text-[9.5px] uppercase tracking-wider text-gray-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3.5 mt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    onMouseEnter={() => playTick()}
                    onClick={() => playPress()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-wider text-[#FAF6EE] hover:opacity-90 transition-opacity"
                  >
                    case study
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3.5 font-mono text-[10.5px] uppercase tracking-wider text-gray-500">
                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => playTick()}
                        onClick={() => playPress()}
                        className="inline-flex items-center gap-0.5 hover:text-ink"
                      >
                        live
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                    {featuredProject.videoUrl && (
                      <a
                        href={featuredProject.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => playTick()}
                        onClick={() => playPress()}
                        className="inline-flex items-center gap-1 hover:text-ink"
                      >
                        <Play size={10} aria-hidden="true" />
                        60s demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )}

        <div className="mb-2 flex items-center justify-between gap-4">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gray-400">
            more shipped work
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gray-400">
            click side cards or arrows
          </p>
        </div>
      </div>

      {/* 3D Fanned Spotlight Card Deck (bryllim.com signature) */}
      <div className="deck-stage">
        <div className="relative mx-auto h-[416px] sm:h-[436px] max-w-3xl">
          {deckProjects.map((project, idx) => {
            const diff = ((idx - active) % count + count) % count;
            const role =
              diff === 0
                ? "is-center"
                : diff === 1
                  ? "is-right"
                  : diff === count - 1
                    ? "is-left"
                    : "is-back";
            const isCenter = diff === 0;
            const tags = DISPLAY_TAGS[project.slug] ?? project.tech.slice(0, 3);

            return (
              <article
                key={project.slug}
                onClick={() => {
                  if (!isCenter && role !== "is-back") goTo(idx);
                }}
                onMouseEnter={() => {
                  if (!isCenter && role !== "is-back") playTick();
                }}
                aria-current={isCenter ? "true" : undefined}
                aria-hidden={role === "is-back" ? "true" : undefined}
                className={`deck-card ${role} p-4 sm:p-5 flex flex-col h-[408px] sm:h-[428px]`}
              >
                {/* Top badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                      project.award
                        ? "bg-ink text-bg font-medium"
                        : "border border-gray-200 bg-gray-50 text-gray-500"
                    }`}
                  >
                    {project.award && <Award size={10} aria-hidden="true" />}
                    {project.badge ?? BADGE_LABELS[project.slug] ?? "SHIPPED"}
                  </span>
                </div>

                {/* Cover preview */}
                <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100 mb-3.5 shrink-0">
                  {project.cover && (
                    <Image
                      src={publicPath(project.cover)}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 292px, 344px"
                      className="object-cover object-top"
                    />
                  )}
                </div>

                {/* Title & logo + tagline */}
                <div className="flex items-center gap-2.5 mb-1.5">
                  <ProjectLogo slug={project.slug} size={26} />
                  <h3 className="font-pixel text-[17px] leading-snug text-ink">
                    {project.title}
                  </h3>
                </div>
                <p className="text-[13px] leading-snug text-gray-500 line-clamp-2 mb-3 shrink-0">
                  {project.tagline}
                </p>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-1 mb-auto">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-gray-200 bg-gray-50 px-2 py-[1px] font-mono text-[9px] uppercase tracking-wider text-gray-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Card footer actions */}
                <div className="pt-3 mt-3 border-t border-gray-200 flex items-center justify-between gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() => playPress()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-bg hover:opacity-85"
                  >
                    case study
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-wider text-gray-500">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playPress()}
                        className="inline-flex items-center gap-0.5 hover:text-ink"
                      >
                        live
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playPress()}
                        className="inline-flex items-center gap-0.5 hover:text-ink"
                      >
                        code
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Deck controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous project"
            className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 bg-bg text-gray-500 hover:border-gray-400 hover:text-ink"
          >
            <ArrowLeft size={13} />
          </button>

          <div className="flex items-center gap-2">
            {deckProjects.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Show ${p.title}`}
                aria-pressed={active === idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === idx
                    ? "w-6 bg-ink"
                    : "w-1.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next project"
            className="grid h-8 w-8 place-items-center rounded-full border border-gray-200 bg-bg text-gray-500 hover:border-gray-400 hover:text-ink"
          >
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Compact scannable directory links right beneath the deck */}
      <div className="mx-auto max-w-4xl px-6 sm:px-12 mt-2">
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="group flex items-center justify-between gap-4 py-3 px-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ProjectLogo
                  slug={project.slug}
                  size={26}
                  className="transition-transform duration-200 ease-out-expo group-hover:scale-105"
                />
                <span className="text-[14.5px] font-semibold text-ink shrink-0">
                  {project.title}
                </span>
                {project.featured && (
                  <span className="rounded-full bg-ink px-2 py-[1px] font-mono text-[8.5px] uppercase tracking-wider text-bg shrink-0">
                    featured
                  </span>
                )}
                <span className="hidden sm:inline text-[13px] text-gray-500 truncate">
                  {project.tagline}
                </span>
              </div>
              <ArrowUpRight
                size={14}
                className="shrink-0 text-gray-400 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
