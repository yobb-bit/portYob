"use client";

import { useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";
import { FooterPixelHorizon } from "./FooterPixelHorizon";

const EMAIL = "johnkenttblancaflor@gmail.com";
const DISCORD = "1.10649";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopy = async () => {
    playPress();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleCopyDiscord = async () => {
    playPress();
    try {
      await navigator.clipboard.writeText(DISCORD);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2000);
    } catch {}
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 lg:scroll-mt-0 pt-12 sm:pt-16 pb-20"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="mb-6">
          <h2
            id="contact-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            contact
          </h2>
        </div>

        <p className="text-[15px] leading-relaxed text-gray-600 mb-6 max-w-lg">
          Available for end-to-end e-commerce ops, custom storefront &amp; SaaS builds, Google/AI search visibility projects, and OJT / junior developer or IT support roles.
        </p>

        <div className="mb-12 sm:mb-24">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${EMAIL}`}
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF6EE] dark:text-[#141210] hover:opacity-90 transition-opacity"
            >
              <Mail size={14} strokeWidth={1.9} aria-hidden="true" />
              Say hello
            </a>

            <button
              type="button"
              onMouseEnter={() => playTick()}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2 text-[13px] font-medium text-ink hover:border-gray-400 transition-colors"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={13} strokeWidth={2.2} className="text-emerald-500" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={publicPath("/John-Kent-CV.pdf")}
              download
              onMouseEnter={() => playTick()}
              onClick={() => playPress()}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-[13px] font-medium text-ink hover:border-gray-400 transition-colors"
            >
              <ArrowDownToLine size={13} strokeWidth={1.9} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://github.com/yobb-bit"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playTick()}
              className="inline-flex items-center gap-1 py-1 font-mono text-[12px] text-gray-500 hover:text-ink transition-colors"
            >
              github
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <a
              href="https://www.facebook.com/itsyaboikent"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playTick()}
              className="inline-flex items-center gap-1 py-1 font-mono text-[12px] text-gray-500 hover:text-ink transition-colors"
            >
              facebook
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <button
              type="button"
              onMouseEnter={() => playTick()}
              onClick={handleCopyDiscord}
              className="inline-flex items-center gap-1.5 py-1 font-mono text-[12px] text-gray-500 hover:text-ink transition-colors"
              title="Click to copy Discord username"
            >
              {copiedDiscord ? (
                <>
                  <Check size={12} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-ink">copied 1.10649</span>
                </>
              ) : (
                <span>discord: 1.10649</span>
              )}
            </button>
          </div>
        </div>

        {/* Footer horizon easter egg: Walt & Saul live strictly on this bottom hairline */}
        <FooterPixelHorizon />

        {/* Clean stationery footer row */}
        <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-gray-400">
          <span>© 2026 John Kent Blancaflor</span>
          <a
            href="#hero"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="hover:text-ink transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
