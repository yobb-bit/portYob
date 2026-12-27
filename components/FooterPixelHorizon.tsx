"use client";

import { useEffect, useRef, useState } from "react";
import { playPress, playTick } from "@/lib/sound";

const WALT_QUIPS = [
  "99.1% clean code.",
  "You scrolled all the way down.",
  "Hanging in prod.",
  "Check SWALTS in the deck.",
  "Zero bugs in this batch.",
];

const SAUL_QUIPS = [
  "Better call Kent.",
  "Need ops + web? Sorted.",
  "Say hello right above us.",
  "Fast turnaround, no drama.",
  "Press ⌘K to ask anything.",
];

type WaltPose = "walk" | "hang" | "jump";
type SpeakerId = "walt" | "saul";

function BlueZiplockBag({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="4" height="1" fill="#E0F2FE" />
      <rect x={x + 1} y={y} width="2" height="1" fill="#FFFFFF" />
      <rect x={x} y={y + 1} width="4" height="4" fill="#0284C7" />
      <rect x={x} y={y + 2} width="4" height="3" fill="#38BDF8" />
      <rect x={x + 1} y={y + 2} width="2" height="2" fill="#7DD3FC" />
      <rect x={x + 2} y={y + 1} width="1" height="1" fill="#BAE6FD" />
      <rect x={x + 1} y={y + 3} width="1" height="1" fill="#E0F2FE" />
    </g>
  );
}

function WaltSprite({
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
        width="38"
        height="46"
        viewBox="0 0 18 21"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.4)]"
      >
        <rect x="4" y="0" width="2" height="2" fill="#F0C49B" />
        <rect x="12" y="0" width="2" height="2" fill="#F0C49B" />
        <rect x="4" y="2" width="2" height="9" fill="#1F4D36" />
        <rect x="12" y="2" width="2" height="9" fill="#1F4D36" />

        <rect x="6" y="2" width="6" height="1" fill="#171514" />
        <rect x="5" y="3" width="8" height="2" fill="#23201E" />
        <rect x="4" y="5" width="10" height="1" fill="#171514" />

        <rect x="6" y="6" width="6" height="5" fill="#F0C49B" />
        <rect x="6" y="7" width="2" height="2" fill="#161412" />
        <rect x="10" y="7" width="2" height="2" fill="#161412" />
        <rect x="8" y="7" width="2" height="1" fill="#3A3532" />
        <rect x="7" y="10" width="4" height="1" fill="#5C3B24" />

        <rect x="5" y="11" width="8" height="5" fill="#1F4D36" />
        <rect x="8" y="11" width="2" height="4" fill="#F2C94C" />
        <BlueZiplockBag x={13 + (frame === 1 ? 1 : 0)} y={13} />

        <rect x={5 + sway} y="16" width="3" height="3" fill="#3C3632" />
        <rect x={10 + sway} y="16" width="3" height="3" fill="#3C3632" />
        <rect x={5 + sway} y="19" width="3" height="1" fill="#161412" />
        <rect x={10 + sway} y="19" width="3" height="1" fill="#161412" />
      </svg>
    );
  }

  if (pose === "jump") {
    return (
      <svg
        width="38"
        height="46"
        viewBox="0 0 18 21"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="block drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)]"
      >
        <rect x="4" y="0" width="8" height="1" fill="#171514" />
        <rect x="3" y="1" width="10" height="2" fill="#23201E" />
        <rect x="1" y="3" width="14" height="1" fill="#171514" />

        <rect x="4" y="5" width="8" height="6" fill="#F0C49B" />
        <rect x="4" y="6" width="3" height="2" fill="#161412" />
        <rect x="9" y="6" width="3" height="2" fill="#161412" />
        <rect x="7" y="6" width="2" height="1" fill="#3A3532" />
        <rect x="6" y="9" width="4" height="1" fill="#5C3B24" />
        <rect x="6" y="10" width="4" height="1" fill="#5C3B24" />

        <rect x="1" y="11" width="2" height="2" fill="#1F4D36" />
        <rect x="0" y="10" width="2" height="2" fill="#F0C49B" />
        <rect x="13" y="11" width="2" height="2" fill="#1F4D36" />
        <rect x="14" y="10" width="2" height="2" fill="#F0C49B" />
        <BlueZiplockBag x={14} y={12} />

        <rect x="3" y="11" width="10" height="5" fill="#1F4D36" />
        <rect x="7" y="11" width="2" height="4" fill="#F2C94C" />

        <rect x="3" y="16" width="3" height="2" fill="#3C3632" />
        <rect x="10" y="16" width="3" height="2" fill="#3C3632" />
        <rect x="2" y="18" width="4" height="1" fill="#161412" />
        <rect x="10" y="18" width="4" height="1" fill="#161412" />
      </svg>
    );
  }

  const legOffsetL = frame === 1 ? -1 : 0;
  const legOffsetR = frame === 1 ? 0 : -1;
  const bagBob = frame === 0 ? 1 : 0;
  return (
    <svg
      width="38"
      height="46"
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

function SaulSprite({ frame, blink }: { frame: 0 | 1; blink: boolean }) {
  const legOffsetL = frame === 1 ? -1 : 0;
  const legOffsetR = frame === 1 ? 0 : -1;
  return (
    <svg
      width="36"
      height="46"
      viewBox="0 0 16 21"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="block drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
    >
      <rect x="4" y="2" width="8" height="1" fill="#6E4427" />
      <rect x="3" y="3" width="10" height="2" fill="#7D4E2D" />
      <rect x="5" y="3" width="5" height="1" fill="#9A643D" />
      <rect x="3" y="5" width="1" height="2" fill="#6E4427" />
      <rect x="12" y="5" width="1" height="2" fill="#6E4427" />

      <rect x="4" y="5" width="8" height="6" fill="#F3C8A0" />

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

      <rect x="6" y="9" width="4" height="1" fill="#FFFFFF" />
      <rect x="10" y="9" width="1" height="1" fill="#C98A68" />

      <rect x="3" y="11" width="10" height="6" fill="#C85227" />
      <rect x="6" y="11" width="4" height="2" fill="#FFFFFF" />
      <rect x="7" y="11" width="2" height="5" fill="#FFD21F" />
      <rect x="5" y="12" width="1" height="4" fill="#9E3C19" />
      <rect x="10" y="12" width="1" height="4" fill="#9E3C19" />

      <rect x="2" y={13 + (frame === 1 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={13 + (frame === 0 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={15 + (frame === 0 ? 1 : 0)} width="3" height="3" fill="#4A2E1B" />
      <rect x="14" y={15 + (frame === 0 ? 1 : 0)} width="1" height="1" fill="#FFD21F" />

      <rect x="4" y="17" width="8" height="1" fill="#9E3C19" />
      <rect x="4" y={18 + legOffsetL} width="3" height="2" fill="#B5461E" />
      <rect x="9" y={18 + legOffsetR} width="3" height="2" fill="#B5461E" />
      <rect x="3" y={20 + legOffsetL} width="4" height="1" fill="#1A1614" />
      <rect x="9" y={20 + legOffsetR} width="4" height="1" fill="#1A1614" />
    </svg>
  );
}

/**
 * Footer Horizon Easter Egg:
 * Zero distraction while reading the portfolio — only visible on the footer hairline.
 * Walt strolls the left half with his blue ziplock bag and drops to hang off the middle of the bar;
 * Saul strolls the right half with his briefcase. Alternating dialogue never overlaps.
 */
export function FooterPixelHorizon() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [walt, setWalt] = useState<{
    x: number;
    y: number;
    pose: WaltPose;
    facingLeft: boolean;
  }>({ x: 48, y: -44, pose: "walk", facingLeft: false });

  const [saul, setSaul] = useState<{
    x: number;
    facingLeft: boolean;
    hop: boolean;
  }>({ x: 520, facingLeft: true, hop: false });

  const [frame, setFrame] = useState<0 | 1>(0);
  const [blink, setBlink] = useState(false);
  const [activeDialogue, setActiveDialogue] = useState<{
    speaker: SpeakerId;
    text: string;
  } | null>(null);

  const waltQuipIdx = useRef(0);
  const saulQuipIdx = useRef(0);
  const dialogueTimer = useRef<number | null>(null);
  const lastSpokeAt = useRef(0);
  const nextAutoSpeaker = useRef<SpeakerId>("walt");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Only animate & chat when the footer horizon is actually in view
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0, rootMargin: "40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    let blinkTimeout = 0;
    const interval = window.setInterval(() => {
      setBlink(true);
      blinkTimeout = window.setTimeout(() => setBlink(false), 130);
    }, 3800);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimeout);
    };
  }, [inView, reducedMotion]);

  // Smooth synchronized movement along the exact footer hairline width
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (reducedMotion) {
      const w = el.clientWidth || 680;
      setWalt({ x: Math.round(w * 0.14), y: -44, pose: "walk", facingLeft: false });
      setSaul((prev) => ({ ...prev, x: Math.round(w * 0.78), facingLeft: true }));
      return;
    }

    if (!inView) return;

    const WALT_CYCLE_MS = 18500;
    const SAUL_SPEED = 28; // natural crisp stride
    const startTs = performance.now();
    let lastTs: number | null = null;
    let saulX = Math.max(260, (el.clientWidth || 680) * 0.84);
    let saulDir = -1;
    let raf = 0;

    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

    const loop = (now: number) => {
      const width = el.clientWidth || 680;
      const waltMinX = Math.max(8, width * 0.04);
      const waltHangX = Math.max(waltMinX + 40, width * 0.41);
      const saulMinX = Math.max(waltHangX + 76, width * 0.56);
      const saulMaxX = Math.max(saulMinX + 40, width - 44);

      // 1) Walt's horizon loop: stroll right -> crisp hop -> hang off empty middle gap -> hop back up -> stroll left
      const t = (now - startTs) % WALT_CYCLE_MS;
      let wx = waltMinX;
      let wy = -44;
      let wPose: WaltPose = "walk";
      let wFacingLeft = false;

      if (t < 4800) {
        // Stroll left -> middle gap
        const p = t / 4800;
        wx = lerp(waltMinX, waltHangX, p);
        wy = -44;
        wPose = "walk";
        wFacingLeft = false;
      } else if (t < 5600) {
        // Quick hop & drop onto the bar
        const p = (t - 4800) / 800;
        wx = waltHangX;
        wy = lerp(-44, 0, p) - 4 * 14 * p * (1 - p);
        wPose = "jump";
        wFacingLeft = false;
      } else if (t < 10400) {
        // Hang by hands directly off the footer hairline, shimmying slightly in the open middle gap
        const p = (t - 5600) / 4800;
        wx = waltHangX + Math.sin(p * Math.PI) * Math.min(34, width * 0.05);
        wy = 0;
        wPose = "hang";
        wFacingLeft = false;
      } else if (t < 11400) {
        // Crisp vault back up onto the top of the footer hairline
        const p = (t - 10400) / 1000;
        wx = lerp(waltHangX, waltHangX - 18, p);
        wy = lerp(0, -44, p) - 4 * 22 * p * (1 - p);
        wPose = "jump";
        wFacingLeft = true;
      } else if (t < 17400) {
        // Stroll back left along the footer hairline
        const p = (t - 11400) / 6000;
        wx = lerp(waltHangX - 18, waltMinX, p);
        wy = -44;
        wPose = "walk";
        wFacingLeft = true;
      } else {
        // Little celebratory hop at the left edge before strolling right again
        const p = (t - 17400) / 1100;
        wx = waltMinX;
        wy = -44 - 4 * 16 * p * (1 - p);
        wPose = "jump";
        wFacingLeft = false;
      }

      setWalt({
        x: Math.round(wx),
        y: Math.round(wy),
        pose: wPose,
        facingLeft: wFacingLeft,
      });

      // 2) Saul's continuous natural stroll along the right half of the footer hairline
      if (lastTs !== null) {
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        saulX += saulDir * SAUL_SPEED * dt;
        if (saulX <= saulMinX) {
          saulX = saulMinX;
          saulDir = 1;
        } else if (saulX >= saulMaxX) {
          saulX = saulMaxX;
          saulDir = -1;
        }
        setSaul((prev) => ({
          ...prev,
          x: Math.round(saulX),
          facingLeft: saulDir < 0,
        }));
      }
      lastTs = now;
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    const frameTimer = window.setInterval(() => {
      setFrame((f) => (f === 0 ? 1 : 0));
    }, 250);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(frameTimer);
    };
  }, [inView, reducedMotion]);

  const speak = (speaker: SpeakerId, fromClick: boolean) => {
    if (fromClick) {
      if (speaker === "walt") playPress();
      else {
        playTick();
        setSaul((prev) => ({ ...prev, hop: true }));
        window.setTimeout(() => setSaul((prev) => ({ ...prev, hop: false })), 240);
      }
    }

    lastSpokeAt.current = Date.now();
    const text =
      speaker === "walt"
        ? WALT_QUIPS[waltQuipIdx.current++ % WALT_QUIPS.length]
        : SAUL_QUIPS[saulQuipIdx.current++ % SAUL_QUIPS.length];

    setActiveDialogue({ speaker, text });
    if (dialogueTimer.current) window.clearTimeout(dialogueTimer.current);
    dialogueTimer.current = window.setTimeout(() => setActiveDialogue(null), 3200);
  };

  // Staggered alternating auto-dialogue (every 5s, strictly 1 speaker at a time, only when footer is visible)
  useEffect(() => {
    if (!inView || reducedMotion) return;
    let intervalId: number | null = null;
    const step = () => {
      if (Date.now() - lastSpokeAt.current < 3800) return;
      const who = nextAutoSpeaker.current;
      nextAutoSpeaker.current = who === "walt" ? "saul" : "walt";
      speak(who, false);
    };

    const startTimer = window.setTimeout(() => {
      step();
      intervalId = window.setInterval(step, 5000);
    }, 1400);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
      if (dialogueTimer.current) window.clearTimeout(dialogueTimer.current);
    };
  }, [inView, reducedMotion]);

  return (
    <div
      ref={trackRef}
      aria-label="Footer pixel companions"
      className="pointer-events-none relative hidden sm:block h-px -mb-px w-full select-none"
    >
      {/* Walt on the left/middle segment of the footer hairline */}
      <div
        style={{
          transform: `translate3d(${walt.x}px, ${walt.y}px, 0)`,
        }}
        className="absolute top-0 left-0 z-20 will-change-transform"
      >
        {activeDialogue?.speaker === "walt" && (
          <div className="pointer-events-auto absolute bottom-full left-0 mb-1.5 rounded-xl border border-gray-300 dark:border-gray-200 bg-[#FAF6EE] dark:bg-[#1C1916] px-2.5 py-1 shadow-[0_4px_12px_-4px_rgba(22,19,15,0.18)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.55)]">
            <span className="block font-mono text-[10px] font-medium leading-snug text-ink whitespace-nowrap">
              {activeDialogue.text}
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => speak("walt", true)}
          title="Pixel Walt — click for a quote"
          aria-label="Pixel Walt on footer hairline. Click for a quote."
          className="pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded-md"
        >
          <div
            style={{
              transform: `scaleX(${
                walt.pose === "hang" ? 1 : walt.facingLeft ? -1 : 1
              })`,
            }}
          >
            <WaltSprite
              pose={reducedMotion ? "walk" : walt.pose}
              frame={reducedMotion ? 0 : frame}
              blink={blink}
            />
          </div>
        </button>
      </div>

      {/* Saul on the right segment of the footer hairline */}
      <div
        style={{
          transform: `translate3d(${saul.x}px, -44px, 0)`,
        }}
        className="absolute top-0 left-0 z-20 will-change-transform"
      >
        {activeDialogue?.speaker === "saul" && (
          <div className="pointer-events-auto absolute bottom-full right-0 mb-1.5 rounded-xl border border-gray-300 dark:border-gray-200 bg-[#FAF6EE] dark:bg-[#1C1916] px-2.5 py-1 shadow-[0_4px_12px_-4px_rgba(22,19,15,0.18)] dark:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.55)]">
            <span className="block font-mono text-[10px] font-medium leading-snug text-ink whitespace-nowrap">
              {activeDialogue.text}
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => speak("saul", true)}
          title="Pixel Saul — click for a quote"
          aria-label="Pixel Saul on footer hairline. Click for a quote."
          className="pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded-md"
        >
          <div
            style={{
              transform: `scaleX(${saul.facingLeft ? -1 : 1}) translateY(${
                saul.hop ? -10 : frame === 1 ? -1.5 : 0
              }px)`,
              transition: "transform 120ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <SaulSprite frame={reducedMotion ? 0 : frame} blink={blink} />
          </div>
        </button>
      </div>
    </div>
  );
}
