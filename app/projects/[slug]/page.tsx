import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Play, Sparkles } from "lucide-react";
import ImageGallery from "@/components/ImageGallery";
import { ProjectLogo } from "@/components/ProjectLogo";
import StockRelayLaunchReel from "@/components/StockRelayLaunchReel";
import { PROJECTS } from "@/lib/projects";
import { publicPath } from "@/lib/site-path";

export const dynamicParams = false;

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const rawSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://yobb-bit.github.io/portYob";
  const siteUrl = rawSiteUrl.replace(/\/+$/, "");
  const pageUrl = `${siteUrl}/projects/${project.slug}/`;
  const coverUrl = project.cover
    ? `${siteUrl}${project.cover}`
    : `${siteUrl}/portrait.jpg`;

  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.purpose,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.purpose,
      url: pageUrl,
      images: [{ url: coverUrl, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];

  if (!project) {
    notFound();
  }

  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article
      className="py-12 sm:py-16"
      aria-labelledby="project-title"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        {/* Top back bar */}
        <div className="flex items-center justify-between gap-4 pb-5 mb-8 border-b border-gray-200">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            projects
          </Link>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            case study
          </span>
        </div>

        {/* Header matching bryllim.com subpage typography */}
        <header className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <ProjectLogo slug={project.slug} size={48} />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1
                  id="project-title"
                  className="font-pixel text-2xl sm:text-3xl leading-none text-ink"
                >
                  {project.title}
                </h1>
                {project.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-bg">
                    <Sparkles size={10} aria-hidden="true" />
                    featured
                  </span>
                )}
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400 mt-1.5">
                case study{project.teamSize ? ` · ${project.teamSize}` : ""}
              </p>
            </div>
          </div>
          <p className="text-[15px] leading-relaxed text-gray-600 mb-6">
            {project.tagline}
          </p>

          {project.award && (
            <div className="bryl-card p-4 mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-bg">
                  <Award size={10} aria-hidden="true" />
                  3rd place
                </span>
                {project.teamSize && (
                  <span className="rounded-full border border-gray-200 bg-bg px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-gray-500">
                    {project.teamSize}
                  </span>
                )}
                {project.timeline && (
                  <span className="rounded-full border border-gray-200 bg-bg px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-gray-500">
                    {project.timeline}
                  </span>
                )}
              </div>
              <p className="text-[13.5px] text-ink">{project.award}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-[13px] font-medium text-bg hover:opacity-85"
              >
                View Live
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-[13px] font-medium text-ink hover:border-gray-400"
              >
                <Play size={12} aria-hidden="true" />
                Watch 60s Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-medium ${
                  project.liveUrl
                    ? "border border-gray-200 bg-gray-50 text-ink hover:border-gray-400"
                    : "bg-ink text-bg hover:opacity-85"
                }`}
              >
                View Source
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        <div className="space-y-10 border-t border-gray-200 pt-8">
          {project.slug === "stockrelay" ? (
            <section aria-labelledby="reel-heading">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h2
                  id="reel-heading"
                  className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
                >
                  product launch reel
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-gray-400">
                  interactive · 8 scenes
                </span>
              </div>
              <StockRelayLaunchReel />
            </section>
          ) : project.cover ? (
            <div className="bryl-card overflow-hidden">
              <div className="relative aspect-[16/9.55] w-full bg-gray-100">
                <Image
                  src={publicPath(project.cover)}
                  alt={`${project.title} overview showcase`}
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 820px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          ) : null}

          <section>
            <h2 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500 mb-3">
              what is this for?
            </h2>
            <p className="font-serif text-[16.5px] leading-[1.72] text-gray-700">
              {project.purpose}
            </p>
          </section>

          {project.features.length > 0 && (
            <section>
              <h2 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500 mb-3">
                features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] text-gray-700"
                  >
                    <span className="h-1 w-1 rounded-full bg-ink shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.tech.length > 0 && (
            <section>
              <h2 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500 mb-3">
                stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gray-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {project.learned && project.learned.length > 0 && (
            <section>
              <h2 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500 mb-3">
                what i learned
              </h2>
              <ul className="space-y-2 text-[14.5px] leading-relaxed text-gray-600">
                {project.learned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gray-400 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.uiShots && project.uiShots.length > 0 && (
            <section>
              <h2 className="font-pixel text-sm text-gray-400 lowercase mb-4">
                the app
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {project.uiShots.map((shot) => (
                  <figure key={shot.src} className="bryl-card overflow-hidden">
                    <div className="aspect-[9/16] overflow-hidden border-b border-gray-200 bg-gray-100">
                      <Image
                        src={publicPath(shot.src)}
                        alt={shot.alt}
                        width={1080}
                        height={1920}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    {shot.caption && (
                      <figcaption className="px-2.5 py-2 font-mono text-[9.5px] uppercase tracking-wider text-gray-500">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-pixel text-sm text-gray-400 lowercase mb-4">
              behind the build
            </h2>
            {project.screenshots.length > 0 ? (
              <ImageGallery
                images={project.screenshots}
                label={`${project.title} screenshots`}
                columns={2}
              />
            ) : (
              <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-6">
                <p className="text-[13px] text-gray-500">
                  Walkthrough screenshots for {project.title} are coming soon. Use the live deploy or source link above to explore it right now.
                </p>
              </div>
            )}
          </section>

          {/* Next project bar */}
          <div className="pt-6 border-t border-gray-200 flex items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="font-mono text-[11px] uppercase tracking-wider text-gray-500 hover:text-ink"
            >
              ← all projects
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink"
            >
              <span>next: {nextProject.title}</span>
              <ArrowRight
                size={13}
                className="group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-12 h-12 w-full halftone-wide mask-fade-x opacity-30"
        />
      </div>
    </article>
  );
}
