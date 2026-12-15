"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { publicPath } from "@/lib/site-path";
import { playCardFan, playPress, playTick } from "@/lib/sound";
import { ProjectLogo } from "./ProjectLogo";

const BADGE_LABELS: Record<string, string> = {
  pila: "3RD PLACE STARTUP",
  pisoblox: "PH MARKETPLACE",
  "linkd-design": "CREATOR PLATFORM",
};

const DISPLAY_TAGS: Record<string, string[]> = {
  pila: ["Next.js", "Supabase", "PWA", "QR"],
  pisoblox: ["React", "TypeScript", "Supabase", "Radix"],
  "linkd-design": ["Next.js", "Tailwind", "Framer Motion"],
};

export default function Projects() {
  const [active, setActive] = useState(0);
  const count = PROJECTS.length;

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

        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="projects-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            01 — projects
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            click side cards to fan
          </span>
        </div>
      </div>

      {/* 3D Fanned Spotlight Card Deck (bryllim.com signature) */}
      <div className="deck-stage">
        <div className="relative mx-auto h-[404px] sm:h-[422px] max-w-3xl">
          {PROJECTS.map((project, idx) => {
            const diff = ((idx - active) % count + count) % count;
            const role =
              diff === 0 ? "is-center" : diff === 1 ? "is-right" : "is-left";
            const isCenter = diff === 0;
            const tags = DISPLAY_TAGS[project.slug] ?? project.tech.slice(0, 3);

            return (
              <article
                key={project.slug}
                onClick={() => {
                  if (!isCenter) goTo(idx);
                }}
                onMouseEnter={() => {
                  if (!isCenter) playTick();
                }}
                aria-current={isCenter ? "true" : undefined}
                className={`deck-card ${role} p-4 sm:p-5 flex flex-col h-[396px] sm:h-[414px]`}
              >
                {/* Top badge + card index */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                      project.award
                        ? "bg-ink text-bg font-medium"
                        : "border border-gray-200 bg-gray-50 text-gray-500"
                    }`}
                  >
                    {project.award && <Award size={10} aria-hidden="true" />}
                    {BADGE_LABELS[project.slug] ?? "SHIPPED"}
                  </span>
                  <span className="font-mono text-[10px] text-gray-400 tabular">
                    0{idx + 1}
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
                <p className="text-[13px] leading-snug text-gray-500 line-clamp-2 mb-3">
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
            {PROJECTS.map((p, idx) => (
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
          {PROJECTS.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="group flex items-center justify-between gap-4 py-3 px-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[10.5px] text-gray-400 tabular shrink-0">
                  0{idx + 1}
                </span>
                <ProjectLogo
                  slug={project.slug}
                  size={26}
                  className="transition-transform duration-200 ease-out-expo group-hover:scale-105"
                />
                <span className="font-pixel text-[14px] text-ink shrink-0">
                  {project.title}
                </span>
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
