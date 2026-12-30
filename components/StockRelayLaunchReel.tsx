"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
} from "lucide-react";
import { ProjectLogo } from "./ProjectLogo";

const TOTAL_MS = 32000;
const STAGE_W = 960;
const STAGE_H = 540;

type Chapter = {
  id: string;
  label: string;
  start: number;
  end: number;
  caption: string;
};

const CHAPTERS: Chapter[] = [
  {
    id: "hook",
    label: "01 Hook",
    start: 0,
    end: 4200,
    caption: "A buyer just paid on Shopify. They want their item in under 2 minutes.",
  },
  {
    id: "problem",
    label: "02 Bridge",
    start: 4200,
    end: 8000,
    caption: "Your storefront plus your Discord supplier pool — zero bots, zero hourly payroll.",
  },
  {
    id: "reveal",
    label: "03 StockRelay",
    start: 8000,
    end: 11200,
    caption: "Meet StockRelay — automated Shopify-to-Discord crowd fulfillment.",
  },
  {
    id: "views",
    label: "04 Live Views",
    start: 11200,
    end: 15600,
    caption: "One dispatch bridge connecting buyer claim portal, Discord offers, and payout wallets.",
  },
  {
    id: "claim",
    label: "05 Claim",
    start: 15600,
    end: 19600,
    caption: "Buyers verify right on your store in 10 seconds — no Discord account required.",
  },
  {
    id: "chat",
    label: "06 Delivery",
    start: 19600,
    end: 24400,
    caption: "First supplier locks the order atomically, chats live with the buyer, and gets paid.",
  },
  {
    id: "scale",
    label: "07 Pricing",
    start: 24400,
    end: 28400,
    caption: "Start with 50 free fulfilled orders across every Roblox game you sell.",
  },
  {
    id: "outro",
    label: "08 Outro",
    start: 28400,
    end: 32000,
    caption: "StockRelay — Roblox fulfillment, automated. Live at stockrelay.cc.",
  },
];

const RING_BADGES = [
  { label: "MM2", bg: "#FFD21F", fg: "#0D0A22" },
  { label: "Adopt Me", bg: "#C6F432", fg: "#0D0A22" },
  { label: "Brainrot", bg: "#18C8E6", fg: "#0D0A22" },
  { label: "Grow a Garden", bg: "#F6F5FB", fg: "#0D0A22" },
  { label: "Pet Sim 99", bg: "#6D4AFF", fg: "#FFFFFF" },
  { label: "Blox Fruits", bg: "#FFD21F", fg: "#0D0A22" },
  { label: "Shopify", bg: "#C6F432", fg: "#0D0A22" },
  { label: "WooCommerce", bg: "#F6F5FB", fg: "#0D0A22" },
  { label: "eBay", bg: "#18C8E6", fg: "#0D0A22" },
  { label: "Custom Store", bg: "#6D4AFF", fg: "#FFFFFF" },
  { label: "2-Way Chat", bg: "#FFD21F", fg: "#0D0A22" },
  { label: "Anti-Ghost", bg: "#C6F432", fg: "#0D0A22" },
  { label: "Atomic Lock", bg: "#F6F5FB", fg: "#0D0A22" },
  { label: "Auto Wallet", bg: "#18C8E6", fg: "#0D0A22" },
];

// Easing helpers for deterministic 60fps & frame-accurate MP4 export
function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutExpo(t: number) {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeOutBack(t: number) {
  const x = clamp01(t);
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function progress(t: number, start: number, dur: number) {
  return clamp01((t - start) / dur);
}

function sceneEnvelope(t: number, start: number, end: number, fadeIn = 260, fadeOut = 260) {
  if (t < start || t > end) return 0;
  const inA = fadeIn > 0 ? clamp01((t - start) / fadeIn) : 1;
  const outA = fadeOut > 0 ? clamp01((end - t) / fadeOut) : 1;
  return Math.min(inA, outA);
}

function formatClock(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

declare global {
  interface Window {
    __setStockRelayReelTime?: (ms: number, hideUi?: boolean) => void;
  }
}

export default function StockRelayLaunchReel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [t, setT] = useState(950);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [exportMode, setExportMode] = useState(false);

  // Measure outer container to scale canonical 960x540 stage crisply at any viewport
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / STAGE_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setPlaying(false);
      setT(12600);
    }
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setPlaying(false);
        setT(12600);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Deterministic hook for 1080p MP4 export via headless Chrome
  useEffect(() => {
    window.__setStockRelayReelTime = (ms: number, hideUi = false) => {
      setPlaying(false);
      setExportMode(hideUi);
      setT(Math.max(0, Math.min(TOTAL_MS - 1, ms)));
    };
    return () => {
      delete window.__setStockRelayReelTime;
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || reducedMotion || exportMode) return;
    let raf = 0;
    let last: number | null = null;
    const loop = (now: number) => {
      if (last !== null) {
        const dt = Math.min(50, now - last);
        setT((prev) => (prev + dt) % TOTAL_MS);
      }
      last = now;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, inView, reducedMotion, exportMode]);

  const currentChapterIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => t >= c.start && t < c.end)
  );
  const currentChapter = CHAPTERS[currentChapterIdx] ?? CHAPTERS[0];

  const jumpChapter = (delta: number) => {
    const nextIdx = (currentChapterIdx + delta + CHAPTERS.length) % CHAPTERS.length;
    setT(CHAPTERS[nextIdx].start + 120);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = clamp01((e.clientX - rect.left) / rect.width);
    setT(Math.round(ratio * (TOTAL_MS - 1)));
  };

  // --- Scene envelopes ---
  const s1 = sceneEnvelope(t, 0, 4200, 180, 300);
  const s2 = sceneEnvelope(t, 4000, 8100, 280, 280);
  const s3 = sceneEnvelope(t, 7900, 11300, 280, 280);
  const s4 = sceneEnvelope(t, 11100, 15700, 300, 280);
  const s5 = sceneEnvelope(t, 15500, 19700, 280, 280);
  const s6 = sceneEnvelope(t, 19500, 24500, 280, 280);
  const s7 = sceneEnvelope(t, 24300, 28500, 300, 280);
  const s8 = sceneEnvelope(t, 28300, 32000, 320, 0);

  // Scene 1 timings
  const s1Num = easeOutBack(progress(t, 120, 620));
  const s1Card = easeOutExpo(progress(t, 260, 720));
  const s1ClockDeg = (t / 4200) * 68;
  const s1Badge = easeOutBack(progress(t, 1150, 520));

  // Scene 2 timings
  const s2Local = t - 4000;
  const s2Left = easeOutBack(progress(s2Local, 180, 540));
  const s2Plus = easeOutBack(progress(s2Local, 520, 420));
  const s2Right = easeOutBack(progress(s2Local, 820, 540));
  const s2Phase2 = easeOutExpo(progress(s2Local, 2150, 520));

  // Scene 3 timings
  const s3Local = t - 7900;
  const s3Icon = easeOutBack(progress(s3Local, 160, 620));
  const s3Title = easeOutExpo(progress(s3Local, 480, 640));
  const s3Sub = easeOutExpo(progress(s3Local, 950, 520));

  // Scene 4 timings (3-screen fan-out)
  const s4Local = t - 11100;
  const s4Head = easeOutExpo(progress(s4Local, 100, 520));
  const s4Center = easeOutBack(progress(s4Local, 320, 680));
  const s4Left = easeOutExpo(progress(s4Local, 540, 720));
  const s4Right = easeOutExpo(progress(s4Local, 660, 720));

  // Scene 5 timings (Claim modal typing)
  const s5Local = t - 15500;
  const s5Card = easeOutExpo(progress(s5Local, 140, 620));
  const s5Copy = easeOutExpo(progress(s5Local, 380, 580));
  const codeText = "5QGP8G5PW";
  const userText = "PixelKnight99";
  const typedCode = codeText.slice(0, Math.floor(progress(s5Local, 780, 900) * codeText.length));
  const typedUser = userText.slice(0, Math.floor(progress(s5Local, 1750, 950) * userText.length));
  const claimBtnReady = s5Local >= 2750;

  // Scene 6 timings (2-way chat + Got it? checkmarks)
  const s6Local = t - 19500;
  const s6Card = easeOutExpo(progress(s6Local, 140, 600));
  const s6Msg1 = easeOutExpo(progress(s6Local, 650, 420));
  const s6Msg2 = easeOutExpo(progress(s6Local, 1350, 420));
  const s6Msg3 = easeOutExpo(progress(s6Local, 2050, 420));
  const s6Chk1 = easeOutBack(progress(s6Local, 1150, 420));
  const s6Chk2 = easeOutBack(progress(s6Local, 1750, 420));
  const s6Chk3 = easeOutBack(progress(s6Local, 2350, 420));

  // Scene 7 timings (Radial 50 free orders burst)
  const s7Local = t - 24300;
  const s7Ring = easeOutExpo(progress(s7Local, 160, 820));
  const s7Center = easeOutBack(progress(s7Local, 380, 620));
  const s7Spin = (s7Local / 4200) * 18;

  // Scene 8 timings (Outro lockup)
  const s8Local = t - 28300;
  const s8Logo = easeOutBack(progress(s8Local, 160, 640));
  const s8Tag = easeOutExpo(progress(s8Local, 650, 560));
  const outroSub = "Roblox fulfillment, automated.";
  const typedOutro = outroSub.slice(
    0,
    Math.floor(progress(s8Local, 850, 1250) * outroSub.length)
  );

  const chapterCounter = `${String(currentChapterIdx + 1).padStart(2, "0")} / ${String(
    CHAPTERS.length
  ).padStart(2, "0")}`;

  return (
    <div
      className={
        exportMode
          ? ""
          : "overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:bg-[#181512] shadow-card dark:shadow-none"
      }
    >
      {/* Top reel chrome bar (hidden during MP4 export) */}
      {!exportMode && (
        <div className="flex items-center justify-between gap-3 border-b border-gray-200 bg-gray-50 dark:bg-[#181512] px-3.5 py-2 sm:px-4">
          <div className="flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${
                playing ? "bg-accent pulse-dot" : "bg-gray-400"
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500 truncate">
              stockrelay.cc · {playing ? "playing" : "paused"}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400 tabular shrink-0">
            scene {chapterCounter}
          </span>
        </div>
      )}

      {/* 16:9 Cinema Frame */}
      <div
        ref={frameRef}
        id="stockrelay-reel-stage"
        className={`relative aspect-video w-full overflow-hidden select-none bg-[#F6F5FB] dark:bg-[#181512] ${
          exportMode ? "rounded-none border-0 shadow-none" : ""
        }`}
      >
        {/* Scaled canonical 960x540 motion canvas */}
        <div
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="relative overflow-hidden font-sans text-[#0D0A22] dark:text-[#F4EFE6]"
        >
          {/* ================================================================
              SCENE 1: 2 MIN HOOK + ANIMATED CLOCK DIAL + TILTED SHOPIFY CARD
             ================================================================ */}
          {s1 > 0 && (
            <div
              style={{ opacity: s1 }}
              className="absolute inset-0 flex items-center bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(62% 72% at 22% 35%, rgba(255, 210, 31, 0.24), transparent 72%), radial-gradient(58% 68% at 84% 72%, rgba(109, 74, 255, 0.22), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0 dark:opacity-75"
              />

              {/* Animated SVG clock tick ring behind the tilted card */}
              <svg
                viewBox="0 0 420 420"
                className="absolute right-[72px] top-[52px] w-[430px] h-[430px] pointer-events-none text-[#3F22B8] dark:text-[#9D85FF]"
                style={{
                  opacity: 0.48 * s1Card,
                  transform: `rotate(${s1ClockDeg}deg)`,
                }}
                aria-hidden="true"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="192"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="6 14"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="166"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeOpacity="0.28"
                />
                <path
                  d="M210 18 A192 192 0 0 1 395 162"
                  fill="none"
                  stroke="#FFD21F"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              {/* Left kinetic hero stat */}
              <div
                className="pl-[72px] w-[460px] z-10"
                style={{
                  transform: `translateY(${(1 - s1Num) * 28}px) scale(${0.92 + 0.08 * s1Num})`,
                }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[132px] font-black leading-[0.88] tracking-[-0.05em] text-[#0D0A22] dark:text-[#F4EFE6] tabular-nums">
                    2
                  </span>
                  <span className="text-[52px] font-extrabold tracking-[-0.03em] text-[#3F22B8] dark:text-[#A992FF]">
                    min
                  </span>
                </div>
                <p className="mt-3 text-[26px] font-bold tracking-[-0.02em] text-[#0D0A22] dark:text-[#F4EFE6]">
                  after Shopify checkout
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4C4566] dark:text-[#BEB6A8] max-w-[330px]">
                  Your customer just paid for a Roblox item. Will they wait hours in Discord—or get it now?
                </p>
              </div>

              {/* Right tilted Shopify paid order card */}
              <div
                className="absolute right-[92px] top-[76px] w-[356px] rounded-[26px] border-[3.5px] border-[#0D0A22] dark:border-[#4A4239] bg-white dark:bg-[#221E1A] p-6 shadow-[10px_10px_0_#0D0A22] dark:shadow-[10px_10px_0_#0A0807]"
                style={{
                  transform: `translateY(${(1 - s1Card) * 56}px) rotate(${-5 + (1 - s1Card) * -4}deg)`,
                }}
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#E4E0F2] dark:border-[#363029]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B6488] dark:text-[#A69D8F]">
                      Shopify Storefront
                    </p>
                    <p className="text-[20px] font-extrabold text-[#0D0A22] dark:text-[#F4EFE6] mt-0.5">
                      Order #1048
                    </p>
                  </div>
                  <span className="rounded-full bg-[#C6F432] border-2 border-[#0D0A22] px-3 py-1 text-[12px] font-extrabold text-[#0D0A22]">
                    Paid ✓
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-[#F6F5FB] dark:bg-[#181512] border-2 border-[#0D0A22] dark:border-[#3E3730] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-extrabold text-[#0D0A22] dark:text-[#F4EFE6]">
                      Icepiercer (MM2)
                    </span>
                    <span className="text-[16px] font-extrabold text-[#3F22B8] dark:text-[#A992FF] tabular-nums">
                      $14.99
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#5B5478] dark:text-[#B4ABA0] mt-1">
                    Confirmation code:{" "}
                    <strong className="font-mono text-[#0D0A22] dark:text-[#F4EFE6]">
                      5QGP8G5PW
                    </strong>
                  </p>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#5B5478] dark:text-[#B4ABA0]">Delivery target</span>
                    <span className="font-bold text-[#0D0A22] dark:text-[#F4EFE6]">
                      Under 2 minutes
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#5B5478] dark:text-[#B4ABA0]">Buyer Discord needed</span>
                    <span className="font-bold text-[#3F22B8] dark:text-[#C6F432]">None</span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-[#FFD21F] border-2 border-[#0D0A22] py-2.5 text-center text-[13.5px] font-extrabold text-[#0D0A22] shadow-[3px_3px_0_#0D0A22]">
                  Claim item on storefront →
                </div>

                {/* Popping StockRelay badge in corner */}
                <div
                  className="absolute -right-5 -bottom-5 rounded-2xl border-[3px] border-[#0D0A22] dark:border-[#3E3730] bg-[#141029] p-2 shadow-[5px_5px_0_#FFD21F]"
                  style={{
                    transform: `scale(${s1Badge}) rotate(8deg)`,
                  }}
                >
                  <ProjectLogo slug="stockrelay" size={44} />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 2: VISUAL EQUATION (SHOPIFY + DISCORD = ?)
             ================================================================ */}
          {s2 > 0 && (
            <div
              style={{ opacity: s2 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(60% 70% at 50% 45%, rgba(24, 200, 230, 0.16), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Phase 2A: Visual equation tiles */}
              <div
                className="relative z-10 flex items-center gap-8"
                style={{
                  transform: `translateY(${-s2Phase2 * 38}px) scale(${1 - s2Phase2 * 0.14})`,
                }}
              >
                {/* Store tile */}
                <div
                  className="flex flex-col items-center gap-3"
                  style={{
                    opacity: s2Left,
                    transform: `translateX(${(1 - s2Left) * -40}px) scale(${0.86 + 0.14 * s2Left})`,
                  }}
                >
                  <div className="w-[148px] h-[148px] rounded-[28px] border-[3.5px] border-[#0D0A22] bg-[#C6F432] shadow-[8px_8px_0_#0D0A22] dark:shadow-[8px_8px_0_#0A0807] flex flex-col items-center justify-center">
                    <span className="text-[46px] font-black text-[#0D0A22] leading-none">$</span>
                    <span className="mt-1 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#0D0A22]">
                      Paid Order
                    </span>
                  </div>
                  <span className="text-[22px] font-extrabold text-[#0D0A22] dark:text-[#F4EFE6]">
                    Your Store
                  </span>
                </div>

                {/* Plus circle */}
                <div
                  className="w-[62px] h-[62px] rounded-full border-[3.5px] border-[#0D0A22] bg-[#3F22B8] text-[#FFD21F] text-[36px] font-black flex items-center justify-center shadow-[5px_5px_0_#0D0A22] dark:shadow-[5px_5px_0_#0A0807] -mt-8"
                  style={{
                    opacity: s2Plus,
                    transform: `scale(${0.5 + 0.5 * s2Plus})`,
                  }}
                >
                  +
                </div>

                {/* Discord Supplier Pool tile */}
                <div
                  className="flex flex-col items-center gap-3"
                  style={{
                    opacity: s2Right,
                    transform: `translateX(${(1 - s2Right) * 40}px) scale(${0.86 + 0.14 * s2Right})`,
                  }}
                >
                  <div className="w-[148px] h-[148px] rounded-[28px] border-[3.5px] border-[#0D0A22] bg-[#6D4AFF] shadow-[8px_8px_0_#0D0A22] dark:shadow-[8px_8px_0_#0A0807] flex flex-col items-center justify-center">
                    <span className="text-[42px] font-black text-[#FFD21F] leading-none">#</span>
                    <span className="mt-1 text-[13px] font-extrabold uppercase tracking-[0.08em] text-white">
                      Suppliers
                    </span>
                  </div>
                  <span className="text-[22px] font-extrabold text-[#0D0A22] dark:text-[#F4EFE6]">
                    Discord Pool
                  </span>
                </div>
              </div>

              {/* Phase 2B: Punchline question */}
              <div
                className="relative z-10 mt-6 text-center"
                style={{
                  opacity: s2Phase2,
                  transform: `translateY(${(1 - s2Phase2) * 24}px)`,
                }}
              >
                <p className="text-[46px] font-black tracking-[-0.035em] text-[#0D0A22] dark:text-[#F4EFE6] leading-tight">
                  Deliver with{" "}
                  <span className="text-[#3F22B8] dark:text-[#FFD21F]">zero hourly staff?</span>
                </p>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 3: BRAND REVEAL — STOCKRELAY POP + SPARKLES
             ================================================================ */}
          {s3 > 0 && (
            <div
              style={{
                opacity: s3,
                background:
                  "radial-gradient(55% 65% at 50% 48%, rgba(109, 74, 255, 0.42), transparent 72%), #141029",
              }}
              className="absolute inset-0 flex flex-col items-center justify-center text-white"
            >
              {/* Decorative geometric sparkles */}
              {[
                { top: 108, left: 218, color: "#FFD21F", size: 22 },
                { top: 132, right: 205, color: "#C6F432", size: 18 },
                { bottom: 132, left: 256, color: "#18C8E6", size: 16 },
                { bottom: 118, right: 248, color: "#FFD21F", size: 24 },
              ].map((sp, idx) => (
                <svg
                  key={idx}
                  viewBox="0 0 24 24"
                  style={{
                    position: "absolute",
                    top: sp.top,
                    left: sp.left,
                    right: sp.right,
                    bottom: sp.bottom,
                    width: sp.size,
                    height: sp.size,
                    opacity: s3Icon,
                    transform: `scale(${0.4 + 0.6 * s3Icon}) rotate(${idx * 18}deg)`,
                  }}
                  aria-hidden="true"
                >
                  <path
                    d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2Z"
                    fill={sp.color}
                  />
                </svg>
              ))}

              <div className="flex items-center gap-6">
                <div
                  className="rounded-[24px] border-[3.5px] border-[#0D0A22] shadow-[8px_8px_0_#FFD21F] overflow-hidden"
                  style={{
                    transform: `scale(${0.65 + 0.35 * s3Icon})`,
                  }}
                >
                  <ProjectLogo slug="stockrelay" size={96} />
                </div>
                <div
                  style={{
                    opacity: s3Title,
                    transform: `translateX(${(1 - s3Title) * 28}px)`,
                  }}
                >
                  <p className="text-[76px] font-black tracking-[-0.045em] leading-none text-white">
                    Stock<span className="text-[#FFD21F]">Relay</span>
                  </p>
                </div>
              </div>

              <p
                className="mt-5 text-[22px] font-semibold text-[#D3CCF0] tracking-[-0.01em]"
                style={{
                  opacity: s3Sub,
                  transform: `translateY(${(1 - s3Sub) * 14}px)`,
                }}
              >
                Automated Shopify-to-Discord crowd fulfillment
              </p>
            </div>
          )}

          {/* ================================================================
              SCENE 4: 3-SCREEN FAN-OUT (BUYER PORTAL / DISCORD / PAYOUTS)
             ================================================================ */}
          {s4 > 0 && (
            <div
              style={{ opacity: s4 }}
              className="absolute inset-0 flex flex-col items-center pt-[40px] bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 100%, rgba(109, 74, 255, 0.18), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0"
              />

              <div
                className="relative z-10 text-center"
                style={{
                  opacity: s4Head,
                  transform: `translateY(${(1 - s4Head) * 18}px)`,
                }}
              >
                <p className="text-[44px] font-black tracking-[-0.04em] text-[#0D0A22] dark:text-[#F4EFE6] leading-none">
                  One bridge.{" "}
                  <span className="text-[#3F22B8] dark:text-[#A992FF]">Three live views.</span>
                </p>
              </div>

              <div className="relative w-full flex-1 mt-6">
                {/* LEFT SCREEN: Dark Buyer Claim Portal */}
                <div
                  className="absolute left-[46px] top-[34px] w-[280px] h-[350px] rounded-[24px] border-[3.5px] border-[#0D0A22] dark:border-[#3E3730] bg-[#0A0B0A] text-[#EDEFED] p-5 shadow-[8px_8px_0_#0D0A22] dark:shadow-[8px_8px_0_#0A0807]"
                  style={{
                    opacity: s4Left,
                    transform: `translateY(${(1 - s4Left) * 85}px) rotate(-6deg)`,
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] text-[#8E968E] pb-3 border-b border-[#232723]">
                    <span className="font-bold text-[#EDEFED]">Buyer Claim Portal</span>
                    <span className="text-[#7A9A86]">● Live</span>
                  </div>
                  <p className="mt-4 text-[17px] font-bold">Claim your order</p>
                  <p className="mt-1 text-[11.5px] text-[#9AA39A]">
                    No Discord account required.
                  </p>
                  <div className="mt-4 space-y-2.5">
                    <div className="rounded-lg border border-[#2B302B] bg-[#141614] px-3 py-2 text-[12px] font-mono text-[#EDEFED]">
                      5QGP8G5PW
                    </div>
                    <div className="rounded-lg border border-[#2B302B] bg-[#141614] px-3 py-2 text-[12px] text-[#EDEFED]">
                      PixelKnight99
                    </div>
                  </div>
                  <div className="mt-4 rounded-full bg-[#EDEFED] py-2 text-center text-[12px] font-bold text-[#0A0B0A]">
                    Claim order now →
                  </div>
                </div>

                {/* RIGHT SCREEN: Supplier Payout Ledger */}
                <div
                  className="absolute right-[46px] top-[34px] w-[280px] h-[350px] rounded-[24px] border-[3.5px] border-[#0D0A22] dark:border-[#4A4239] bg-white dark:bg-[#221E1A] p-5 shadow-[8px_8px_0_#0D0A22] dark:shadow-[8px_8px_0_#0A0807]"
                  style={{
                    opacity: s4Right,
                    transform: `translateY(${(1 - s4Right) * 85}px) rotate(6deg)`,
                  }}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#E4E0F2] dark:border-[#363029]">
                    <span className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#3F22B8] dark:text-[#A992FF]">
                      Payout Wallet
                    </span>
                    <span className="rounded-full bg-[#C6F432] border border-[#0D0A22] px-2 py-0.5 text-[10px] font-bold text-[#0D0A22]">
                      Auto-credited
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.1em] text-[#6B6488] dark:text-[#A69D8F]">
                    Supplier Balance
                  </p>
                  <p className="text-[36px] font-black text-[#0D0A22] dark:text-[#F4EFE6] tabular-nums leading-tight">
                    $142.50
                  </p>
                  <div className="mt-4 space-y-2 text-[12px]">
                    <div className="flex items-center justify-between rounded-xl bg-[#F6F5FB] dark:bg-[#181512] px-3 py-2 text-[#0D0A22] dark:text-[#F4EFE6]">
                      <span className="font-semibold">#1048 Icepiercer</span>
                      <span className="font-extrabold text-[#16A34A] dark:text-[#4ADE80] tabular-nums">
                        +$9.50
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#F6F5FB] dark:bg-[#181512] px-3 py-2 text-[#0D0A22] dark:text-[#F4EFE6]">
                      <span className="font-semibold">#1047 Harvester</span>
                      <span className="font-extrabold text-[#16A34A] dark:text-[#4ADE80] tabular-nums">
                        +$11.00
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#F6F5FB] dark:bg-[#181512] px-3 py-2 text-[#0D0A22] dark:text-[#F4EFE6]">
                      <span className="font-semibold">#1046 Sakura Set</span>
                      <span className="font-extrabold text-[#16A34A] dark:text-[#4ADE80] tabular-nums">
                        +$7.25
                      </span>
                    </div>
                  </div>
                </div>

                {/* CENTER SCREEN: Discord #offers Claim Card */}
                <div
                  className="absolute left-1/2 -ml-[162px] top-[6px] w-[324px] h-[372px] rounded-[26px] border-[3.5px] border-[#0D0A22] dark:border-[#4A4239] bg-[#1E1F29] text-white p-5 shadow-[10px_10px_0_#FFD21F] z-10"
                  style={{
                    opacity: s4Center,
                    transform: `translateY(${(1 - s4Center) * 70}px) scale(${0.92 + 0.08 * s4Center})`,
                  }}
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-mono text-[13px] font-bold text-[#C6F432]">
                      # offers
                    </span>
                    <span className="rounded-full bg-[#3F22B8] px-2.5 py-0.5 text-[10.5px] font-bold">
                      StockRelay Bot
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl bg-[#272936] border-l-4 border-[#FFD21F] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#FFD21F]">
                      New Claim Offer · #1048
                    </p>
                    <p className="mt-1 text-[18px] font-extrabold text-white">
                      Icepiercer (MM2)
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                      <div className="rounded-lg bg-black/25 p-2">
                        <p className="text-[10px] text-white/60">Payout</p>
                        <p className="font-extrabold text-[#C6F432] tabular-nums">$9.50</p>
                      </div>
                      <div className="rounded-lg bg-black/25 p-2">
                        <p className="text-[10px] text-white/60">2-Digit Lock</p>
                        <p className="font-extrabold text-[#18C8E6] font-mono">Code 47</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-[#C6F432] border-2 border-[#0D0A22] py-2.5 text-center text-[13.5px] font-black text-[#0D0A22]">
                    Claim Order ($9.50)
                  </div>
                  <p className="mt-2.5 text-center text-[11px] text-white/60">
                    First supplier locked · Zero double deliveries
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 5: ZOOM CALLOUT — BUYER CLAIM MODAL (NO DISCORD NEEDED)
             ================================================================ */}
          {s5 > 0 && (
            <div
              style={{ opacity: s5 }}
              className="absolute inset-0 flex items-center bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(60% 70% at 80% 45%, rgba(255, 210, 31, 0.22), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0 dark:opacity-60"
              />

              {/* Left zoomed dark buyer claim widget */}
              <div
                className="relative z-10 ml-[58px] w-[442px] rounded-[26px] border-[3.5px] border-[#0D0A22] dark:border-[#3E3730] bg-[#0A0B0A] text-[#EDEFED] p-7 shadow-[10px_10px_0_#3F22B8]"
                style={{
                  transform: `translateX(${(1 - s5Card) * -56}px)`,
                }}
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#222622]">
                  <div className="flex items-center gap-2.5">
                    <ProjectLogo slug="stockrelay" size={26} />
                    <span className="text-[14px] font-bold">Storefront Claim Modal</span>
                  </div>
                  <span className="rounded-full bg-[#18221A] border border-[#2F4737] px-2.5 py-0.5 text-[11px] font-semibold text-[#9EC0AA]">
                    ● Instant
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label className="block text-[11.5px] text-[#9AA39A] mb-1.5">
                      Shopify confirmation code
                    </label>
                    <div className="h-[44px] rounded-xl border border-[#354C3C] bg-[#141614] px-3.5 flex items-center font-mono text-[15px] text-[#EDEFED]">
                      {typedCode}
                      {s5Local < 1750 && (
                        <span className="inline-block w-[2px] h-[18px] bg-[#C6F432] ml-0.5" />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11.5px] text-[#9AA39A] mb-1.5">
                      Roblox username
                    </label>
                    <div className="h-[44px] rounded-xl border border-[#2A2F2A] bg-[#141614] px-3.5 flex items-center text-[15px] text-[#EDEFED]">
                      {typedUser}
                      {s5Local >= 1750 && !claimBtnReady && (
                        <span className="inline-block w-[2px] h-[18px] bg-[#C6F432] ml-0.5" />
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className="mt-6 rounded-full py-3 text-center text-[14px] font-extrabold transition-colors"
                  style={{
                    backgroundColor: claimBtnReady ? "#C6F432" : "#EDEFED",
                    color: "#0A0B0A",
                    transform: claimBtnReady ? "scale(1.02)" : "scale(1)",
                  }}
                >
                  {claimBtnReady ? "Verified — Matching Supplier ✓" : "Claim order now →"}
                </div>
              </div>

              {/* Right bold feature callout */}
              <div
                className="relative z-10 ml-[58px] pr-[56px] flex-1"
                style={{
                  opacity: s5Copy,
                  transform: `translateX(${(1 - s5Copy) * 32}px)`,
                }}
              >
                <span className="inline-block rounded-full bg-[#FFD21F] border-2 border-[#0D0A22] px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#0D0A22] shadow-[3px_3px_0_#0D0A22]">
                  Zero Friction
                </span>
                <p className="mt-4 text-[48px] font-black tracking-[-0.04em] leading-[1.02] text-[#0D0A22] dark:text-[#F4EFE6]">
                  Verify in{" "}
                  <span className="text-[#3F22B8] dark:text-[#A992FF] whitespace-nowrap">
                    10 sec
                  </span>
                </p>
                <p className="mt-4 text-[18px] leading-relaxed text-[#4C4566] dark:text-[#BEB6A8]">
                  Customers never leave your website or install Discord. Two fields and their order broadcasts to your verified supplier pool.
                </p>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 6: 2-WAY LIVE CHAT + ANIMATED CHECKMARKS (GOT IT? ✓ ✓ ✓)
             ================================================================ */}
          {s6 > 0 && (
            <div
              style={{ opacity: s6 }}
              className="absolute inset-0 flex items-center bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(60% 70% at 22% 55%, rgba(198, 244, 50, 0.16), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0 dark:opacity-70"
              />

              {/* Left live bridged chat card */}
              <div
                className="relative z-10 ml-[56px] w-[458px] rounded-[26px] border-[3.5px] border-[#0D0A22] dark:border-[#3E3730] bg-[#0A0B0A] text-[#EDEFED] p-6 shadow-[10px_10px_0_#0D0A22] dark:shadow-[10px_10px_0_#0A0807]"
                style={{
                  transform: `translateY(${(1 - s6Card) * 36}px)`,
                }}
              >
                <div className="flex items-center justify-between pb-3.5 border-b border-[#222622]">
                  <div>
                    <p className="text-[14px] font-bold text-[#EDEFED]">
                      Live Delivery Chat · #1048
                    </p>
                    <p className="text-[11px] text-[#7A9A86]">
                      Bridged directly to Discord #ticket-1048
                    </p>
                  </div>
                  <span className="rounded-full bg-[#1A241D] border border-[#354C3C] px-2.5 py-0.5 font-mono text-[10.5px] text-[#9EC0AA]">
                    Code 47 ✓
                  </span>
                </div>

                {/* Chat messages: Supplier LEFT, Buyer RIGHT */}
                <div className="mt-4 space-y-3 min-h-[214px]">
                  <div
                    className="flex justify-start"
                    style={{
                      opacity: s6Msg1,
                      transform: `translateY(${(1 - s6Msg1) * 14}px)`,
                    }}
                  >
                    <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-[#181B18] border border-[#2B302B] px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#9EC0AA] mb-0.5">
                        Supplier (Discord)
                      </p>
                      <p className="text-[13px] text-[#EDEFED]">
                        Claimed your Icepiercer! Join my private server link to trade.
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex justify-end"
                    style={{
                      opacity: s6Msg2,
                      transform: `translateY(${(1 - s6Msg2) * 14}px)`,
                    }}
                  >
                    <div className="max-w-[78%] rounded-2xl rounded-tr-sm bg-[#233228] border border-[#3D5946] px-3.5 py-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#C6F432] mb-0.5 text-right">
                        Buyer (Storefront)
                      </p>
                      <p className="text-[13px] text-[#EDEFED]">
                        Joined and received it — super fast!
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex justify-center pt-1"
                    style={{
                      opacity: s6Msg3,
                      transform: `scale(${0.9 + 0.1 * s6Msg3})`,
                    }}
                  >
                    <span className="rounded-full bg-[#C6F432] px-3.5 py-1 text-[12px] font-extrabold text-[#0D0A22]">
                      Order Completed · $9.50 Credited to Supplier Wallet ✓
                    </span>
                  </div>
                </div>
              </div>

              {/* Right "Delivered? ✓ ✓ ✓" callout */}
              <div className="relative z-10 ml-[54px] pr-[54px] flex-1">
                <p className="text-[56px] font-black tracking-[-0.04em] leading-none text-[#0D0A22] dark:text-[#F4EFE6]">
                  Delivered<span className="text-[#3F22B8] dark:text-[#FFD21F]">?</span>
                </p>

                <div className="mt-6 flex items-center gap-3.5">
                  {[s6Chk1, s6Chk2, s6Chk3].map((p, idx) => (
                    <div
                      key={idx}
                      className="w-[56px] h-[56px] rounded-full border-[3px] border-[#0D0A22] bg-[#C6F432] text-[#0D0A22] flex items-center justify-center shadow-[4px_4px_0_#0D0A22] dark:shadow-[4px_4px_0_#0A0807]"
                      style={{
                        opacity: p,
                        transform: `scale(${0.4 + 0.6 * p})`,
                      }}
                    >
                      <Check size={28} strokeWidth={3.2} />
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2.5 text-[16px] font-bold text-[#0D0A22] dark:text-[#F4EFE6]">
                  <p style={{ opacity: s6Chk1 }}>1. Atomic 2-digit supplier lock</p>
                  <p style={{ opacity: s6Chk2 }}>2. Real-time 2-way delivery chat</p>
                  <p style={{ opacity: s6Chk3 }}>3. Auto-reassign if a supplier ghosts</p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 7: RADIAL SHOWCASE BURST — 50 FREE ORDERS
             ================================================================ */}
          {s7 > 0 && (
            <div
              style={{
                opacity: s7,
                background:
                  "radial-gradient(50% 60% at 50% 50%, rgba(63, 34, 184, 0.65), transparent 72%), #141029",
              }}
              className="absolute inset-0 flex items-center justify-center text-white overflow-hidden"
            >
              {/* Orbiting ring of 14 game & platform badges */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{
                  transform: `rotate(${s7Spin}deg) scale(${0.72 + 0.28 * s7Ring})`,
                  opacity: s7Ring,
                }}
              >
                {RING_BADGES.map((b, i) => {
                  const angle = (i / RING_BADGES.length) * Math.PI * 2;
                  const rx = 368;
                  const ry = 182;
                  const x = Math.cos(angle) * rx;
                  const y = Math.sin(angle) * ry - 18;
                  return (
                    <div
                      key={b.label}
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        transform: `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) rotate(${-s7Spin}deg)`,
                        backgroundColor: b.bg,
                        color: b.fg,
                      }}
                      className="rounded-xl border-[2.5px] border-[#0D0A22] px-3.5 py-2 text-[13px] font-extrabold shadow-[4px_4px_0_#0D0A22] whitespace-nowrap"
                    >
                      {b.label}
                    </div>
                  );
                })}
              </div>

              {/* Giant center counter */}
              <div
                className="relative z-10 text-center -mt-4"
                style={{
                  transform: `scale(${0.76 + 0.24 * s7Center})`,
                }}
              >
                <p className="text-[118px] font-black leading-[0.88] tracking-[-0.05em] text-[#FFD21F] tabular-nums drop-shadow-[0_6px_0_#0D0A22]">
                  50
                </p>
                <p className="mt-2 text-[32px] font-extrabold tracking-[-0.025em] text-white">
                  free fulfilled orders
                </p>
                <p className="mt-2 text-[15px] font-semibold text-[#C6F432]">
                  Then $19.99 / 100 orders · or $68.67 one-time unlimited
                </p>
              </div>
            </div>
          )}

          {/* ================================================================
              SCENE 8: CLOSING LOCKUP — STOCKRELAY · AUTOMATED
             ================================================================ */}
          {s8 > 0 && (
            <div
              style={{ opacity: s8 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center bg-[#F6F5FB] dark:bg-[#181512]"
            >
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(58% 68% at 50% 45%, rgba(109, 74, 255, 0.22), transparent 72%), radial-gradient(45% 50% at 82% 85%, rgba(255, 210, 31, 0.22), transparent 72%)",
                }}
                className="pointer-events-none absolute inset-0 dark:opacity-75"
              />

              <div
                className="relative z-10 rounded-[24px] border-[3.5px] border-[#0D0A22] dark:border-[#3E3730] shadow-[8px_8px_0_#0D0A22] dark:shadow-[8px_8px_0_#FFD21F] overflow-hidden"
                style={{
                  transform: `scale(${0.7 + 0.3 * s8Logo})`,
                }}
              >
                <ProjectLogo slug="stockrelay" size={88} />
              </div>

              <p
                className="relative z-10 mt-5 text-[64px] font-black tracking-[-0.045em] leading-none text-[#0D0A22] dark:text-[#F4EFE6]"
                style={{
                  opacity: s8Tag,
                  transform: `translateY(${(1 - s8Tag) * 16}px)`,
                }}
              >
                StockRelay
              </p>

              <p className="relative z-10 mt-3 text-[24px] font-bold tracking-[-0.015em] text-[#3F22B8] dark:text-[#C6F432] min-h-[34px]">
                {typedOutro}
              </p>

              <div
                className="relative z-10 mt-5 rounded-full bg-[#141029] dark:bg-[#221E1A] border-2 border-[#0D0A22] dark:border-[#FFD21F] px-5 py-2 font-mono text-[14px] font-bold text-[#FFD21F] shadow-[4px_4px_0_#FFD21F] dark:shadow-[4px_4px_0_#0A0807]"
                style={{
                  opacity: s8Tag,
                }}
              >
                stockrelay.cc
              </div>
            </div>
          )}
        </div>

        {/* Left / Right chapter arrows (hidden during 1080p MP4 export) */}
        {!exportMode && (
          <>
            <button
              type="button"
              onClick={() => jumpChapter(-1)}
              aria-label="Previous scene"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0D0A22]/60 text-white backdrop-blur-sm hover:bg-[#0D0A22]/90 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => jumpChapter(1)}
              aria-label="Next scene"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0D0A22]/60 text-white backdrop-blur-sm hover:bg-[#0D0A22]/90 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      {/* Dedicated unobstructed caption strip directly beneath the slide frame */}
      {!exportMode && showCaptions && (
        <div
          aria-live="polite"
          className="flex items-start sm:items-center gap-2.5 border-t border-gray-200 bg-bg dark:bg-[#141210] px-3.5 py-2.5 sm:px-4 min-h-[60px] sm:min-h-[46px]"
        >
          <span className="mt-0.5 sm:mt-0 shrink-0 rounded-md border border-gray-200 bg-gray-50 dark:bg-[#1E1B17] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
            {currentChapter.label}
          </span>
          <p className="text-[12.5px] sm:text-[13px] leading-snug text-ink">
            {currentChapter.caption}
          </p>
        </div>
      )}

      {/* Harmonized bottom cinema control bar (hidden during MP4 export) */}
      {!exportMode && (
        <div className="border-t border-gray-200 bg-gray-50 dark:bg-[#181512] px-3.5 py-3 sm:px-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause motion reel" : "Play motion reel"}
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-bg hover:opacity-85"
              >
                {playing ? <Pause size={11} /> : <Play size={11} />}
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setT(0);
                  setPlaying(true);
                }}
                aria-label="Replay from start"
                className="grid h-7 w-7 place-items-center rounded-lg border border-gray-200 bg-bg dark:bg-[#1E1B17] text-gray-500 hover:border-gray-400 hover:text-ink"
              >
                <RotateCcw size={12} />
              </button>
              {!showCaptions && (
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink">
                  {currentChapter.label}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                aria-pressed={showCaptions}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider transition-colors ${
                  showCaptions
                    ? "border-ink bg-ink text-bg"
                    : "border-gray-200 bg-bg dark:bg-[#1E1B17] text-gray-500 hover:text-ink"
                }`}
              >
                <Subtitles size={10} />
                CC
              </button>
              <span className="font-mono text-[10.5px] text-gray-500 tabular">
                {formatClock(t)} / {formatClock(TOTAL_MS)}
              </span>
            </div>
          </div>

          {/* Clickable timeline scrubber with chapter markers */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Motion reel timeline"
            aria-valuemin={0}
            aria-valuemax={TOTAL_MS}
            aria-valuenow={Math.round(t)}
            onClick={handleScrub}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") jumpChapter(1);
              if (e.key === "ArrowLeft") jumpChapter(-1);
              if (e.key === " ") {
                e.preventDefault();
                setPlaying((p) => !p);
              }
            }}
            className="relative h-2 w-full cursor-pointer rounded-full bg-gray-200 overflow-hidden"
          >
            <div
              className="h-full bg-accent rounded-full"
              style={{ width: `${(t / TOTAL_MS) * 100}%` }}
            />
            {CHAPTERS.slice(1).map((c) => (
              <span
                key={c.id}
                aria-hidden="true"
                style={{ left: `${(c.start / TOTAL_MS) * 100}%` }}
                className="absolute top-0 bottom-0 w-px bg-bg/70"
              />
            ))}
          </div>

          {/* Interactive 8-scene progress pills */}
          <div
            role="group"
            aria-label="Reel scenes"
            className="grid grid-cols-8 gap-1 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5"
          >
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === currentChapterIdx;
              const num = chapter.label.slice(0, 2);
              const title = chapter.label.slice(3);
              return (
                <button
                  key={chapter.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Jump to scene ${chapter.label}`}
                  onClick={() => setT(chapter.start + 120)}
                  className={`rounded-md border px-1 py-1 sm:px-2 sm:py-0.5 text-center font-mono text-[9.5px] uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-ink bg-ink text-bg"
                      : "border-gray-200 bg-bg dark:bg-[#1E1B17] text-gray-500 hover:border-gray-400 hover:text-ink"
                  }`}
                >
                  <span>{num}</span>
                  <span className="hidden sm:inline"> {title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
