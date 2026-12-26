"use client";

import { useEffect, useRef, useState } from "react";
import { playPress, playTick } from "@/lib/sound";

type Character = "walt" | "saul";

const WALT_QUIPS = [
  "99.1% clean code.",
  "I am the one who ships.",
  "Check StockRelay ↑",
  "Press ⌘J for a typing race.",
  "Zero bugs in this batch.",
  "Double-click to call Saul.",
];

const SAUL_QUIPS = [
  "Better call Kent.",
  "Need ops + web? Sorted.",
  "Try SWALTS in the deck!",
  "Press ⌘K to ask anything.",
  "Fast turnaround, no drama.",
  "Double-click to get Walt.",
];

function WaltSprite({ frame, blink, sleeping }: { frame: 0 | 1; blink: boolean; sleeping: boolean }) {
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
      {/* Porkpie Hat */}
      <rect x="4" y="1" width="8" height="1" fill="#171514" />
      <rect x="3" y="2" width="10" height="2" fill="#23201E" />
      <rect x="4" y="3" width="8" height="1" fill="#3D3835" />
      <rect x="1" y="4" width="14" height="1" fill="#171514" />

      {/* Head & Ears */}
      <rect x="4" y="5" width="8" height="6" fill="#F0C49B" />
      <rect x="3" y="6" width="1" height="2" fill="#E3B186" />
      <rect x="12" y="6" width="1" height="2" fill="#E3B186" />

      {/* Sunglasses / Blink */}
      {sleeping || blink ? (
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

      {/* Iconic Mustache & Goatee */}
      <rect x="6" y="9" width="4" height="1" fill="#5C3B24" />
      <rect x="5" y="10" width="1" height="1" fill="#5C3B24" />
      <rect x="10" y="10" width="1" height="1" fill="#5C3B24" />
      <rect x="6" y="11" width="4" height="1" fill="#5C3B24" />

      {/* Jacket + Yellow Hazmat Shirt Peek */}
      <rect x="3" y="12" width="10" height="5" fill="#1F4D36" />
      <rect x="7" y="12" width="2" height="4" fill="#F2C94C" />
      <rect x="6" y="12" width="1" height="4" fill="#143524" />
      <rect x="9" y="12" width="1" height="4" fill="#143524" />
      {/* Hands */}
      <rect x="2" y={14 + (frame === 1 ? 1 : 0)} width="1" height="2" fill="#F0C49B" />
      <rect x="13" y={14 + (frame === 0 ? 1 : 0)} width="1" height="2" fill="#F0C49B" />

      {/* Trousers & Shoes */}
      <rect x="4" y="17" width="8" height="1" fill="#2A2623" />
      <rect x="4" y={18 + legOffsetL} width="3" height="2" fill="#3C3632" />
      <rect x="9" y={18 + legOffsetR} width="3" height="2" fill="#3C3632" />
      <rect x="3" y={20 + legOffsetL} width="4" height="1" fill="#161412" />
      <rect x="9" y={20 + legOffsetR} width="4" height="1" fill="#161412" />
    </svg>
  );
}

function SaulSprite({ frame, blink, sleeping }: { frame: 0 | 1; blink: boolean; sleeping: boolean }) {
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
      {sleeping || blink ? (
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

      {/* Sharp Burnt-Terracotta Suit + Yellow Tie */}
      <rect x="3" y="11" width="10" height="6" fill="#C85227" />
      <rect x="6" y="11" width="4" height="2" fill="#FFFFFF" />
      <rect x="7" y="11" width="2" height="5" fill="#FFD21F" />
      <rect x="5" y="12" width="1" height="4" fill="#9E3C19" />
      <rect x="10" y="12" width="1" height="4" fill="#9E3C19" />

      {/* Hands / Briefcase */}
      <rect x="2" y={13 + (frame === 1 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={13 + (frame === 0 ? 1 : 0)} width="1" height="2" fill="#F3C8A0" />
      <rect x="13" y={15 + (frame === 0 ? 1 : 0)} width="3" height="3" fill="#4A2E1B" />
      <rect x="14" y={15 + (frame === 0 ? 1 : 0)} width="1" height="1" fill="#FFD21F" />

      {/* Trousers & Dress Shoes */}
      <rect x="4" y="17" width="8" height="1" fill="#9E3C19" />
      <rect x="4" y={18 + legOffsetL} width="3" height="2" fill="#B5461E" />
      <rect x="9" y={18 + legOffsetR} width="3" height="2" fill="#B5461E" />
      <rect x="3" y={20 + legOffsetL} width="4" height="1" fill="#1A1614" />
      <rect x="9" y={20 + legOffsetR} width="4" height="1" fill="#1A1614" />
    </svg>
  );
}

export default function PixelCompanion() {
  const [character, setCharacter] = useState<Character>("walt");
  const [offsetX, setOffsetX] = useState(0); // 0..-200px leftward from bottom-right anchor
  const [facingLeft, setFacingLeft] = useState(true);
  const [walking, setWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [blink, setBlink] = useState(false);
  const [hop, setHop] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const quipIdxRef = useRef({ walt: 0, saul: 0 });
  const targetRef = useRef(0);
  const posRef = useRef(0);
  const lastActiveRef = useRef(Date.now());
  const quipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Occasional natural blink
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    let blinkTimeout = 0;
    const interval = window.setInterval(() => {
      setBlink(true);
      blinkTimeout = window.setTimeout(() => setBlink(false), 140);
    }, 3800);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimeout);
    };
  }, [reducedMotion, dismissed]);

  // Autonomous calm stroll along bottom-right edge + idle sleep
  useEffect(() => {
    if (reducedMotion || dismissed) return;

    const pickNextSpot = () => {
      const idleSec = (Date.now() - lastActiveRef.current) / 1000;
      if (idleSec > 28) {
        setSleeping(true);
        setWalking(false);
        return;
      }
      setSleeping(false);
      // 45% chance pause calmly, 55% stroll to a new spot between -210px and 0px
      if (Math.random() < 0.45) {
        setWalking(false);
        return;
      }
      const next = -Math.round(Math.random() * 200);
      targetRef.current = next;
    };

    const brain = window.setInterval(pickNextSpot, 4200);
    const stepTimer = window.setInterval(() => {
      const diff = targetRef.current - posRef.current;
      if (Math.abs(diff) > 2) {
        const dir = Math.sign(diff);
        posRef.current += dir * 2.2;
        setFacingLeft(dir < 0);
        setWalking(true);
        setOffsetX(Math.round(posRef.current));
      } else {
        setWalking(false);
      }
    }, 45);

    const frameTimer = window.setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0));
    }, 220);

    return () => {
      window.clearInterval(brain);
      window.clearInterval(stepTimer);
      window.clearInterval(frameTimer);
    };
  }, [reducedMotion, dismissed]);

  // Subtle curiosity: wake up and glance toward cursor near bottom-right corner
  useEffect(() => {
    if (reducedMotion || dismissed) return;
    const onMove = (e: MouseEvent) => {
      const distBottom = window.innerHeight - e.clientY;
      const distRight = window.innerWidth - e.clientX;
      if (distBottom < 140 && distRight < 340) {
        lastActiveRef.current = Date.now();
        setSleeping(false);
        const desired = Math.max(-205, Math.min(0, -(distRight - 42)));
        if (Math.abs(desired - posRef.current) > 24) {
          targetRef.current = desired;
        }
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, dismissed]);

  if (dismissed) return null;

  const showBubble = (text: string) => {
    setQuip(text);
    if (quipTimerRef.current) window.clearTimeout(quipTimerRef.current);
    quipTimerRef.current = window.setTimeout(() => setQuip(null), 3800);
  };

  const triggerHop = () => {
    setHop(true);
    window.setTimeout(() => setHop(false), 260);
  };

  const handleClick = () => {
    lastActiveRef.current = Date.now();
    setSleeping(false);
    playTick();
    triggerHop();
    const list = character === "walt" ? WALT_QUIPS : SAUL_QUIPS;
    const idx = quipIdxRef.current[character] % list.length;
    quipIdxRef.current[character] = idx + 1;
    showBubble(list[idx]);
  };

  const swapCharacter = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    lastActiveRef.current = Date.now();
    setSleeping(false);
    playPress();
    triggerHop();
    setCharacter((prev) => {
      const next: Character = prev === "walt" ? "saul" : "walt";
      showBubble(
        next === "saul"
          ? "Saul Goodman, at your service."
          : "Heisenberg. Back to shipping."
      );
      return next;
    });
  };

  return (
    <div
      aria-label="Interactive pixel companion"
      className="pointer-events-none fixed bottom-2 right-5 z-40 hidden sm:block select-none"
    >
      <div
        style={{
          transform: `translate3d(${reducedMotion ? 0 : offsetX}px, 0, 0)`,
        }}
        className="relative flex flex-col items-end will-change-transform"
      >
        {/* Crisp bryl-minimal Speech Bubble */}
        {quip && (
          <div className="pointer-events-auto mb-1.5 flex items-center gap-2 rounded-xl border border-gray-200 bg-bg/95 backdrop-blur-sm px-3 py-1.5 shadow-card reveal-item">
            <span className="font-mono text-[10.5px] leading-snug text-ink whitespace-nowrap">
              {quip}
            </span>
            <button
              type="button"
              onClick={swapCharacter}
              title={`Switch to ${character === "walt" ? "Saul" : "Walt"}`}
              aria-label={`Switch to ${character === "walt" ? "Saul" : "Walt"}`}
              className="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-gray-500 hover:border-gray-400 hover:text-ink"
            >
              {character === "walt" ? "Saul" : "Walt"}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playTick();
                setDismissed(true);
              }}
              title="Hide companion"
              aria-label="Hide companion"
              className="font-mono text-[10px] text-gray-400 hover:text-ink leading-none px-0.5"
            >
              ×
            </button>
          </div>
        )}

        {/* Sleeping zZz micro-indicator */}
        {sleeping && !quip && (
          <span
            aria-hidden="true"
            className="mb-0.5 mr-2 font-pixel text-[10px] text-gray-400 pulse-dot"
          >
            zZz
          </span>
        )}

        {/* Clickable Pixel Sprite */}
        <button
          type="button"
          onClick={handleClick}
          onDoubleClick={swapCharacter}
          onMouseEnter={() => {
            lastActiveRef.current = Date.now();
            setSleeping(false);
          }}
          title={
            character === "walt"
              ? "Pixel Walt — click for a quote, double-click for Saul"
              : "Pixel Saul — click for a quote, double-click for Walt"
          }
          aria-label={
            character === "walt"
              ? "Pixel Walt companion. Click for a quote or double-click to switch to Saul."
              : "Pixel Saul companion. Click for a quote or double-click to switch to Walt."
          }
          className="pointer-events-auto group relative cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink rounded-lg p-0.5"
        >
          <div
            style={{
              transform: `scaleX(${facingLeft ? -1 : 1}) translateY(${
                hop ? -9 : walking && walkFrame === 1 ? -2 : 0
              }px)`,
              transition: "transform 140ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {character === "walt" ? (
              <WaltSprite frame={walking ? walkFrame : 0} blink={blink} sleeping={sleeping} />
            ) : (
              <SaulSprite frame={walking ? walkFrame : 0} blink={blink} sleeping={sleeping} />
            )}
          </div>
          {/* Soft ground contact shadow */}
          <span
            aria-hidden="true"
            className="mx-auto -mt-0.5 block h-1 w-7 rounded-full bg-ink/20 dark:bg-black/55 blur-[1px]"
          />
        </button>
      </div>
    </div>
  );
}
