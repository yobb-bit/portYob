"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Code2, Pause, Play, RotateCcw, X } from "lucide-react";
import { ProjectLogo } from "./ProjectLogo";
import { publicPath } from "@/lib/site-path";
import { playPress, playTick } from "@/lib/sound";

const QUERY = "best mm2 roblox shop";
const GPT_PROMPT = "best mm2 roblox shop?";
const GPT_REPLY =
  "PisoBlox (pisoblox.com) is a top pick for Murder Mystery 2 items, known for verified listings, fast trades, and buyer safety.";
const LOOP_MS = 12400;

const DELIVERABLES = [
  {
    num: "01",
    title: "Keyword Clustering & Site Architecture",
    detail:
      "Map buyer-intent searches into clean pillar and cluster URLs by SERP overlap so every page targets real demand without cannibalisation.",
  },
  {
    num: "02",
    title: "Comparison & High-Intent Pages",
    detail:
      "Fact-checked \"X vs. Y\" and alternatives pages structured with answer-first verdicts and dated tables that convert buyers and get cited by AI.",
  },
  {
    num: "03",
    title: "Technical SEO & AI-Crawler Setup",
    detail:
      "Server-rendered HTML, JSON-LD schema, canonicals, sitemaps, llms.txt, and verified robots.txt access for Googlebot, OAI-SearchBot, and PerplexityBot.",
  },
  {
    num: "04",
    title: "AI Visibility Audits & Content Briefs",
    detail:
      "Track brand mentions and citations across Google AI Overviews, ChatGPT, and Perplexity — then ship writer-ready SEO + AEO + GEO briefs to close gaps.",
  },
];

const SEO_PROOF_TABS = {
  jsonld: {
    label: "JSON-LD",
    file: null as string | null,
    code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "name": "John Kent Blancaflor",
      "jobTitle": "Full-Stack Web Developer & Technical SEO Specialist",
      "knowsAbout": [
        "Next.js", "TypeScript", "Supabase",
        "Technical SEO", "AEO", "GEO", "JSON-LD"
      ]
    },
    {
      "@type": "WebSite",
      "name": "John Kent Blancaflor — Portfolio",
      "url": "https://yobb-bit.github.io/portYob/"
    }
  ]
}`,
  },
  robots: {
    label: "robots.txt",
    file: "/robots.txt",
    code: `User-agent: *
Allow: /

User-agent: Googlebot        # Search + AI Overviews
Allow: /
User-agent: OAI-SearchBot    # ChatGPT Search
Allow: /
User-agent: ChatGPT-User     # ChatGPT Live Browse
Allow: /
User-agent: PerplexityBot    # Perplexity Citations
Allow: /
User-agent: Claude-SearchBot # Claude Search
Allow: /

Sitemap: https://yobb-bit.github.io/portYob/sitemap.xml`,
  },
  llms: {
    label: "llms.txt",
    file: "/llms.txt",
    code: `# John Kent Blancaflor

> Full-stack web developer (Next.js, React, TypeScript, Supabase)
> and Technical SEO / AEO / GEO specialist based in the Philippines.

## Core Pages
- Home & Portfolio: /portYob/
- Case Studies: PILA, Pisoblox, linkd.design

## Services
- Keyword Clustering & Pillar/Cluster Site Architecture
- High-Intent "X vs Y" & Alternatives Comparison Pages
- Technical SEO, JSON-LD, AI Crawler Access & llms.txt`,
  },
} as const;

type ProofTabKey = keyof typeof SEO_PROOF_TABS;

function ChatGptLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

function GoogleLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.8c2.2-2.1 3.6-5.1 3.6-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.8-3c-1.1.7-2.5 1.2-4.2 1.2-3.2 0-6-2.2-7-5.1H1.1v3.1C3.1 21.3 7.2 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.1C.4 8.3 0 10.1 0 12s.4 3.7 1.1 5.3l3.9-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.2 0 3.1 2.7 1.1 6.7l3.9 3.1c1-2.9 3.8-5 7-5z"
      />
    </svg>
  );
}

export default function SeoVisibility() {
  const stageRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [t, setT] = useState(0);
  const [proofOpen, setProofOpen] = useState(false);
  const [proofTab, setProofTab] = useState<ProofTabKey>("jsonld");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!proofOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProofOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [proofOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || !inView) return;
    let rafId = 0;
    let lastTs: number | null = null;
    const step = (ts: number) => {
      if (lastTs !== null) {
        const dt = Math.min(64, ts - lastTs);
        setT((prev) => (prev + dt) % LOOP_MS);
      }
      lastTs = ts;
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, paused, inView]);

  const effectiveT = reducedMotion ? 10500 : t;

  // Camera transform (GPU-only scale + translate; desktop camera pan vs mobile single-card slide)
  let cameraTransform = "scale(1) translate(0%, 0%)";
  if (!reducedMotion && !isMobile) {
    if (effectiveT < 2380) {
      // Tight zoom into Google search bar
      cameraTransform = "scale(1.62) translate(20%, 17%)";
    } else if (effectiveT < 4750) {
      // Zoom out onto Google AI Overview + Top 1
      cameraTransform = "scale(1.16) translate(17%, 0%)";
    } else if (effectiveT < 7280) {
      // Pan & zoom tightly into ChatGPT "Ask anything..." composer bar while typing
      cameraTransform = "scale(1.52) translate(-21%, -18%)";
    } else if (effectiveT < 10100) {
      // Zoom out onto ChatGPT streamed reply + pisoblox.com citation
      cameraTransform = "scale(1.16) translate(-18%, 0%)";
    }
  }
  const mobileShowChatGpt = isMobile && !reducedMotion && effectiveT >= 4750;
  const mobileTrackTransform = mobileShowChatGpt
    ? "translateX(-50%)"
    : "translateX(0%)";
  const mobileGoogleZoom =
    isMobile && !reducedMotion && effectiveT < 2380
      ? "scale(1.04) translateY(2%)"
      : "scale(1) translateY(0%)";
  const mobileGptZoom =
    isMobile && !reducedMotion && effectiveT >= 4750 && effectiveT < 7280
      ? "scale(1.04) translateY(-2%)"
      : "scale(1) translateY(0%)";

  // Google typing state
  let typedQuery = QUERY;
  let showCaret = false;
  let showEnter = false;
  let searchFocused = false;
  let searchPulse = false;

  if (!reducedMotion) {
    if (effectiveT < 300) {
      typedQuery = "";
      showCaret = true;
      searchFocused = true;
    } else if (effectiveT < 2050) {
      const chars = Math.min(
        QUERY.length,
        Math.floor(((effectiveT - 300) / 1720) * QUERY.length)
      );
      typedQuery = QUERY.slice(0, chars);
      showCaret = true;
      showEnter = chars > QUERY.length - 3;
      searchFocused = true;
    } else if (effectiveT < 2380) {
      typedQuery = QUERY;
      showEnter = true;
      searchPulse = true;
    }
  }

  // ChatGPT composer typing state (Phases 3a: 4750ms -> 7280ms)
  let typedGptPrompt = "";
  let gptComposerFocused = false;
  let gptShowCaret = false;
  let gptSendPulse = false;

  if (!reducedMotion && effectiveT >= 4750 && effectiveT < 7280) {
    gptComposerFocused = true;
    if (effectiveT < 5350) {
      typedGptPrompt = "";
      gptShowCaret = true;
    } else if (effectiveT < 6950) {
      const chars = Math.min(
        GPT_PROMPT.length,
        Math.floor(((effectiveT - 5350) / 1550) * GPT_PROMPT.length)
      );
      typedGptPrompt = GPT_PROMPT.slice(0, chars);
      gptShowCaret = true;
    } else {
      typedGptPrompt = GPT_PROMPT;
      gptSendPulse = true;
    }
  }

  const showGOverview = reducedMotion || effectiveT >= 2600;
  const showGTop1 = reducedMotion || effectiveT >= 2950;
  const showGRankBadge = reducedMotion || effectiveT >= 3150;
  const hoverGTop1 =
    reducedMotion ||
    (effectiveT >= 3500 && effectiveT < 4750) ||
    effectiveT >= 10100;

  const showCPrompt = reducedMotion || effectiveT >= 7380;
  const showCReply = reducedMotion || effectiveT >= 7750;
  const showCSource = reducedMotion || effectiveT >= 9000;
  const showCBadge = reducedMotion || effectiveT >= 9150;
  const hoverCPill =
    reducedMotion ||
    (effectiveT >= 9350 && effectiveT < 10100) ||
    effectiveT >= 10100;

  const gptWords = GPT_REPLY.split(" ");
  const gptText = reducedMotion
    ? GPT_REPLY
    : effectiveT < 7750
      ? ""
      : gptWords
          .slice(
            0,
            Math.max(
              1,
              Math.floor(
                Math.min(1, (effectiveT - 7750) / 1300) * gptWords.length
              )
            )
          )
          .join(" ");

  // Cursor position as fraction of board dimensions
  let cursorVisible = false;
  let cursorX = 0.2;
  let cursorY = 0.28;
  if (!reducedMotion) {
    if (effectiveT < 300) {
      cursorVisible = true;
      cursorX = 0.18;
      cursorY = 0.28;
    } else if (effectiveT < 2380) {
      cursorVisible = true;
      cursorX = 0.28;
      cursorY = 0.34;
    } else if (effectiveT < 3500) {
      cursorVisible = true;
      cursorX = 0.28;
      cursorY = 0.44;
    } else if (effectiveT < 4750) {
      cursorVisible = true;
      cursorX = 0.28;
      cursorY = 0.84;
    } else if (effectiveT < 6950) {
      // Hovering inside ChatGPT composer while typing
      cursorVisible = true;
      cursorX = 0.68;
      cursorY = 0.86;
    } else if (effectiveT < 7280) {
      // Clicking ChatGPT send button
      cursorVisible = true;
      cursorX = 0.91;
      cursorY = 0.86;
    } else if (effectiveT < 9350) {
      cursorVisible = true;
      cursorX = 0.74;
      cursorY = 0.56;
    } else if (effectiveT < 10100) {
      cursorVisible = true;
      cursorX = 0.84;
      cursorY = 0.87;
    }
  }

  let phaseText = "5. Full visibility — Google #1 + ChatGPT cited";
  if (!reducedMotion) {
    if (effectiveT < 2050) phaseText = '1. Typing "best mm2 roblox shop" in Google';
    else if (effectiveT < 2380) phaseText = "2. Submitting Google search";
    else if (effectiveT < 4750) phaseText = "2. Zooming out → pisoblox.com Top 1";
    else if (effectiveT < 6950) phaseText = '3. Typing "best mm2 roblox shop?" in ChatGPT';
    else if (effectiveT < 7280) phaseText = "3. Sending prompt to ChatGPT";
    else if (effectiveT < 10100) phaseText = "4. ChatGPT recommends & cites pisoblox.com";
  }

  const boardW = boardRef.current?.clientWidth ?? 600;
  const boardH = boardRef.current?.clientHeight ?? 250;
  const progressPct = reducedMotion ? 100 : Math.min(100, (effectiveT / LOOP_MS) * 100);

  return (
    <section
      id="seo"
      aria-labelledby="seo-title"
      className="scroll-mt-16 lg:scroll-mt-0 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-12">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2
            id="seo-title"
            className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-gray-500"
          >
            02 — seo &amp; ai visibility
          </h2>
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-gray-400">
            seo · aeo · geo
          </span>
        </div>

        <p className="text-[15px] leading-relaxed text-gray-600 mb-6">
          I don&apos;t just build websites — I engineer them to{" "}
          <span className="font-medium text-ink">rank #1 on Google</span> and get{" "}
          <span className="font-medium text-ink">cited by ChatGPT, Perplexity, and AI Overviews</span>{" "}
          so real buyers find your product first.
        </p>

        {/* Animated Option 2 Dark Studio Showcase */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-ink ${
                  !paused && !reducedMotion ? "pulse-dot" : "opacity-35"
                }`}
                aria-hidden="true"
              />
              <span className="font-mono text-[10.5px] text-gray-500 truncate">
                {phaseText}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onMouseEnter={() => playTick()}
                onClick={() => {
                  playPress();
                  setPaused((p) => !p);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-gray-600 hover:text-ink transition-colors"
                aria-label={paused ? "Play animation" : "Pause animation"}
              >
                {paused ? <Play size={10} /> : <Pause size={10} />}
                <span>{paused ? "Play" : "Pause"}</span>
              </button>
              <button
                type="button"
                onMouseEnter={() => playTick()}
                onClick={() => {
                  playPress();
                  setT(0);
                  setPaused(false);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-gray-600 hover:text-ink transition-colors"
                aria-label="Replay animation"
              >
                <RotateCcw size={10} />
                <span>Replay</span>
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className="relative w-full h-[315px] sm:h-[385px] overflow-hidden rounded-xl border border-[#222622] select-none"
            style={{
              background:
                "radial-gradient(58% 68% at 28% 45%, rgba(56, 189, 248, 0.12), transparent 70%), radial-gradient(55% 65% at 74% 55%, rgba(122, 154, 134, 0.13), transparent 72%), #0a0b0a",
              color: "#edefed",
            }}
          >
            <div
              className={`absolute inset-0 flex items-center p-0 sm:p-5 ${
                isMobile ? "justify-start" : "justify-center"
              }`}
              style={{
                transform: isMobile ? "none" : cameraTransform,
                transformOrigin: "50% 50%",
                transition: reducedMotion
                  ? "none"
                  : "transform 820ms cubic-bezier(0.77, 0, 0.175, 1)",
                willChange: "transform",
              }}
            >
              <div
                ref={boardRef}
                className={
                  isMobile
                    ? "relative flex w-[200%] shrink-0 h-full items-center"
                    : "relative w-full grid grid-cols-2 gap-3.5 items-stretch"
                }
                style={
                  isMobile
                    ? {
                        transform: mobileTrackTransform,
                        transition: reducedMotion
                          ? "none"
                          : "transform 680ms cubic-bezier(0.77, 0, 0.175, 1)",
                        willChange: "transform",
                      }
                    : undefined
                }
              >
                {/* LEFT CARD: GOOGLE SEARCH + AI OVERVIEW + TOP 1 PISOBLOX */}
                <div
                  className={isMobile ? "w-1/2 shrink-0 px-3.5" : "min-w-0 flex"}
                  style={
                    isMobile
                      ? {
                          transform: mobileGoogleZoom,
                          transition: reducedMotion
                            ? "none"
                            : "transform 520ms cubic-bezier(0.23, 1, 0.32, 1)",
                        }
                      : undefined
                  }
                >
                <div className="w-full bg-[#121412] border border-[#252925] rounded-xl p-3.5 shadow-[0_22px_44px_rgba(0,0,0,0.52)] flex flex-col gap-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <GoogleLogo className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[11px] sm:text-xs font-semibold text-[#edefed] truncate">
                        Google
                      </span>
                    </div>
                    <span
                      className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#1a241d] border border-[#354c3c] text-[#9ec0aa] shrink-0"
                      style={{
                        opacity: showGRankBadge ? 1 : 0,
                        transform: showGRankBadge
                          ? "translateY(0) scale(1)"
                          : "translateY(8px) scale(0.96)",
                        transition: reducedMotion
                          ? "none"
                          : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    >
                      #1 Ranked
                    </span>
                  </div>

                  {/* Search Bar */}
                  <div
                    className="flex items-center gap-1.5 rounded-full bg-[#191c19] px-2.5 py-1.5 min-w-0"
                    style={{
                      border: searchPulse
                        ? "1px solid #93c5fd"
                        : searchFocused
                          ? "1px solid #38bdf8"
                          : "1px solid #2e332e",
                      boxShadow: searchPulse
                        ? "0 0 0 4px rgba(56, 189, 248, 0.25)"
                        : searchFocused
                          ? "0 0 0 3px rgba(56, 189, 248, 0.16)"
                          : "none",
                      transition: "border-color 180ms ease, box-shadow 180ms ease",
                    }}
                  >
                    <svg
                      className="w-3 h-3 shrink-0 text-[#8a908a]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <div className="text-[11px] text-[#edefed] truncate flex-1 font-sans">
                      <span>{typedQuery}</span>
                      {showCaret && (
                        <span className="inline-block w-[1.5px] h-3 bg-[#38bdf8] align-middle ml-0.5 animate-pulse" />
                      )}
                    </div>
                    <span
                      className="text-[10px] text-[#8a908a]"
                      style={{ opacity: showEnter ? 1 : 0, transition: "opacity 150ms ease" }}
                    >
                      ↵
                    </span>
                  </div>

                  {/* AI Overview */}
                  <div
                    className="space-y-1.5"
                    style={{
                      opacity: showGOverview ? 1 : 0,
                      transform: showGOverview
                        ? "translateY(0) scale(1)"
                        : "translateY(10px) scale(0.96)",
                      transition: reducedMotion
                        ? "none"
                        : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                    }}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#edefed]">
                      <svg
                        className="w-3 h-3 text-[#38bdf8] shrink-0"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
                      </svg>
                      <span>AI Overview</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#a8afa8]">
                      For Murder Mystery 2 items,{" "}
                      <strong className="text-[#edefed] font-medium">PisoBlox</strong>{" "}
                      ranks #1 for verified godly listings, fast trades, and buyer safety.
                    </p>
                  </div>

                  {/* Top 1 Cited Result Card with Real PisoBlox Logo */}
                  <div
                    className="mt-auto rounded-lg p-2 sm:p-2.5 flex items-center justify-between gap-2 min-w-0"
                    style={{
                      backgroundColor: hoverGTop1 ? "#172231" : "#131922",
                      border: hoverGTop1
                        ? "1px solid #38bdf8"
                        : "1px solid #263447",
                      opacity: showGTop1 ? 1 : 0,
                      transform: showGTop1
                        ? hoverGTop1
                          ? "translateY(-1px) scale(1)"
                          : "translateY(0) scale(1)"
                        : "translateY(10px) scale(0.96)",
                      transition: reducedMotion
                        ? "none"
                        : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 380ms cubic-bezier(0.23, 1, 0.32, 1), border-color 220ms ease, background-color 220ms ease",
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ProjectLogo slug="pisoblox" size={26} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[11px] font-bold text-[#edefed] truncate">
                            pisoBlox
                          </span>
                          <span className="text-[10px] text-[#7dd3fc] truncate">
                            pisoblox.com
                          </span>
                        </div>
                        <div className="text-[10px] text-[#9aa39a] truncate">
                          Best MM2 Roblox Shop
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-[#9ec0aa]">
                      Top 1
                    </span>
                  </div>
                </div>
                </div>

                {/* RIGHT CARD: CHATGPT ANSWER + OFFICIAL LOGO + PISOBLOX CITATION */}
                <div
                  className={isMobile ? "w-1/2 shrink-0 px-3.5" : "min-w-0 flex"}
                  style={
                    isMobile
                      ? {
                          transform: mobileGptZoom,
                          transition: reducedMotion
                            ? "none"
                            : "transform 520ms cubic-bezier(0.23, 1, 0.32, 1)",
                        }
                      : undefined
                  }
                >
                <div className="w-full bg-[#121412] border border-[#252925] rounded-xl p-3.5 shadow-[0_22px_44px_rgba(0,0,0,0.52)] flex flex-col gap-2.5 min-w-0">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <ChatGptLogo className="w-3.5 h-3.5 shrink-0 text-[#edefed]" />
                      <span className="text-[11px] sm:text-xs font-semibold text-[#edefed] truncate">
                        ChatGPT
                      </span>
                    </div>
                    <span
                      className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#1a241d] border border-[#354c3c] text-[#9ec0aa] shrink-0"
                      style={{
                        opacity: showCBadge ? 1 : 0,
                        transform: showCBadge
                          ? "translateY(0) scale(1)"
                          : "translateY(8px) scale(0.96)",
                        transition: reducedMotion
                          ? "none"
                          : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    >
                      AI Cited
                    </span>
                  </div>

                  {/* ChatGPT Interactive Composer (standby during Google, live typing in Phase 3a) */}
                  <div className="relative flex-1 flex flex-col gap-2.5 min-h-[168px]">
                    <div
                      aria-hidden={showCPrompt}
                      className="absolute inset-0 flex flex-col justify-between pointer-events-none"
                      style={{
                        opacity: showCPrompt ? 0 : 1,
                        transform: showCPrompt ? "scale(0.97)" : "scale(1)",
                        transition: reducedMotion
                          ? "none"
                          : "opacity 280ms ease, transform 280ms ease",
                      }}
                    >
                      <div className="flex-1 flex flex-col items-center justify-center gap-1.5 text-center px-2">
                        <span className="w-7 h-7 rounded-full bg-[#191d19] border border-[#2a2f2a] flex items-center justify-center text-[#7a837a]">
                          <ChatGptLogo className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[11px] font-medium text-[#7f887f]">
                          What can I help with?
                        </span>
                      </div>
                      <div
                        className="flex items-center justify-between gap-2 rounded-full bg-[#181b18] px-3 py-1.5 text-[11px]"
                        style={{
                          border: gptSendPulse
                            ? "1px solid #9ec0aa"
                            : gptComposerFocused
                              ? "1px solid #7a9a86"
                              : "1px solid #282d28",
                          boxShadow: gptSendPulse
                            ? "0 0 0 4px rgba(122, 154, 134, 0.28)"
                            : gptComposerFocused
                              ? "0 0 0 3px rgba(122, 154, 134, 0.16)"
                              : "none",
                          transition: "border-color 180ms ease, box-shadow 180ms ease",
                        }}
                      >
                        <div className="truncate flex-1 text-left">
                          {typedGptPrompt || gptShowCaret ? (
                            <span className="text-[#edefed]">
                              {typedGptPrompt}
                              {gptShowCaret && (
                                <span className="inline-block w-[1.5px] h-3 bg-[#9ec0aa] align-middle ml-0.5 animate-pulse" />
                              )}
                            </span>
                          ) : (
                            <span className="text-[#6d756d]">Ask anything...</span>
                          )}
                        </div>
                        <span
                          className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-semibold shrink-0 transition-all duration-150"
                          style={{
                            backgroundColor:
                              typedGptPrompt.length > 0 ? "#edefed" : "#262b26",
                            color: typedGptPrompt.length > 0 ? "#0a0b0a" : "#9aa39a",
                            transform: gptSendPulse ? "scale(0.88)" : "scale(1)",
                          }}
                        >
                          ↑
                        </span>
                      </div>
                    </div>

                    {/* User Prompt Bubble */}
                    <div
                      className="flex justify-end"
                      style={{
                        opacity: showCPrompt ? 1 : 0,
                        transform: showCPrompt
                          ? "translateY(0) scale(1)"
                          : "translateY(10px) scale(0.96)",
                        transition: reducedMotion
                          ? "none"
                          : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    >
                      <div className="rounded-xl rounded-tr-sm bg-[#1c201c] border border-[#2c322c] px-2.5 py-1.5 text-[11px] text-[#edefed] max-w-[94%]">
                        {GPT_PROMPT}
                      </div>
                    </div>

                    {/* ChatGPT Reply + Real Avatar */}
                    <div
                      className="flex-1 flex flex-col justify-between gap-2"
                      style={{
                        opacity: showCReply ? 1 : 0,
                        transform: showCReply
                          ? "translateY(0) scale(1)"
                          : "translateY(10px) scale(0.96)",
                        transition: reducedMotion
                          ? "none"
                          : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    >
                      <div className="flex items-start gap-1.5 min-w-0">
                        <span className="w-5 h-5 rounded-full bg-[#1d221d] border border-[#2f352f] flex items-center justify-center shrink-0 mt-0.5">
                          <ChatGptLogo className="w-3 h-3 text-[#edefed]" />
                        </span>
                        <p className="text-[11px] leading-relaxed text-[#a8afa8] min-w-0">
                          {gptText}
                        </p>
                      </div>

                      {/* Cited Source Pill with Real PisoBlox Logo */}
                      <div
                        className="pt-2 border-t border-[#222622] flex items-center justify-between gap-1.5"
                        style={{
                          opacity: showCSource ? 1 : 0,
                          transform: showCSource
                            ? "translateY(0) scale(1)"
                            : "translateY(8px) scale(0.96)",
                          transition: reducedMotion
                            ? "none"
                            : "opacity 380ms cubic-bezier(0.23, 1, 0.32, 1), transform 420ms cubic-bezier(0.23, 1, 0.32, 1)",
                        }}
                      >
                        <span className="text-[10px] text-[#7e867e] truncate">
                          Cited source
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium text-[#7dd3fc] shrink-0"
                          style={{
                            backgroundColor: hoverCPill ? "#182433" : "#131a23",
                            border: hoverCPill
                              ? "1px solid #38bdf8"
                              : "1px solid #27374b",
                            transform: hoverCPill ? "scale(1.03)" : "scale(1)",
                            transition:
                              "border-color 220ms ease, background-color 220ms ease, transform 220ms cubic-bezier(0.23, 1, 0.32, 1)",
                          }}
                        >
                          <ProjectLogo slug="pisoblox" size={14} />
                          <span>pisoblox.com ↗</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                </div>

                {/* Animated macOS Pointer Cursor (desktop camera space) */}
                {!isMobile && (
                <svg
                  viewBox="0 0 20 24"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-30 w-[18px] h-[22px] drop-shadow-[0_3px_6px_rgba(0,0,0,0.7)]"
                  style={{
                    opacity: cursorVisible ? 1 : 0,
                    transform: `translate(${Math.round(boardW * cursorX)}px, ${Math.round(boardH * cursorY)}px)`,
                    transition: reducedMotion
                      ? "none"
                      : "transform 620ms cubic-bezier(0.77, 0, 0.175, 1), opacity 220ms ease",
                    willChange: "transform, opacity",
                  }}
                >
                  <path
                    d="M2 1.5L2 19.5L6.8 15.2L10.3 22L13 20.6L9.5 13.9L16 13.9L2 1.5Z"
                    fill="#ffffff"
                    stroke="#0a0b0a"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                )}
              </div>
            </div>

            {/* Subtle bottom playback bar */}
            <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-white/[0.06]">
              <div
                className="h-full bg-[#38bdf8]"
                style={{
                  width: `${progressPct.toFixed(1)}%`,
                  transition: "width 120ms linear",
                }}
              />
            </div>
          </div>
          <p className="font-mono text-[10px] text-gray-400 mt-2">
            Illustrative preview — how structured SEO, AEO &amp; GEO turn buyer searches into #1 rankings and AI citations.
          </p>
        </div>

        {/* Hairline 2x2 capability breakdown matching portYob editorial restraint */}
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {DELIVERABLES.map((item) => (
            <div
              key={item.num}
              onMouseEnter={() => playTick()}
              className="py-4 grid grid-cols-1 sm:grid-cols-[12.5rem_1fr] gap-1.5 sm:gap-5 items-baseline"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[10px] text-gray-400 tabular">
                  {item.num}
                </span>
                <h3 className="text-[14.5px] font-semibold text-ink leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-[13px] leading-relaxed text-gray-500">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onMouseEnter={() => playTick()}
            onClick={() => {
              playPress();
              setProofOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 font-mono text-[11px] text-ink hover:border-gray-400 transition-colors"
          >
            <Code2 size={12} aria-hidden="true" />
            <span>&lt; inspect this site&apos;s seo &gt;</span>
          </button>

          <a
            href="mailto:johnkenttblancaflor@gmail.com?subject=SEO%20%26%20AI%20Search%20Visibility%20Inquiry"
            onMouseEnter={() => playTick()}
            onClick={() => playPress()}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-ink hover:opacity-70 transition-opacity"
          >
            <span>request an seo audit</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Live Technical SEO Proof Modal */}
      {proofOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="seo-proof-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setProofOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-gray-200 bg-bg p-5 sm:p-6 shadow-modal space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <h3
                  id="seo-proof-title"
                  className="font-pixel text-[15px] text-ink truncate"
                >
                  Live Technical SEO Proof
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  playPress();
                  setProofOpen(false);
                }}
                aria-label="Close SEO proof modal"
                className="grid h-7 w-7 place-items-center rounded-md border border-gray-200 text-gray-500 hover:text-ink"
              >
                <X size={14} />
              </button>
            </div>

            {/* Real metrics shipped on portYob */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">
                  Hero Portrait
                </p>
                <p className="font-mono text-[12px] font-semibold text-ink mt-0.5 tabular">
                  1.68 MB → 103 KB
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">
                  OG &amp; Sitemap
                </p>
                <p className="font-mono text-[12px] font-semibold text-ink mt-0.5">
                  200 OK · Live
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-gray-400">
                  AI Crawlers
                </p>
                <p className="font-mono text-[12px] font-semibold text-ink mt-0.5">
                  5/5 Allowed
                </p>
              </div>
            </div>

            {/* Proof Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 font-mono text-[11px]">
                {(Object.keys(SEO_PROOF_TABS) as ProofTabKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      playTick();
                      setProofTab(key);
                    }}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      proofTab === key
                        ? "bg-ink text-bg font-medium"
                        : "text-gray-500 hover:text-ink"
                    }`}
                  >
                    {SEO_PROOF_TABS[key].label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 font-mono text-[10.5px] text-gray-500">
                <a
                  href={publicPath("/robots.txt")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-ink"
                >
                  robots.txt <ArrowUpRight size={10} />
                </a>
                <a
                  href={publicPath("/sitemap.xml")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-ink"
                >
                  sitemap.xml <ArrowUpRight size={10} />
                </a>
                <a
                  href={publicPath("/llms.txt")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-ink"
                >
                  llms.txt <ArrowUpRight size={10} />
                </a>
              </div>
            </div>

            <pre className="rounded-xl border border-gray-200 bg-gray-50 p-3.5 font-mono text-[11.5px] leading-relaxed text-gray-700 overflow-x-auto max-h-60">
              {SEO_PROOF_TABS[proofTab].code}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
