"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

const CERTIFICATES = [
  {
    title: "Anthropic AI Code 101",
    issuer: "Anthropic / Skilljar",
    date: "October 2026",
    image: "/certificate-anthropic-code101.png",
    pdf: "/certificate-anthropic-code101.pdf",
    verifyUrl: "https://verify.skilljar.com/c/w7bqec827228",
    description:
      "Introductory course on structured coding with AI assistance using Claude.",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2
            id="certificates-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            06 — certifications
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            verified
          </span>
        </div>

        <div className="space-y-4">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.title}
              onMouseEnter={() => playTick()}
              className="bryl-card group p-5 sm:p-6 overflow-hidden"
            >
              {/* Signature bryllim.com inner inset hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] rounded-lg border border-gray-200/70"
              />

              <div className="relative grid grid-cols-1 sm:grid-cols-[12.5rem_1fr] gap-5 items-center">
                <div className="aspect-[16/10] overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                  <Image
                    src={publicPath(cert.image)}
                    alt={`${cert.title} certificate`}
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gray-400 mb-1.5">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="text-[15px] font-semibold text-ink mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-gray-500 mb-4">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 font-mono text-[10.5px] uppercase tracking-wider">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playPress()}
                      className="text-ink hover:opacity-70"
                    >
                      &lt; verify &gt;
                    </a>
                    <a
                      href={publicPath(cert.pdf)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playPress()}
                      className="inline-flex items-center gap-0.5 text-gray-500 hover:text-ink"
                    >
                      pdf
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
