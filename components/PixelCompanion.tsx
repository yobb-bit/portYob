"use client";

import { useEffect, useRef, useState } from "react";
import { playPress, playTick } from "@/lib/sound";

const SAUL_QUIPS = [
  "Better call Kent.",
  "Need ops + web? Sorted.",
  "Try SWALTS in the deck!",
  "Press ⌘K to ask anything.",
  "Fast turnaround, no drama.",
  "Always closing deals.",
];

const WALT_QUIPS = [
  "99.1% clean code.",
  "I am the one who climbs.",
  "Hanging in prod.",
  "Check StockRelay →",
  "Press ⌘J to race me.",
  "Zero bugs in this batch.",
];

type WaltPose = "walk" | "climb" | "hang" | "jump";
type SpeakerId = "walt" | "saul";

// Lightweight coordinator so Walt & Saul NEVER display dialogue at the same time
// (whether triggered by auto-chatter or manual click).
const speakerListeners = new Set<(speaker: SpeakerId) => void>();
let lastSpeakAt = 0;

function claimSpeech(speaker: SpeakerId) {
  lastSpeakAt = Date.now();
  speakerListeners.forEach((fn) => fn(speaker));
}

function subscribeSpeech(fn: (speaker: SpeakerId) => void) {
  speakerListeners.add(fn);
  return () => {
    speakerListeners.delete(fn);
  };
}

function SaulSprite({ frame, blink }: { frame: 0 | 1; blink: boolean }) {
  const legOffsetL = frame === 1 ? -1 : 0;
  const legOffsetR = frame === 1 ? 0 : -1;
  return (
    <svg
      width="44"
      height="58"
      viewBox="0 0 16 21"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
    >
      {/* Swept Comb-Over Hair */}
      <rect x="4" y="2" width="8" height="1" fill="#6E4427" />
      <rect x="3" y="3" width="10" height="2" fill="#7D4E2D" />
      <rect x="5" y="3" width="5" height="1" fill="#9A643D" />
      <rect x="3" y="5" width="1" height="2" fill="#6E4427" />
      <rect x="12" y="5" width="1" height="2" fill="#6E4427" />

      {/* Face */}
      <rect x="4" y="5" width="8" height="6" fill="#F3C8A0" />

      {/* Eyes / Blink */}
      {blink ? (
        <>
          <rect x="5" y="7" width="2" height="1" fill="#231D1A" />
          <rect x="9" y="7" width="2" height="1" fill="#231D1A" />
        </>
      ) : (
        <>
          <rect x="5" y="7" width="2" height="1" fill="#1A1614" />
          <rect x="9" y="7" width="2" height="1" fill="#1A1614" />
          <rect x="5" y="6" width="2" height="1" fill="#6E4427" />
          <rect x="9" y="6" width="2" height="1" fill="#6E4427" />
        </>
      )}

      {/* Confident Smirk */}
      <rect x="6" y="9" width="4" height="1" fill="#FFFFFF" />
      <rect x="10" y="9" width="1" height="1" fill="#C98A68" />

      {/* Burnt-Terracotta Suit + Yellow Tie */}
      <rect x="3" y="11" width="10" height="6" fill="#C85227" />
      <rect x="6" y="11" width="4" height="2" fill="#FFFFFF" />
      <rect x="7" y="11" width="2" height="5" fill="#FFD21F" />
      <rect x="5" y="12" width="1" height="4" fill="#9E3C19" />
      <rect x="10" y="12" width="1" height="4" fill="#9E3C19" />

      {/* Swinging Hands + Briefcase */}
      <rect x="2" y={13 + (frame === 1 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={13 + (frame === 0 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={15 + (frame === 0 ? 1 : 0)} width="3" height="3" fill="#4A2E1B" />
      <rect x="14" y={15 + (frame === 0 ? 1 : 0)} width="1" height="1" fill="#FFD21F" />

      {/* Trousers & Shoes */}
      <rect x="4" y="17" width="8" height="1" fill="#9E3C19" />
      <rect x="4" y={18 + legOffsetL} width="3" height="2" fill="#B5461E" />
      <rect x="9" y={18 + legOffsetR} width="3" height="2" fill="#B5461E" />
      <rect x="3" y={20 + legOffsetL} width="4" height="1" fill="#1A1614" />
      <rect x="9" y={20 + legOffsetR} width="4" height="1" fill="#1A1614" />
    </svg>
  );
}

function BlueZiplockBag({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* Clear top lip + white zip-seal strip */}
      <rect x={x} y={y} width="4" height="1" fill="#E0F2FE" />
      <rect x={x + 1} y={y} width="2" height="1" fill="#FFFFFF" />
      {/* Baggie pouch outline */}
      <rect x={x} y={y + 1} width="4" height="4" fill="#0284C7" />
      {/* Bright blue crystal cluster inside */}
      <rect x={x} y={y + 2} width="4" height="3" fill="#38BDF8" />
      <rect x={x + 1} y={y + 2} width="2" height="2" fill="#7DD3FC" />
      <rect x={x + 2} y={y + 1} width="1" height="1" fill="#BAE6FD" />
      <rect x={x + 1} y={y + 3} width="1" height="1" fill="#E0F2FE" />
    </g>
  );
}

function WaltActionSprite({
  pose,
  frame,
  blink,
}: {
  pose: WaltPose;
  frame: 0 | 1;
  blink: boolean;
}) {
  if (pose === "hang") {
    const sway = frame === 1 ? 1 : -1;
    return (
      <svg
        width="40"
        height="48"
        viewBox="0 0 18 21"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.4)]"
      >
        {/* Hands gripping the bar at y=0 */}
        <rect x="4" y="0" width="2" height="2" fill="#F0C49B" />
        <rect x="12" y="0" width="2" height="2" fill="#F0C49B" />
        {/* Raised sleeves */}
        <rect x="4" y="2" width="2" height="9" fill="#1F4D36" />
        <rect x="12" y="2" width="2" height="9" fill="#1F4D36" />

        {/* Porkpie hat slightly lowered while hanging */}
        <rect x="6" y="2" width="6" height="1" fill="#171514" />
        <rect x="5" y="3" width="8" height="2" fill="#23201E" />
        <rect x="4" y="5" width="10" height="1" fill="#171514" />

        {/* Face */}
        <rect x="6" y="6" width="6" height="5" fill="#F0C49B" />
        <rect x="6" y="7" width="2" height="2" fill="#161412" />
        <rect x="10" y="7" width="2" height="2" fill="#161412" />
        <rect x="8" y="7" width="2" height="1" fill="#3A3532" />
        <rect x="7" y="10" width="4" height="1" fill="#5C3B24" />

        {/* Torso */}
        <rect x="5" y="11" width="8" height="5" fill="#1F4D36" />
        <rect x="8" y="11" width="2" height="4" fill="#F2C94C" />

        {/* Blue ziplock bag clipped at hip while hanging */}
        <BlueZiplockBag x={13 + (frame === 1 ? 1 : 0)} y={13} />

        {/* Dangling swaying legs */}
        <rect x={5 + sway} y="16" width="3" height="3" fill="#3C3632" />
        <rect x={10 + sway} y="16" width="3" height="3" fill="#3C3632" />
        <rect x={5 + sway} y="19" width="3" height="1" fill="#161412" />
        <rect x={10 + sway} y="19" width="3" height="1" fill="#161412" />
      </svg>
    );
  }

  if (pose === "climb") {
    const reachTop = frame === 0;
    return (
      <svg
        width="40"
        height="48"
        viewBox="0 0 18 21"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.4)]"
      >
        {/* Hat */}
        <rect x="6" y="1" width="8" height="1" fill="#171514" />
        <rect x="5" y="2" width="10" height="2" fill="#23201E" />
        <rect x="4" y="4" width="12" height="1" fill="#171514" />

        {/* Head looking toward the wall */}
        <rect x="6" y="5" width="8" height="6" fill="#F0C49B" />
        <rect x="10" y="6" width="3" height="2" fill="#161412" />
        <rect x="9" y="9" width="4" height="1" fill="#5C3B24" />
        <rect x="10" y="10" width="3" height="1" fill="#5C3B24" />

        {/* Climbing Arms gripping right wall (x=18 edge) */}
        <rect x="14" y={reachTop ? 6 : 10} width="3" height="2" fill="#1F4D36" />
        <rect x="16" y={reachTop ? 6 : 10} width="2" height="2" fill="#F0C49B" />
        <rect x="14" y={reachTop ? 13 : 9} width="3" height="2" fill="#143524" />
        <rect x="16" y={reachTop ? 13 : 9} width="2" height="2" fill="#E3B186" />

        {/* Back hand carrying the blue ziplock bag while climbing */}
        <rect x="4" y={reachTop ? 12 : 13} width="2" height="2" fill="#F0C49B" />
        <BlueZiplockBag x={1} y={reachTop ? 13 : 14} />

        {/* Jacket */}
        <rect x="6" y="11" width="8" height="6" fill="#1F4D36" />
        <rect x="11" y="11" width="2" height="4" fill="#F2C94C" />

        {/* Stepping Legs */}
        <rect x="7" y={reachTop ? 17 : 15} width="3" height="3" fill="#3C3632" />
        <rect x="11" y={reachTop ? 15 : 17} width="3" height="3" fill="#2A2623" />
        <rect x="7" y={reachTop ? 20 : 18} width="4" height="1" fill="#161412" />
        <rect x="11" y={reachTop ? 18 : 20} width="4" height="1" fill="#161412" />
      </svg>
    );
  }

  if (pose === "jump") {
    return (
      <svg
        width="40"
        height="48"
        viewBox="0 0 18 21"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)]"
      >
        {/* Hat lifted slightly mid-jump */}
        <rect x="4" y="0" width="8" height="1" fill="#171514" />
        <rect x="3" y="1" width="10" height="2" fill="#23201E" />
        <rect x="1" y="3" width="14" height="1" fill="#171514" />

        {/* Head */}
        <rect x="4" y="5" width="8" height="6" fill="#F0C49B" />
        <rect x="4" y="6" width="3" height="2" fill="#161412" />
        <rect x="9" y="6" width="3" height="2" fill="#161412" />
        <rect x="7" y="6" width="2" height="1" fill="#3A3532" />
        <rect x="6" y="9" width="4" height="1" fill="#5C3B24" />
        <rect x="6" y="10" width="4" height="1" fill="#5C3B24" />

        {/* Arms thrown out + blue ziplock bag in front hand */}
        <rect x="1" y="11" width="2" height="2" fill="#1F4D36" />
        <rect x="0" y="10" width="2" height="2" fill="#F0C49B" />
        <rect x="13" y="11" width="2" height="2" fill="#1F4D36" />
        <rect x="14" y="10" width="2" height="2" fill="#F0C49B" />
        <BlueZiplockBag x={14} y={12} />

        {/* Jacket */}
        <rect x="3" y="11" width="10" height="5" fill="#1F4D36" />
        <rect x="7" y="11" width="2" height="4" fill="#F2C94C" />

        {/* Tucked jumping knees */}
        <rect x="3" y="16" width="3" height="2" fill="#3C3632" />
        <rect x="10" y="16" width="3" height="2" fill="#3C3632" />
        <rect x="2" y="18" width="4" height="1" fill="#161412" />
        <rect x="10" y="18" width="4" height="1" fill="#161412" />
      </svg>
    );
  }

  // Default: Walk pose holding the blue ziplock bag in his front hand
  const legOffsetL = frame === 1 ? -1 : 0;
  const legOffsetR = frame === 1 ? 0 : -1;
  const bagBob = frame === 0 ? 1 : 0;
  return (
    <svg
      width="40"
      height="48"
      viewBox="0 0 18 21"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
    >
      <rect x="4" y="1" width="8" height="1" fill="#171514" />
      <rect x="3" y="2" width="10" height="2" fill="#23201E" />
      <rect x="4" y="3" width="8" height="1" fill="#3D3835" />
      <rect x="1" y="4" width="14" height="1" fill="#171514" />

      <rect x="4" y="5" width="8" height="6" fill="#F0C49B" />
      <rect x="3" y="6" width="1" height="2" fill="#E3B186" />
      <rect x="12" y="6" width="1" height="2" fill="#E3B186" />

      {blink ? (
        <>
          <rect x="5" y="7" width="2" height="1" fill="#1A1715" />
          <rect x="9" y="7" width="2" height="1" fill="#1A1715" />
        </>
      ) : (
        <>
          <rect x="4" y="6" width="3" height="2" fill="#161412" />
          <rect x="9" y="6" width="3" height="2" fill="#161412" />
          <rect x="7" y="6" width="2" height="1" fill="#3A3532" />
          <rect x="5" y="6" width="1" height="1" fill="#5A5550" />
          <rect x="10" y="6" width="1" height="1" fill="#5A5550" />
        </>
      )}

      <rect x="6" y="9" width="4" height="1" fill="#5C3B24" />
      <rect x="5" y="10" width="1" height="1" fill="#5C3B24" />
      <rect x="10" y="10" width="1" height="1" fill="#5C3B24" />
      <rect x="6" y="11" width="4" height="1" fill="#5C3B24" />

      <rect x="3" y="12" width="10" height="5" fill="#1F4D36" />
      <rect x="7" y="12" width="2" height="4" fill="#F2C94C" />
      <rect x="6" y="12" width="1" height="4" fill="#143524" />
      <rect x="9" y="12" width="1" height="4" fill="#143524" />
      <rect x="2" y={14 + (frame === 1 ? 1 : 0)} width="1" height="2" fill="#F0C49B" />
      <rect x="13" y={13 + bagBob} width="2" height="2" fill="#F0C49B" />
      <BlueZiplockBag x={14} y={14 + bagBob} />

      <rect x="4" y="17" width="8" height="1" fill="#2A2623" />
      <rect x="4" y={18 + legOffsetL} width="3" height="2" fill="#3C3632" />
      <rect x="9" y={18 + legOffsetR} width="3" height="2" fill="#3C3632" />
      <rect x="3" y={20 + legOffsetL} width="4" height="1" fill="#161412" />
      <rect x="9" y={20 + legOffsetR} width="4" height="1" fill="#161412" />
    </svg>
  );
}

/**
 * 1) SAUL GOODMAN — Always walking continuously along the bottom-right edge.
 * Never stops randomly; patrols smoothly back & forth and reacts on click.
 */
export default function PixelCompanion() {
  const [offsetX, setOffsetX] = useState(0);
  const [facingLeft, setFacingLeft] = useState(true);
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [blink, setBlink] = useState(false);
  const [hop, setHop] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const posRef = useRef(0);
  const dirRef = useRef(-1); // -1 walking left, +1 walking right
  const quipIdxRef = useRef(0);
  const quipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let blinkTimeout = 0;
    const interval = window.setInterval(() => {
      setBlink(true);
      blinkTimeout = window.setTimeout(() => setBlink(false), 130);
    }, 3400);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimeout);
    };
  }, [reducedMotion, dismissed]);

  // Continuous 60fps chill stroll along bottom-right edge (relaxed pace, never freezes)
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let raf = 0;
    let last: number | null = null;
    const minX = -240;
    const maxX = 0;
    const speedPxPerSec = 17;

    const tick = (now: number) => {
      if (last !== null) {
        const dt = Math.min(0.05, (now - last) / 1000);
        posRef.current += dirRef.current * speedPxPerSec * dt;
        if (posRef.current <= minX) {
          posRef.current = minX;
          dirRef.current = 1;
          setFacingLeft(false);
        } else if (posRef.current >= maxX) {
          posRef.current = maxX;
          dirRef.current = -1;
          setFacingLeft(true);
        }
        setOffsetX(Math.round(posRef.current));
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const frameTimer = window.setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0));
    }, 360);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(frameTimer);
    };
  }, [reducedMotion, dismissed]);

  const showNextQuip = (fromClick: boolean) => {
    if (fromClick) {
      playTick();
      setHop(true);
      window.setTimeout(() => setHop(false), 260);
    }
    claimSpeech("saul");
    const idx = quipIdxRef.current % SAUL_QUIPS.length;
    quipIdxRef.current = idx + 1;
    setQuip(SAUL_QUIPS[idx]);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setQuip(null), 3200);
  };

  // Clear Saul's bubble immediately whenever Walt starts speaking
  useEffect(() => {
    return subscribeSpeech((speaker) => {
      if (speaker !== "saul") {
        if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
        setQuip(null);
      }
    });
  }, []);

  // Auto-dialogue staggered 5s behind Walt (speaks at ~7s, 17s, 27s... never overlapping)
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let intervalId: number | null = null;
    const triggerAuto = () => {
      // Skip this beat if someone just spoke manually within the last 3.8s
      if (Date.now() - lastSpeakAt < 3800) return;
      showNextQuip(false);
    };
    const startTimer = window.setTimeout(() => {
      triggerAuto();
      intervalId = window.setInterval(triggerAuto, 10000);
    }, 7000);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
      if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    };
  }, [reducedMotion, dismissed]);

  if (dismissed) return null;

  const handleClick = () => {
    showNextQuip(true);
  };

  return (
    <div
      aria-label="Pixel Saul companion"
      className="pointer-events-none fixed bottom-2 right-5 z-40 hidden sm:block select-none"
    >
      <div
        style={{
          transform: `translate3d(${reducedMotion ? 0 : offsetX}px, 0, 0)`,
        }}
        className="relative flex flex-col items-end will-change-transform"
      >
        {quip && (
          <div className="pointer-events-auto mb-1.5 flex items-center gap-2 rounded-xl border border-gray-200 bg-bg/95 backdrop-blur-sm px-3 py-1.5 shadow-card reveal-item">
            <span className="font-mono text-[10.5px] leading-snug text-ink whitespace-nowrap">
              {quip}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playTick();
                setDismissed(true);
              }}
              title="Hide Saul"
              aria-label="Hide Saul"
              className="font-mono text-[10px] text-gray-400 hover:text-ink leading-none px-0.5"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleClick}
          title="Pixel Saul — click for a quote"
          aria-label="Pixel Saul companion. Click for a quote."
          className="pointer-events-auto relative cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded-lg p-0.5"
        >
          <div
            style={{
              transform: `scaleX(${facingLeft ? -1 : 1}) translateY(${
                hop ? -10 : walkFrame === 1 ? -2 : 0
              }px)`,
              transition: "transform 120ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <SaulSprite frame={reducedMotion ? 0 : walkFrame} blink={blink} />
          </div>
          <span
            aria-hidden="true"
            className="mx-auto -mt-0.5 block h-1 w-7 rounded-full bg-ink/20 dark:bg-black/55 blur-[1px]"
          />
        </button>
      </div>
    </div>
  );
}

/**
 * 2) WALTER WHITE (HEISENBERG) — Continuously climbs the sticky sidebar right wall,
 * jumps onto the divider & Say Hello CTA, walks across ledges, and hangs from the divider!
 */
export function WaltSidebarAcrobat() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{
    x: number;
    y: number;
    pose: WaltPose;
    facingLeft: boolean;
  }>({ x: 222, y: 260, pose: "climb", facingLeft: false });
  const [frame, setFrame] = useState<0 | 1>(0);
  const [blink, setBlink] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const quipIdxRef = useRef(0);
  const quipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let blinkTimeout = 0;
    const interval = window.setInterval(() => {
      setBlink(true);
      blinkTimeout = window.setTimeout(() => setBlink(false), 130);
    }, 4100);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimeout);
    };
  }, [reducedMotion, dismissed]);

  // Continuous choreographed parkour loop measured against real sidebar DOM landmarks
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    const host = hostRef.current;
    const aside = host?.closest("aside");
    if (!aside) return;

    const SPRITE_H = 48;
    const SPRITE_W = 40;

    const measure = () => {
      const aRect = aside.getBoundingClientRect();
      const dividerEl = aside.querySelector<HTMLElement>('[data-walt-ledge="divider"]');
      const ctaEl = aside.querySelector<HTMLElement>('[data-walt-ledge="cta"]');
      const brandEl = aside.querySelector<HTMLElement>('[data-walt-ledge="brand"]');

      const wallX = Math.max(180, aside.clientWidth - SPRITE_W);
      const dividerY = dividerEl
        ? dividerEl.getBoundingClientRect().top - aRect.top + aside.scrollTop
        : 430;
      const ctaRect = ctaEl?.getBoundingClientRect();
      const ctaY = ctaRect
        ? ctaRect.top - aRect.top + aside.scrollTop
        : Math.max(540, aside.clientHeight - 110);
      const ctaMinX = ctaRect ? ctaRect.left - aRect.left + 8 : 36;
      const ctaMaxX = ctaRect
        ? Math.max(ctaMinX + 12, ctaRect.right - aRect.left - SPRITE_W - 8)
        : 92;
      const ctaX = (ctaMinX + ctaMaxX) / 2;
      const brandY = brandEl
        ? brandEl.getBoundingClientRect().bottom - aRect.top + aside.scrollTop + 4
        : 112;

      return { wallX, dividerY, ctaY, ctaX, ctaMinX, ctaMaxX, brandY };
    };

    // Chill 34-second continuous parkour cycle (unhurried, zero DEA chase!)
    const CYCLE_MS = 34000;
    let raf = 0;
    const startTs = performance.now();

    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
    const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

    const loop = (now: number) => {
      const m = measure();
      const t = (now - startTs) % CYCLE_MS;

      let x = m.wallX;
      let y = m.dividerY - SPRITE_H;
      let pose: WaltPose = "climb";
      let facingLeft = false;

      if (t < 6500) {
        // 1. Chill climb UP the vertical right border wall (divider -> near John Kent header)
        const p = easeInOut(t / 6500);
        x = m.wallX;
        y = lerp(m.dividerY - SPRITE_H, m.brandY - 12, p);
        pose = "climb";
        facingLeft = false;
      } else if (t < 8400) {
        // 2. Smooth arc leap off the top wall across to the left side of the divider ledge
        const p = (t - 6500) / 1900;
        const fromX = m.wallX;
        const fromY = m.brandY - 12;
        const toX = 32;
        const toY = m.dividerY - SPRITE_H + 2;
        x = lerp(fromX, toX, p);
        y = lerp(fromY, toY, p) - 4 * 50 * p * (1 - p);
        pose = "jump";
        facingLeft = true;
      } else if (t < 13600) {
        // 3. Relaxed stroll across the horizontal divider bar holding his blue baggie
        const p = (t - 8400) / 5200;
        x = lerp(32, 150, p);
        y = m.dividerY - SPRITE_H + 2;
        pose = "walk";
        facingLeft = false;
      } else if (t < 19600) {
        // 4. Drop & HANG lazily by his hands on the horizontal divider bar, swinging feet
        const p = (t - 13600) / 6000;
        x = 150 - Math.sin(p * Math.PI) * 34;
        y = m.dividerY;
        pose = "hang";
        facingLeft = false;
      } else if (t < 21500) {
        // 5. Let go & smooth jump down onto the top of the "Say hello" button
        const p = (t - 19600) / 1900;
        const fromX = 150;
        const fromY = m.dividerY;
        const toX = m.ctaX;
        const toY = m.ctaY - SPRITE_H + 3;
        x = lerp(fromX, toX, p);
        y = lerp(fromY, toY, p) - 4 * 34 * p * (1 - p);
        pose = "jump";
        facingLeft = toX < fromX;
      } else if (t < 26500) {
        // 6. Chill pace back and forth on top of the "Say hello" pill
        const p = (t - 21500) / 5000;
        const halfSpan = Math.max(10, (m.ctaMaxX - m.ctaMinX) / 2);
        const wave = Math.sin(p * Math.PI * 2);
        x = m.ctaX + wave * halfSpan;
        y = m.ctaY - SPRITE_H + 3;
        pose = "walk";
        facingLeft = Math.cos(p * Math.PI * 2) < 0;
      } else if (t < 28400) {
        // 7. Smooth leap from "Say hello" button onto the right vertical sidebar rail
        const p = (t - 26500) / 1900;
        const fromX = m.ctaX;
        const fromY = m.ctaY - SPRITE_H + 3;
        const toX = m.wallX;
        const toY = m.ctaY - SPRITE_H - 22;
        x = lerp(fromX, toX, p);
        y = lerp(fromY, toY, p) - 4 * 44 * p * (1 - p);
        pose = "jump";
        facingLeft = false;
      } else {
        // 8. Relaxed climb back UP the right wall from CTA height to the divider
        const p = easeInOut((t - 28400) / 5600);
        x = m.wallX;
        y = lerp(m.ctaY - SPRITE_H - 22, m.dividerY - SPRITE_H, p);
        pose = "climb";
        facingLeft = false;
      }

      setState({ x: Math.round(x), y: Math.round(y), pose, facingLeft });
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    const frameTimer = window.setInterval(() => {
      setFrame((f) => (f === 0 ? 1 : 0));
    }, 320);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(frameTimer);
    };
  }, [reducedMotion, dismissed]);

  const showNextQuip = (fromClick: boolean) => {
    if (fromClick) {
      playPress();
    }
    claimSpeech("walt");
    const idx = quipIdxRef.current % WALT_QUIPS.length;
    quipIdxRef.current = idx + 1;
    setQuip(WALT_QUIPS[idx]);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setQuip(null), 3200);
  };

  // Clear Walt's bubble immediately whenever Saul starts speaking
  useEffect(() => {
    return subscribeSpeech((speaker) => {
      if (speaker !== "walt") {
        if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
        setQuip(null);
      }
    });
  }, []);

  // Auto-dialogue staggered 5s ahead of Saul (speaks at ~2s, 12s, 22s... never overlapping)
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let intervalId: number | null = null;
    const triggerAuto = () => {
      // Skip this beat if someone just spoke manually within the last 3.8s
      if (Date.now() - lastSpeakAt < 3800) return;
      showNextQuip(false);
    };
    const startTimer = window.setTimeout(() => {
      triggerAuto();
      intervalId = window.setInterval(triggerAuto, 10000);
    }, 2000);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
      if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    };
  }, [reducedMotion, dismissed]);

  if (dismissed) return null;

  const handleClick = () => {
    showNextQuip(true);
  };

  return (
    <div
      ref={hostRef}
      aria-label="Pixel Walt sidebar companion"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      <div
        style={{
          transform: `translate3d(${reducedMotion ? 196 : state.x}px, ${
            reducedMotion ? 380 : state.y
          }px, 0)`,
        }}
        className="absolute top-0 left-0 will-change-transform"
      >
        {quip && (
          <div
            className={`pointer-events-auto absolute bottom-full mb-1.5 flex items-center gap-1.5 rounded-xl border border-gray-200 bg-bg/95 backdrop-blur-sm px-2.5 py-1 shadow-card reveal-item ${
              state.x > 140
                ? "right-0"
                : state.x < 48
                  ? "left-0"
                  : "left-1/2 -translate-x-1/2"
            }`}
          >
            <span className="font-mono text-[9.5px] leading-snug text-ink whitespace-nowrap">
              {quip}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playTick();
                setDismissed(true);
              }}
              title="Hide Walt"
              aria-label="Hide Walt"
              className="font-mono text-[10px] text-gray-400 hover:text-ink leading-none"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleClick}
          title="Pixel Walt — climbing your sidebar! Click for a quote"
          aria-label="Pixel Walt climbing sidebar. Click for a quote."
          className="pointer-events-auto relative cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded-md"
        >
          <div
            style={{
              transform: `scaleX(${
                state.pose === "climb" || state.pose === "hang"
                  ? 1
                  : state.facingLeft
                    ? -1
                    : 1
              })`,
            }}
          >
            <WaltActionSprite
              pose={reducedMotion ? "walk" : state.pose}
              frame={reducedMotion ? 0 : frame}
              blink={blink}
            />
          </div>
        </button>
      </div>
    </div>
  );
}
